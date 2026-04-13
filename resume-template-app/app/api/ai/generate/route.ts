import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { AIOrchestrator } from '@/src/orchestrator/AIOrchestrator';
import { AIRequest, UserTier, RequestType } from '@/src/types';
import { v4 as uuidv4 } from 'uuid';
import { z } from 'zod';

// ─── Singleton orchestrator (shared across requests in same process) ──────────
let orchestrator: AIOrchestrator | null = null;
function getOrchestrator(): AIOrchestrator {
  if (!orchestrator) orchestrator = new AIOrchestrator();
  return orchestrator;
}

const GenerateSchema = z.object({
  type: z.enum(['chat', 'completion', 'embedding', 'code', 'analysis', 'creative']).default('chat'),
  messages: z
    .array(z.object({ role: z.enum(['system', 'user', 'assistant']), content: z.string() }))
    .min(1)
    .max(20),
  preferredProvider: z.enum(['deepseek', 'openai']).optional(),
  maxTokens: z.number().int().min(1).max(8192).optional(),
  temperature: z.number().min(0).max(2).optional(),
});

// POST /api/ai/generate
export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });

  const parsed = GenerateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Validation failed', details: parsed.error.errors }, { status: 400 });
  }

  const { type, messages, preferredProvider, maxTokens, temperature } = parsed.data;
  const userId = (session.user as { id: string }).id;
  const userTier = ((session.user as { tier?: string }).tier ?? 'free') as UserTier;

  const aiRequest: AIRequest = {
    id: uuidv4(),
    userId,
    userTier,
    type: type as RequestType,
    messages,
    preferredProvider,
    maxTokens,
    temperature,
  };

  try {
    const response = await getOrchestrator().process(aiRequest);
    return NextResponse.json({ success: true, data: response });
  } catch (err) {
    const error = err as { code?: string; retryAfterMs?: number; message: string };

    if (error.code === 'RATE_LIMIT_EXCEEDED') {
      return NextResponse.json(
        { error: 'Rate limit exceeded', retryAfterMs: error.retryAfterMs },
        { status: 429 }
      );
    }
    if (error.code === 'BUDGET_EXCEEDED') {
      return NextResponse.json({ error: 'Daily budget limit reached' }, { status: 402 });
    }

    return NextResponse.json({ error: error.message ?? 'AI request failed' }, { status: 500 });
  }
}
