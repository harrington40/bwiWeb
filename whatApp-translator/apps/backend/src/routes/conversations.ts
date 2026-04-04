import { Router, Response } from "express";
import { z } from "zod";
import { v4 as uuidv4 } from "uuid";
import { withDB } from "../db/orientdb";
import { requireAuth, AuthRequest } from "../middleware/auth";

const router = Router();

// ── GET /conversations ────────────────────────────────────────────────────────
router.get("/", requireAuth, async (req: AuthRequest, res: Response) => {
  const userId = req.userId!;

  await withDB(async (session) => {
    // 1. Get all conversations for this user
    const convs = await session
      .query(
        `SELECT id, participantAId, participantBId, languageA, languageB, createdAt, updatedAt
         FROM Conversation
         WHERE participantAId = :uid OR participantBId = :uid
         ORDER BY updatedAt DESC`,
        { params: { uid: userId } }
      )
      .all();

    if (convs.length === 0) {
      res.json([]);
      return;
    }

    // 2. Collect the other participant IDs
    const otherIds = [
      ...new Set(
        convs.map((c: Record<string, string>) =>
          c.participantAId === userId ? c.participantBId : c.participantAId
        )
      ),
    ];

    // 3. Batch-fetch their profiles
    const profileRows = await session
      .query(
        "SELECT id, displayName, avatarUrl, preferredLanguage FROM User WHERE id IN :ids",
        { params: { ids: otherIds } }
      )
      .all();

    const profileMap: Record<string, Record<string, string>> = {};
    for (const p of profileRows) profileMap[p.id] = p;

    // 4. Attach profile to each conversation
    const enriched = convs.map((c: Record<string, string>) => {
      const otherId =
        c.participantAId === userId ? c.participantBId : c.participantAId;
      return { ...c, profiles: profileMap[otherId] ?? null };
    });

    res.json(enriched);
  });
});

// ── POST /conversations ────────────────────────────────────────────────────────
const createConversationSchema = z.object({
  participantBId: z.string().uuid(),
  languageA: z.string().min(2).max(10),
  languageB: z.string().min(2).max(10),
});

router.post("/", requireAuth, async (req: AuthRequest, res: Response) => {
  const parsed = createConversationSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.flatten() });
    return;
  }

  const { participantBId, languageA, languageB } = parsed.data;
  const userId = req.userId!;

  await withDB(async (session) => {
    // Check if conversation already exists between the two users (either direction)
    const existing = await session
      .query(
        `SELECT id, participantAId, participantBId, languageA, languageB, createdAt, updatedAt
         FROM Conversation
         WHERE (participantAId = :a AND participantBId = :b)
            OR (participantAId = :b AND participantBId = :a)`,
        { params: { a: userId, b: participantBId } }
      )
      .all();

    if (existing.length > 0) {
      res.json(existing[0]);
      return;
    }

    const now = new Date().toISOString();
    const convId = uuidv4();

    await session
      .command(
        `INSERT INTO Conversation SET
          id = :id,
          participantAId = :a,
          participantBId = :b,
          languageA = :langA,
          languageB = :langB,
          createdAt = :now,
          updatedAt = :now`,
        {
          params: {
            id: convId,
            a: userId,
            b: participantBId,
            langA: languageA,
            langB: languageB,
            now,
          },
        }
      )
      .all();

    const rows = await session
      .query("SELECT * FROM Conversation WHERE id = :id", {
        params: { id: convId },
      })
      .all();

    res.status(201).json(rows[0]);
  });
});

// ── POST /conversations/start — start by partner email ────────────────────────
const startConversationSchema = z.object({
  partnerEmail: z.string().email(),
});

router.post("/start", requireAuth, async (req: AuthRequest, res: Response) => {
  const parsed = startConversationSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.flatten() });
    return;
  }

  const { partnerEmail } = parsed.data;
  const userId = req.userId!;

  await withDB(async (session) => {
    // Look up partner
    const partnerRows = await session
      .query(
        "SELECT id, preferredLanguage FROM User WHERE email = :email",
        { params: { email: partnerEmail.toLowerCase() } }
      )
      .all();

    if (partnerRows.length === 0) {
      res.status(404).json({ error: "No user found with that email" });
      return;
    }

    const partner = partnerRows[0];
    if (partner.id === userId) {
      res.status(400).json({ error: "You cannot start a conversation with yourself" });
      return;
    }

    // Check existing
    const existing = await session
      .query(
        `SELECT id FROM Conversation
         WHERE (participantAId = :a AND participantBId = :b)
            OR (participantAId = :b AND participantBId = :a)`,
        { params: { a: userId, b: partner.id } }
      )
      .all();

    if (existing.length > 0) {
      res.json({ id: existing[0].id });
      return;
    }

    // Get current user's language
    const meRows = await session
      .query("SELECT preferredLanguage FROM User WHERE id = :id", {
        params: { id: userId },
      })
      .all();

    const myLang = meRows[0]?.preferredLanguage ?? "en";
    const partnerLang = partner.preferredLanguage ?? "en";
    const now = new Date().toISOString();
    const convId = uuidv4();

    await session
      .command(
        `INSERT INTO Conversation SET
          id = :id,
          participantAId = :a,
          participantBId = :b,
          languageA = :langA,
          languageB = :langB,
          createdAt = :now,
          updatedAt = :now`,
        {
          params: {
            id: convId,
            a: userId,
            b: partner.id,
            langA: myLang,
            langB: partnerLang,
            now,
          },
        }
      )
      .all();

    res.status(201).json({ id: convId });
  });
});

// ── GET /conversations/:id ────────────────────────────────────────────────────
router.get("/:id", requireAuth, async (req: AuthRequest, res: Response) => {
  const userId = req.userId!;

  await withDB(async (session) => {
    const rows = await session
      .query(
        `SELECT id, participantAId, participantBId, languageA, languageB, createdAt, updatedAt
         FROM Conversation
         WHERE id = :id AND (participantAId = :uid OR participantBId = :uid)`,
        { params: { id: req.params.id, uid: userId } }
      )
      .all();

    if (!rows[0]) {
      res.status(404).json({ error: "Conversation not found" });
      return;
    }

    const conv = rows[0];
    const otherId =
      conv.participantAId === userId ? conv.participantBId : conv.participantAId;

    const profileRows = await session
      .query(
        "SELECT id, displayName, avatarUrl, preferredLanguage FROM User WHERE id = :id",
        { params: { id: otherId } }
      )
      .all();

    res.json({ ...conv, profiles: profileRows[0] ?? null });
  });
});

export default router;
