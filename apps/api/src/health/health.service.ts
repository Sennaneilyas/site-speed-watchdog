import { Inject, Injectable, type OnApplicationShutdown } from "@nestjs/common";
import type { DependencyStatus, Health } from "@watchdog/contract";
import { Redis } from "ioredis";
import type { Pool } from "pg";
import { ENV } from "../config/config.module.js";
import type { Env } from "../config/env.js";
import { PG_POOL } from "../database/database.module.js";

const CHECK_TIMEOUT_MS = 2_000;

@Injectable()
export class HealthService implements OnApplicationShutdown {
  private readonly redis: Redis;

  constructor(
    @Inject(ENV) env: Env,
    @Inject(PG_POOL) private readonly pool: Pool,
  ) {
    // Its own client, because the queue's client waits for Redis and this one must answer quickly
    this.redis = new Redis(env.REDIS_URL, {
      connectTimeout: CHECK_TIMEOUT_MS,
      maxRetriesPerRequest: 0,
    });
    // Without a listener, ioredis prints every failed reconnection. /health reports it instead
    this.redis.on("error", () => undefined);
  }

  async check(): Promise<Health> {
    const [postgres, redis] = await Promise.all([
      this.status(() => this.pool.query("SELECT 1")),
      this.status(() => this.redis.ping()),
    ]);
    const healthy = postgres === "up" && redis === "up";
    return { status: healthy ? "ok" : "error", checks: { postgres, redis } };
  }

  onApplicationShutdown() {
    this.redis.disconnect();
  }

  private async status(check: () => Promise<unknown>): Promise<DependencyStatus> {
    const { promise: timeout, reject } = Promise.withResolvers<never>();
    const timer = setTimeout(() => reject(new Error("Timed out")), CHECK_TIMEOUT_MS);
    try {
      await Promise.race([check(), timeout]);
      return "up";
    } catch {
      return "down";
    } finally {
      clearTimeout(timer);
    }
  }
}
