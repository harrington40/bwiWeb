import { v4 as uuidv4 } from 'uuid';
import { AIRequest, AIResponse, ModelProvider } from '../types';
import { MODEL_CONFIGS } from '../config/models';
import { BaseAIModel } from '../models/BaseAIModel';
import { DeepSeekModel } from '../models/DeepSeekModel';
import { OpenAIModel } from '../models/OpenAIModel';
import { RequestRouter } from '../router/RequestRouter';
import { CacheManager } from '../cache/CacheManager';
import { RateLimiter } from '../queue/RateLimiter';
import { RequestQueue } from '../queue/RequestQueue';
import { UsageMonitor } from '../monitor/UsageMonitor';
import { BatchProcessor, BatchJob } from '../batch/BatchProcessor';
import { logger } from '../utils/logger';

// ─── AI Orchestrator ──────────────────────────────────────────────────────────
// Central facade that ties every subsystem together.

export class AIOrchestrator {
  private readonly router: RequestRouter;
  private readonly cache: CacheManager;
  private readonly rateLimiter: RateLimiter;
  private readonly queue: RequestQueue;
  readonly monitor: UsageMonitor;
  readonly batchProcessor: BatchProcessor;

  /** Keyed by modelId */
  private readonly models = new Map<string, BaseAIModel>();

  constructor() {
    this.router = new RequestRouter();
    this.cache = new CacheManager(parseInt(process.env.CACHE_TTL_SECONDS ?? '300', 10));
    this.rateLimiter = new RateLimiter();
    this.queue = new RequestQueue(
      parseInt(process.env.MAX_CONCURRENT ?? '10', 10)
    );
    this.monitor = new UsageMonitor();
    this.batchProcessor = new BatchProcessor();

    this.registerModels();
    this.scheduleHealthChecks();
  }

  // ── Public API ──────────────────────────────────────────────────────────────

  /**
   * Process a single AI request through the full pipeline:
   * rate-limit → cache → queue → route → execute → fallback → monitor
   */
  async process(request: AIRequest): Promise<AIResponse> {
    // Ensure the request has an id
    if (!request.id) request.id = uuidv4();

    // 1. Rate limiting
    const rateResult = this.rateLimiter.check(request.userId, request.userTier);
    if (!rateResult.allowed) {
      throw Object.assign(new Error('Rate limit exceeded'), {
        code: 'RATE_LIMIT_EXCEEDED',
        retryAfterMs: rateResult.retryAfterMs,
      });
    }

    // 2. Budget guard
    if (!this.monitor.isBudgetAvailable()) {
      throw Object.assign(new Error('Daily budget limit reached'), {
        code: 'BUDGET_EXCEEDED',
      });
    }

    // 3. Cache lookup
    const cached = this.cache.get(request);
    if (cached) {
      logger.debug(`Cache hit for request ${request.id}`);
      return cached;
    }

    // 4. Enqueue (respects concurrency + priority)
    return this.queue.enqueue(request, (req) => this.executeWithFallback(req));
  }

  /**
   * Submit a batch of requests for asynchronous processing.
   * Returns a BatchJob whose status can be polled.
   */
  async processBatch(requests: AIRequest[]): Promise<BatchJob> {
    return this.batchProcessor.submit(requests, (req) => this.process(req));
  }

  getBatchJob(jobId: string): BatchJob | undefined {
    return this.batchProcessor.getJob(jobId);
  }

  getStatus() {
    return {
      queue: { depth: this.queue.depth, active: this.queue.active },
      cache: this.cache.stats(),
      usage: this.monitor.getGlobalSummary(),
      providerHealth: this.router.getProviderHealth(),
    };
  }

  // ── Private execution pipeline ──────────────────────────────────────────────

  private async executeWithFallback(request: AIRequest): Promise<AIResponse> {
    const decision = this.router.route(request);
    logger.info(
      `Routing request ${request.id} → ${decision.provider}/${decision.modelId} (${decision.reason})`
    );

    try {
      const response = await this.executeRequest(request, decision.provider, decision.modelId);
      this.cache.set(request, response);
      this.monitor.record(response);
      return response;
    } catch (primaryErr) {
      logger.warn(
        `Primary provider ${decision.provider} failed for request ${request.id}: ${(primaryErr as Error).message}`
      );
      this.monitor.recordError(decision.provider);

      const fallback = this.router.routeFallback(request, decision.provider);
      if (!fallback) throw primaryErr;

      logger.info(
        `Trying fallback for request ${request.id} → ${fallback.provider}/${fallback.modelId}`
      );

      try {
        const response = await this.executeRequest(request, fallback.provider, fallback.modelId);
        const fallbackResponse: AIResponse = {
          ...response,
          fallbackUsed: true,
        };
        this.cache.set(request, fallbackResponse);
        this.monitor.record(fallbackResponse);
        return fallbackResponse;
      } catch (fallbackErr) {
        this.monitor.recordError(fallback.provider);
        logger.error(
          `Fallback provider ${fallback.provider} also failed for request ${request.id}: ${(fallbackErr as Error).message}`
        );
        throw fallbackErr;
      }
    }
  }

  private async executeRequest(
    request: AIRequest,
    provider: ModelProvider,
    modelId: string
  ): Promise<AIResponse> {
    const model = this.getModel(provider, modelId);
    return model.complete(request);
  }

  // ── Model registry ──────────────────────────────────────────────────────────

  private registerModels(): void {
    for (const config of MODEL_CONFIGS) {
      if (!config.available) continue;
      try {
        const model =
          config.provider === 'deepseek'
            ? new DeepSeekModel(config)
            : new OpenAIModel(config);
        this.models.set(config.modelId, model);
        logger.debug(`Registered model: ${config.provider}/${config.modelId}`);
      } catch (err) {
        config.available = false;
        logger.warn(`Could not register ${config.provider}/${config.modelId}: ${(err as Error).message}`);
      }
    }
  }

  private getModel(provider: ModelProvider, modelId: string): BaseAIModel {
    const model = this.models.get(modelId);
    if (!model) throw new Error(`Model ${modelId} not registered`);
    return model;
  }

  // ── Health checks ───────────────────────────────────────────────────────────

  private scheduleHealthChecks(): void {
    const interval = parseInt(process.env.HEALTH_CHECK_INTERVAL_MS ?? '60000', 10);
    setInterval(() => this.runHealthChecks(), interval);
  }

  private async runHealthChecks(): Promise<void> {
    const providers: Array<ModelProvider> = ['deepseek', 'openai'];
    for (const provider of providers) {
      const representativeModel = [...this.models.values()].find(
        (m) => m.modelConfig.provider === provider
      );
      if (!representativeModel) {
        this.router.setProviderHealth(provider, false);
        continue;
      }

      const healthy = await representativeModel.healthCheck();
      this.router.setProviderHealth(provider, healthy);
      logger.debug(`Health check ${provider}: ${healthy ? 'OK' : 'FAILED'}`);
    }
  }
}
