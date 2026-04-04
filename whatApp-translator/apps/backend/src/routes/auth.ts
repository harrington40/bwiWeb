import { Router, Request, Response } from "express";
import { z } from "zod";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { v4 as uuidv4 } from "uuid";
import { withDB } from "../db/orientdb";
import { env } from "../config/env";

const router = Router();

const SALT_ROUNDS = 12;

function signToken(userId: string, email: string): string {
  return jwt.sign({ sub: userId, email }, env.JWT_SECRET, {
    expiresIn: env.JWT_EXPIRES_IN as jwt.SignOptions["expiresIn"],
  });
}

// ── POST /auth/sign-up ────────────────────────────────────────────────────────
const signUpSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  displayName: z.string().min(1).max(80),
  preferredLanguage: z.string().min(2).max(10).default("en"),
});

router.post("/sign-up", async (req: Request, res: Response) => {
  const parsed = signUpSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.flatten() });
    return;
  }

  const { email, password, displayName, preferredLanguage } = parsed.data;
  const normalizedEmail = email.toLowerCase();

  await withDB(async (session) => {
    // Check for existing user
    const existing = await session
      .query("SELECT id FROM User WHERE email = :email", {
        params: { email: normalizedEmail },
      })
      .all();

    if (existing.length > 0) {
      res.status(409).json({ error: "An account with that email already exists" });
      return;
    }

    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
    const userId = uuidv4();
    const now = new Date().toISOString();

    await session
      .command(
        `INSERT INTO User SET
          id = :id,
          email = :email,
          passwordHash = :hash,
          displayName = :displayName,
          preferredLanguage = :lang,
          createdAt = :now`,
        {
          params: {
            id: userId,
            email: normalizedEmail,
            hash: passwordHash,
            displayName,
            lang: preferredLanguage,
            now,
          },
        }
      )
      .all();

    const token = signToken(userId, normalizedEmail);

    res.status(201).json({
      token,
      user: {
        id: userId,
        email: normalizedEmail,
        displayName,
        preferredLanguage,
        avatarUrl: null,
      },
    });
  });
});

// ── POST /auth/sign-in ────────────────────────────────────────────────────────
const signInSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

router.post("/sign-in", async (req: Request, res: Response) => {
  const parsed = signInSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.flatten() });
    return;
  }

  const { email, password } = parsed.data;
  const normalizedEmail = email.toLowerCase();

  await withDB(async (session) => {
    const rows = await session
      .query(
        "SELECT id, email, passwordHash, displayName, preferredLanguage, avatarUrl FROM User WHERE email = :email",
        { params: { email: normalizedEmail } }
      )
      .all();

    const user = rows[0];

    // Use constant-time comparison — always hash-check even if user not found
    const dummyHash = "$2a$12$invalidhashfortimingnormalization";
    const hashToCheck = user?.passwordHash ?? dummyHash;
    const match = await bcrypt.compare(password, hashToCheck);

    if (!user || !match) {
      res.status(401).json({ error: "Invalid email or password" });
      return;
    }

    const token = signToken(user.id, user.email);

    res.json({
      token,
      user: {
        id: user.id,
        email: user.email,
        displayName: user.displayName,
        preferredLanguage: user.preferredLanguage,
        avatarUrl: user.avatarUrl ?? null,
      },
    });
  });
});

export default router;
