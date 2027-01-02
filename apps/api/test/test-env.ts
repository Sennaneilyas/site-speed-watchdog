import { type Env, parseEnv } from "../src/config/env.js";

/** The real containers, with a Redis database that the running worker doesn't read. */
export function testEnv(overrides: Partial<Env> = {}): Env {
  const env = parseEnv({ ...process.env, LOG_LEVEL: "silent" });
  const redisUrl = new URL(env.REDIS_URL);
  redisUrl.pathname = "/15";
  return { ...env, REDIS_URL: redisUrl.href, ...overrides };
}

/** Port 1 is never used, so a connection to it is refused at once. */
export const UNREACHABLE = {
  DATABASE_URL: "postgresql://nobody:nothing@127.0.0.1:1/none",
  REDIS_URL: "redis://127.0.0.1:1",
} satisfies Partial<Env>;
