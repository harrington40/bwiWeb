import { AIRequest, ModelProvider, RequestType, RoutingDecision, UserTier } from '../types';
import { getBestModelForType, MODEL_CONFIGS, estimateCost } from '../config/models';
import { logger } from '../utils/logger';

// ─── Routing rules ────────────────────────────────────────────────────────────

export interface ProviderHealth {
  deepseek: boolean;
  openai: boolean;
}

export class RequestRouter {
  private health: ProviderHealth = { deepseek: true, openai: true };

  // ── Public API ──────────────────────────────────────────────────────────────

  route(request: AIRequest): RoutingDecision {
    if (request.preferredProvider) {
      const preferred = this.tryRouteToProvider(
        request,
        request.preferredProvider,
        `Preferred provider requested: ${request.preferredProvider}`
      );
      if (preferred) return preferred;

      const fallbackProvider: ModelProvider = request.preferredProvider === 'deepseek' ? 'openai' : 'deepseek';
      const fallback = this.tryRouteToProvider(
        request,
        fallbackProvider,
        `Preferred provider unavailable; fallback to ${fallbackProvider}`
      );
      if (fallback) return fallback;

      throw new Error('No AI provider is currently available');
    }

    // Provider strategy:
    // - code: DeepSeek first
    // - creative/analysis: OpenAI first for Pro/Enterprise, DeepSeek first for Free
    // - everything else: DeepSeek first
    let primary: ModelProvider = 'deepseek';
    let secondary: ModelProvider = 'openai';
    let reason = 'Default route → DeepSeek primary';

    if (request.type === 'code') {
      primary = 'deepseek';
      secondary = 'openai';
      reason = 'Code request → DeepSeek primary';
    } else if (request.type === 'creative' || request.type === 'analysis') {
      if (request.userTier === 'pro' || request.userTier === 'enterprise') {
        primary = 'openai';
        secondary = 'deepseek';
        reason = `${request.type} request (paid tier) → OpenAI primary`;
      } else {
        primary = 'deepseek';
        secondary = 'openai';
        reason = `${request.type} request (free tier) → DeepSeek primary`;
      }
    }

    const first = this.tryRouteToProvider(request, primary, reason);
    if (first) return first;

    const second = this.tryRouteToProvider(request, secondary, `Primary unavailable; fallback to ${secondary}`);
    if (second) return second;

    throw new Error('No AI provider is currently available');
  }

  routeFallback(request: AIRequest, failedProvider: ModelProvider): RoutingDecision | null {
    const fallbackProvider: ModelProvider = failedProvider === 'deepseek' ? 'openai' : 'deepseek';
    try {
      return this.routeToProvider(
        request,
        fallbackProvider,
        `Fallback from ${failedProvider} to ${fallbackProvider}`
      );
    } catch {
      return null;
    }
  }

  /** Mark a provider as healthy / unhealthy */
  setProviderHealth(provider: ModelProvider, healthy: boolean): void {
    this.health[provider] = healthy;
    logger.info(`Provider health update: ${provider}=${healthy}`);
  }

  getProviderHealth(): ProviderHealth {
    return { ...this.health };
  }

  // ── Private helpers ─────────────────────────────────────────────────────────

  private routeToProvider(
    request: AIRequest,
    provider: ModelProvider,
    reason: string
  ): RoutingDecision {
    if (!this.health[provider]) {
      throw new Error(`Provider ${provider} is unhealthy`);
    }

    const modelConfig = getBestModelForType(provider, request.type);

    if (!modelConfig) {
      const fallback = MODEL_CONFIGS.find((m) => m.provider === provider && m.available);
      if (!fallback) throw new Error(`No available model for provider ${provider}`);
      return {
        provider,
        modelId: fallback.modelId,
        reason,
        estimatedCost: this.estimateRequestCost(request, fallback.inputCostPer1kTokens),
      };
    }

    return {
      provider,
      modelId: modelConfig.modelId,
      reason,
      estimatedCost: this.estimateRequestCost(request, modelConfig.inputCostPer1kTokens),
    };
  }

  private tryRouteToProvider(
    request: AIRequest,
    provider: ModelProvider,
    reason: string
  ): RoutingDecision | null {
    try {
      return this.routeToProvider(request, provider, reason);
    } catch {
      return null;
    }
  }

  private estimatePromptTokens(request: AIRequest): number {
    const text = request.messages.map((m) => m.content).join(' ');
    return Math.ceil(text.length / 4);
  }

  private estimateRequestCost(request: AIRequest, costPer1k: number): number {
    const tokens = this.estimatePromptTokens(request);
    return (tokens / 1000) * costPer1k;
  }
}
