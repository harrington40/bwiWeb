import { OrientDBClient } from "orientjs";
import { env } from "../config/env";
import { logger } from "../services/logger";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let pool: any;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
let client: any;

export async function initOrientDB(): Promise<void> {
  client = await OrientDBClient.connect({
    host: env.ORIENTDB_HOST,
    port: parseInt(env.ORIENTDB_PORT, 10),
  });

  pool = await client.sessions({
    name: env.ORIENTDB_DATABASE,
    username: env.ORIENTDB_USERNAME,
    password: env.ORIENTDB_PASSWORD,
    pool: { max: 10 },
  });

  logger.info(`OrientDB connected → ${env.ORIENTDB_HOST}:${env.ORIENTDB_PORT}/${env.ORIENTDB_DATABASE}`);
}

export async function closeOrientDB(): Promise<void> {
  await pool?.close();
  await client?.close();
}

/**
 * Acquire a session from the pool, run `fn`, then release back to pool.
 * Always use this instead of holding a session manually.
 */
export async function withDB<T>(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  fn: (session: any) => Promise<T>
): Promise<T> {
  const session = await pool.acquire();
  try {
    return await fn(session);
  } finally {
    await session.close(); // returns to pool
  }
}
