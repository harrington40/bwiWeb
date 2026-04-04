// Centralised environment variable loader and validator
import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const envSchema = z.object({
  // Server
  PORT: z.string().default("4000"),
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),

  // OrientDB
  ORIENTDB_HOST: z.string().default("localhost"),
  ORIENTDB_PORT: z.string().default("2424"),
  ORIENTDB_DATABASE: z.string().default("whatapp"),
  ORIENTDB_USERNAME: z.string().default("admin"),
  ORIENTDB_PASSWORD: z.string().min(1),

  // JWT — our own auth
  JWT_SECRET: z.string().min(32),
  JWT_EXPIRES_IN: z.string().default("30d"),

  // AI providers — kept server-side only
  DEEPSEEK_API_KEY: z.string().min(1),
  OPENAI_API_KEY: z.string().min(1),
  AI_PROVIDER: z.enum(["deepseek", "openai"]).default("deepseek"),

  // CORS
  CORS_ORIGIN: z.string().default("*"),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error("❌  Invalid environment variables:\n", parsed.error.format());
  process.exit(1);
}

export const env = parsed.data;
