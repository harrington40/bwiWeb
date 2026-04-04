/**
 * Translation router
 *
 * Strategy: DeepSeek is primary; OpenAI is fallback.
 * Error handling per DeepSeek's documented error categories:
 *   401  → auth failure  → switch to fallback immediately
 *   402  → billing       → switch to fallback immediately
 *   429  → rate limit    → switch to fallback immediately
 *   500+ → server error  → switch to fallback
 *   timeout              → switch to fallback
 */

import { TranslateInput, TranslateResult } from "../../types";
import { translateWithDeepSeek } from "./deepseek";
import { translateWithOpenAI } from "./openai";
import { logger } from "../logger";

const FATAL_DEEPSEEK_CODES = new Set([401, 402]);

function isHttpError(err: unknown): err is { status: number } {
  return typeof err === "object" && err !== null && "status" in err;
}

export async function translateText(
  input: TranslateInput
): Promise<TranslateResult> {
  try {
    return await translateWithDeepSeek(input);
  } catch (primaryErr) {
    // Determine if we should alert on auth/billing issues
    if (isHttpError(primaryErr) && FATAL_DEEPSEEK_CODES.has(primaryErr.status)) {
      logger.error({
        message: "DeepSeek fatal error — check API key or account balance",
        status: primaryErr.status,
      });
    } else {
      logger.warn({
        message: "DeepSeek translation failed, falling back to OpenAI",
        error: primaryErr instanceof Error ? primaryErr.message : String(primaryErr),
      });
    }

    try {
      return await translateWithOpenAI(input);
    } catch (fallbackErr) {
      logger.error({
        message: "OpenAI fallback also failed",
        error: fallbackErr instanceof Error ? fallbackErr.message : String(fallbackErr),
      });
      throw new Error("All translation providers failed");
    }
  }
}
