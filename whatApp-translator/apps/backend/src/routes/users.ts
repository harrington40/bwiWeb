import { Router, Request, Response } from "express";
import { z } from "zod";
import { withDB } from "../db/orientdb";
import { requireAuth, AuthRequest } from "../middleware/auth";

const router = Router();

// ── GET /users/me ─────────────────────────────────────────────────────────────
router.get("/me", requireAuth, async (req: AuthRequest, res: Response) => {
  await withDB(async (session) => {
    const rows = await session
      .query(
        "SELECT id, email, displayName, preferredLanguage, avatarUrl, createdAt FROM User WHERE id = :id",
        { params: { id: req.userId } }
      )
      .all();

    if (!rows[0]) {
      res.status(404).json({ error: "Profile not found" });
      return;
    }

    res.json(rows[0]);
  });
});

// ── PATCH /users/me ───────────────────────────────────────────────────────────
const updateProfileSchema = z.object({
  displayName: z.string().min(1).max(80).optional(),
  preferredLanguage: z.string().min(2).max(10).optional(),
  avatarUrl: z.string().url().optional(),
});

router.patch("/me", requireAuth, async (req: AuthRequest, res: Response) => {
  const parsed = updateProfileSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.flatten() });
    return;
  }

  const sets: string[] = [];
  const params: Record<string, string> = { id: req.userId! };

  if (parsed.data.displayName) {
    sets.push("displayName = :displayName");
    params.displayName = parsed.data.displayName;
  }
  if (parsed.data.preferredLanguage) {
    sets.push("preferredLanguage = :preferredLanguage");
    params.preferredLanguage = parsed.data.preferredLanguage;
  }
  if (parsed.data.avatarUrl) {
    sets.push("avatarUrl = :avatarUrl");
    params.avatarUrl = parsed.data.avatarUrl;
  }

  if (sets.length === 0) {
    res.status(400).json({ error: "No fields to update" });
    return;
  }

  await withDB(async (session) => {
    await session
      .command(`UPDATE User SET ${sets.join(", ")} WHERE id = :id`, { params })
      .all();

    const rows = await session
      .query(
        "SELECT id, email, displayName, preferredLanguage, avatarUrl, createdAt FROM User WHERE id = :id",
        { params: { id: req.userId } }
      )
      .all();

    res.json(rows[0]);
  });
});

// ── GET /users/search?email=xxx ───────────────────────────────────────────────
router.get("/search", requireAuth, async (req: Request, res: Response) => {
  const email = req.query.email as string;
  if (!email || email.length < 3) {
    res.status(400).json({ error: "Provide at least 3 characters for email search" });
    return;
  }

  // Use LIKE for OrientDB partial match
  await withDB(async (session) => {
    const rows = await session
      .query(
        "SELECT id, displayName, avatarUrl, preferredLanguage FROM User WHERE email LIKE :pattern LIMIT 10",
        { params: { pattern: `%${email.toLowerCase()}%` } }
      )
      .all();

    res.json(rows);
  });
});

export default router;
