import OpenAI from "openai";
import { TranslateInput, TranslateResult } from "../../types";
import { env } from "../../config/env";
import { logger } from "../logger";

const client = new OpenAI({
  apiKey: env.DEEPSEEK_API_KEY,
  baseURL: "https://api.deepseek.com",
});

/**
 * Modern neural translation prompt:
 * - Context-aware: treats the input as a chat message (informal register)
 * - Semantic preservation: keeps meaning over literal word-for-word
 * - Cultural adaptation: adapts idioms/slang to natural equivalents
 * - Faithfulness constraints: preserves names, URLs, code, emojis
 * - Format preservation: keeps line breaks, punctuation style
 */
const SYSTEM_PROMPT = `You are a professional neural machine translation engine specialised in real-time chat messages.

Translation rules — follow them strictly:
1. ACCURACY: Preserve the full meaning. Prefer semantic equivalence over literal word-for-word translation.
2. REGISTER: Match the tone (formal/informal/slang). Chat messages are usually informal — keep that register.
3. IDIOMS: Translate idiomatic expressions to their natural equivalent in the target language, not literally.
4. PRESERVE UNCHANGED: proper nouns, names, URLs, code snippets, numbers, emojis, hashtags, @mentions.
5. FORMAT: Keep line breaks and paragraph structure exactly as in the source.
6. NO EXPLANATIONS: Return ONLY the translated text. No notes, no alternatives, no commentary.
7. EMPTY CHECK: If the input is empty or untranslatable, return it unchanged.`;

export async function translateWithDeepSeek(
  input: TranslateInput
): Promise<TranslateResult> {
  const start = Date.now();
  const { text, from = "auto", to } = input;

  const userContent =
    from === "auto"
      ? `Detect the source language and translate into ${to}. Output ONLY the translation:\n\n${text}`
      : `Translate from ${from} into ${to}. Output ONLY the translation:\n\n${text}`;

  const res = await client.chat.completions.create({
    model: "deepseek-chat",
    temperature: 0.1, // slight warmth for natural-sounding output (vs. 0 which is overly rigid)
    max_tokens: 2048,
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: userContent },
    ],
  });

  const translatedText = res.choices[0]?.message?.content?.trim();

  if (!translatedText) {
    throw new Error("DeepSeek returned an empty translation");
  }

  const latencyMs = Date.now() - start;
  logger.debug({ provider: "deepseek", latencyMs, tokens: res.usage });

  return {
    translatedText,
    provider: "deepseek",
    latencyMs,
  };
}
