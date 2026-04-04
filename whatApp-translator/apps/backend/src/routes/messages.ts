import { Router, Response } from "express";
import { z } from "zod";
import { v4 as uuidv4 } from "uuid";
import { withDB } from "../db/orientdb";
import { requireAuth, AuthRequest } from "../middleware/auth";
import { translateText } from "../services/translation";
import { logger } from "../services/logger";
import { getIO } from "../realtime/socket";

const router = Router();

// ── GET /messages?conversationId=xxx ─────────────────────────────────────────
router.get("/", requireAuth, async (req: AuthRequest, res: Response) => {
  const conversationId = req.query.conversationId as string;

  if (!conversationId) {
    res.status(400).json({ error: "conversationId query param is required" });
    return;
  }

  await withDB(async (session) => {
    // Validate the user is a participant
    const convRows = await session
      .query(
        "SELECT participantAId, participantBId FROM Conversation WHERE id = :id",
        { params: { id: conversationId } }
      )
      .all();

    const conv = convRows[0];
    if (
      !conv ||
      (conv.participantAId !== req.userId && conv.participantBId !== req.userId)
    ) {
      res.status(403).json({ error: "Forbidden" });
      return;
    }

    const msgs = await session
      .query(
        `SELECT id, conversationId, senderId, originalText, originalLanguage,
                translatedText, targetLanguage, provider, status, createdAt
         FROM Message
         WHERE conversationId = :cid
         ORDER BY createdAt ASC`,
        { params: { cid: conversationId } }
      )
      .all();

    res.json(msgs);
  });
});

// ── POST /messages — send and translate ──────────────────────────────────────
const sendMessageSchema = z.object({
  conversationId: z.string().uuid(),
  originalText: z.string().min(1).max(4000),
  originalLanguage: z.string().min(2).max(10),
  targetLanguage: z.string().min(2).max(10),
});

router.post("/", requireAuth, async (req: AuthRequest, res: Response) => {
  const parsed = sendMessageSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.flatten() });
    return;
  }

  const { conversationId, originalText, originalLanguage, targetLanguage } =
    parsed.data;
  const senderId = req.userId!;

  await withDB(async (session) => {
    // Validate sender is a participant
    const convRows = await session
      .query(
        "SELECT participantAId, participantBId FROM Conversation WHERE id = :id",
        { params: { id: conversationId } }
      )
      .all();

    const conv = convRows[0];
    if (
      !conv ||
      (conv.participantAId !== senderId && conv.participantBId !== senderId)
    ) {
      res.status(403).json({ error: "Forbidden" });
      return;
    }

    const messageId = uuidv4();
    const now = new Date().toISOString();

    // 1. Persist original message
    await session
      .command(
        `INSERT INTO Message SET
          id = :id,
          conversationId = :cid,
          senderId = :sender,
          originalText = :text,
          originalLanguage = :fromLang,
          targetLanguage = :toLang,
          status = 'sent',
          createdAt = :now`,
        {
          params: {
            id: messageId,
            cid: conversationId,
            sender: senderId,
            text: originalText,
            fromLang: originalLanguage,
            toLang: targetLanguage,
            now,
          },
        }
      )
      .all();

    // Respond immediately so the sender sees a pending bubble
    res.status(202).json({ id: messageId, status: "sent" });

    // 2. Translate asynchronously
    translateAndBroadcast({
      messageId,
      conversationId,
      originalText,
      originalLanguage,
      targetLanguage,
    });
  });
});

router.post(
  "/:id/retry",
  requireAuth,
  async (req: AuthRequest, res: Response) => {
    await withDB(async (session) => {
      const rows = await session
        .query("SELECT * FROM Message WHERE id = :id", {
          params: { id: req.params.id },
        })
        .all();

      const msg = rows[0];

      if (!msg) {
        res.status(404).json({ error: "Message not found" });
        return;
      }

      if (msg.status !== "translation_failed") {
        res.status(400).json({ error: "Message is not in a retriable state" });
        return;
      }

      res.json({ id: msg.id, status: "retrying" });

      translateAndBroadcast({
        messageId: msg.id,
        conversationId: msg.conversationId,
        originalText: msg.originalText,
        originalLanguage: msg.originalLanguage,
        targetLanguage: msg.targetLanguage,
      });
    });
  }
);

// ─── Internal helpers ────────────────────────────────────────────────────────

interface TranslateJob {
  messageId: string;
  conversationId: string;
  originalText: string;
  originalLanguage: string;
  targetLanguage: string;
}

async function translateAndBroadcast(job: TranslateJob): Promise<void> {
  const { messageId, conversationId, originalText, originalLanguage, targetLanguage } =
    job;

  try {
    const result = await translateText({
      text: originalText,
      from: originalLanguage,
      to: targetLanguage,
    });

    await withDB(async (session) => {
      await session
        .command(
          "UPDATE Message SET translatedText = :text, provider = :provider, status = 'translated' WHERE id = :id",
          {
            params: {
              text: result.translatedText,
              provider: result.provider,
              id: messageId,
            },
          }
        )
        .all();

      // Bump conversation updatedAt
      await session
        .command(
          "UPDATE Conversation SET updatedAt = :now WHERE id = :cid",
          { params: { now: new Date().toISOString(), cid: conversationId } }
        )
        .all();
    });

    const io = getIO();
    io.to(conversationId).emit("message:translated", {
      messageId,
      translatedText: result.translatedText,
      provider: result.provider,
      status: "translated",
    });

    logger.info({
      event: "translation_success",
      messageId,
      provider: result.provider,
      latencyMs: result.latencyMs,
    });
  } catch (err) {
    logger.error({
      event: "translation_failed",
      messageId,
      error: err instanceof Error ? err.message : String(err),
    });

    await withDB(async (session) => {
      await session
        .command(
          "UPDATE Message SET status = 'translation_failed' WHERE id = :id",
          { params: { id: messageId } }
        )
        .all();
    });

    const io = getIO();
    io.to(conversationId).emit("message:failed", { messageId });
  }
}

export default router;
