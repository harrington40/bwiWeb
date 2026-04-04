/**
 * Run once on startup to ensure all OrientDB classes and indexes exist.
 * Uses IF NOT EXISTS / IGNORE to be idempotent.
 */
import { withDB } from "./orientdb";
import { logger } from "../services/logger";

const DDL_STATEMENTS = [
  // ── User ────────────────────────────────────────────────────────────────
  "CREATE CLASS User IF NOT EXISTS",
  "CREATE PROPERTY User.id              STRING",
  "CREATE PROPERTY User.email           STRING",
  "CREATE PROPERTY User.passwordHash    STRING",
  "CREATE PROPERTY User.displayName     STRING",
  "CREATE PROPERTY User.preferredLanguage STRING",
  "CREATE PROPERTY User.avatarUrl       STRING",
  "CREATE PROPERTY User.createdAt       DATETIME",
  "CREATE INDEX User_id    ON User (id)    UNIQUE",
  "CREATE INDEX User_email ON User (email) UNIQUE",

  // ── Conversation ─────────────────────────────────────────────────────────
  "CREATE CLASS Conversation IF NOT EXISTS",
  "CREATE PROPERTY Conversation.id              STRING",
  "CREATE PROPERTY Conversation.participantAId  STRING",
  "CREATE PROPERTY Conversation.participantBId  STRING",
  "CREATE PROPERTY Conversation.languageA       STRING",
  "CREATE PROPERTY Conversation.languageB       STRING",
  "CREATE PROPERTY Conversation.createdAt       DATETIME",
  "CREATE PROPERTY Conversation.updatedAt       DATETIME",
  "CREATE INDEX Conversation_id   ON Conversation (id) UNIQUE",
  "CREATE INDEX Conversation_pair ON Conversation (participantAId, participantBId) UNIQUE",

  // ── Message ───────────────────────────────────────────────────────────────
  "CREATE CLASS Message IF NOT EXISTS",
  "CREATE PROPERTY Message.id               STRING",
  "CREATE PROPERTY Message.conversationId   STRING",
  "CREATE PROPERTY Message.senderId         STRING",
  "CREATE PROPERTY Message.originalText     STRING",
  "CREATE PROPERTY Message.originalLanguage STRING",
  "CREATE PROPERTY Message.translatedText   STRING",
  "CREATE PROPERTY Message.targetLanguage   STRING",
  "CREATE PROPERTY Message.provider         STRING",
  "CREATE PROPERTY Message.status           STRING",
  "CREATE PROPERTY Message.createdAt        DATETIME",
  "CREATE INDEX Message_id             ON Message (id)             UNIQUE",
  "CREATE INDEX Message_conversationId ON Message (conversationId) NOTUNIQUE",
];

export async function initSchema(): Promise<void> {
  await withDB(async (session) => {
    for (const stmt of DDL_STATEMENTS) {
      try {
        await session.command(stmt).all();
      } catch (err) {
        // Ignore "already exists" errors that some OrientDB versions still throw
        const msg = err instanceof Error ? err.message : String(err);
        if (!msg.toLowerCase().includes("already exist")) {
          logger.warn({ event: "schema_ddl_warning", stmt, msg });
        }
      }
    }
  });
  logger.info("OrientDB schema ready");
}
