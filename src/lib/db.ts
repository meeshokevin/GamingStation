import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

/**
 * Single pooled Postgres connection reused across requests.
 * `server-only` guarantees this module can never be pulled into a client
 * bundle, so the connection string cannot leak to the browser.
 */
const globalForDb = globalThis as unknown as {
  __gsPool?: Pool;
};

const pool =
  globalForDb.__gsPool ??
  new Pool({
    connectionString: process.env.DATABASE_URL,
    max: 5,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 10_000,
  });

if (process.env.NODE_ENV !== "production") {
  globalForDb.__gsPool = pool;
}

export const db = drizzle(pool);
