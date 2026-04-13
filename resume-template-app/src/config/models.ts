import { ModelConfig, ModelProvider, RequestType } from '../types';

// ─── Model Registry ───────────────────────────────────────────────────────────

export const MODEL_CONFIGS: ModelConfig[] = [
  // ── DeepSeek Models ───────────────────────────────────────────────────────
  {
    provider: 'deepseek',
    modelId: 'deepseek-chat',
    displayName: 'DeepSeek Chat',
    maxContextTokens: 128_000,
    inputCostPer1kTokens: 0.00014,    // $0.14 / 1M
    outputCostPer1kTokens: 0.00028,   // $0.28 / 1M
    rpmLimit: 60,
    tpmLimit: 500_000,
    strengths: ['chat', 'analysis', 'creative'],
    available: true,
  },
  {
    provider: 'deepseek',
    modelId: 'deepseek-coder',
    displayName: 'DeepSeek Coder',
    maxContextTokens: 128_000,
    inputCostPer1kTokens: 0.00014,
    outputCostPer1kTokens: 0.00028,
    rpmLimit: 60,
    tpmLimit: 500_000,
    strengths: ['code', 'completion'],
    available: true,
  },
  {
    provider: 'deepseek',
    modelId: 'deepseek-reasoner',
    displayName: 'DeepSeek R1 Reasoner',
    maxContextTokens: 65_536,
    inputCostPer1kTokens: 0.00055,    // $0.55 / 1M
    outputCostPer1kTokens: 0.00219,   // $2.19 / 1M
    rpmLimit: 30,
    tpmLimit: 100_000,
    strengths: ['analysis'],
    available: true,
  },

  // ── OpenAI Models ─────────────────────────────────────────────────────────
  {
    provider: 'openai',
    modelId: 'gpt-4o-mini',
    displayName: 'GPT-4o Mini',
    maxContextTokens: 128_000,
    inputCostPer1kTokens: 0.00015,
    outputCostPer1kTokens: 0.0006,
    rpmLimit: 500,
    tpmLimit: 200_000,
    strengths: ['chat', 'completion', 'creative'],
    available: true,
  },
  {
    provider: 'openai',
    modelId: 'gpt-4o',
    displayName: 'GPT-4o',
    maxContextTokens: 128_000,
    inputCostPer1kTokens: 0.0025,
    outputCostPer1kTokens: 0.01,
    rpmLimit: 500,
    tpmLimit: 30_000,
    strengths: ['analysis', 'creative', 'code', 'chat'],
    available: true,
  },
  {
    provider: 'openai',
    modelId: 'text-embedding-3-small',
    displayName: 'Embedding 3 Small',
    maxContextTokens: 8_191,
    inputCostPer1kTokens: 0.00002,
    outputCostPer1kTokens: 0,
    rpmLimit: 500,
    tpmLimit: 1_000_000,
    strengths: ['embedding'],
    available: true,
  },
];

// ── Helpers ───────────────────────────────────────────────────────────────────

export function getModelsByProvider(provider: ModelProvider): ModelConfig[] {
  return MODEL_CONFIGS.filter((m) => m.provider === provider && m.available);
}

export function getBestModelForType(
  provider: ModelProvider,
  type: RequestType
): ModelConfig | undefined {
  const candidates = getModelsByProvider(provider).filter((m) =>
    m.strengths.includes(type)
  );
  // prefer cheapest among capable models
  return candidates.sort(
    (a, b) =>
      a.inputCostPer1kTokens + a.outputCostPer1kTokens -
      (b.inputCostPer1kTokens + b.outputCostPer1kTokens)
  )[0];
}

export function estimateCost(
  model: ModelConfig,
  promptTokens: number,
  completionTokens: number
): number {
  return (
    (promptTokens / 1000) * model.inputCostPer1kTokens +
    (completionTokens / 1000) * model.outputCostPer1kTokens
  );
}
