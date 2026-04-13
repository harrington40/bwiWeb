// ─── Shared Types ────────────────────────────────────────────────────────────

export type ModelProvider = 'deepseek' | 'openai';
export type UserTier = 'free' | 'pro' | 'enterprise';
export type RequestType = 'chat' | 'completion' | 'embedding' | 'code' | 'analysis' | 'creative';

export interface Message {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface AIRequest {
  id: string;
  userId: string;
  userTier: UserTier;
  type: RequestType;
  messages: Message[];
  model?: string;               // explicit model override
  preferredProvider?: ModelProvider;
  maxTokens?: number;
  temperature?: number;
  stream?: boolean;
  priority?: number;            // 0 = highest priority
  metadata?: Record<string, unknown>;
}

export interface AIResponse {
  id: string;
  requestId: string;
  provider: ModelProvider;
  model: string;
  content: string;
  usage: TokenUsage;
  cost: number;                 // USD
  latencyMs: number;
  cached: boolean;
  fallbackUsed: boolean;
  createdAt: Date;
}

export interface TokenUsage {
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
}

export interface ModelConfig {
  provider: ModelProvider;
  modelId: string;
  displayName: string;
  maxContextTokens: number;
  inputCostPer1kTokens: number;   // USD
  outputCostPer1kTokens: number;  // USD
  rpmLimit: number;               // requests per minute
  tpmLimit: number;               // tokens per minute
  strengths: RequestType[];
  available: boolean;
}

export interface RoutingDecision {
  provider: ModelProvider;
  modelId: string;
  reason: string;
  estimatedCost: number;
}

export interface UsageStats {
  userId: string;
  provider: ModelProvider;
  model: string;
  requestCount: number;
  totalTokens: number;
  totalCost: number;
  averageLatencyMs: number;
  errorCount: number;
  windowStart: Date;
}
