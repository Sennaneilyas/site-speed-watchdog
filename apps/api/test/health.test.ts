import type { Server } from "node:http";
import type { INestApplication } from "@nestjs/common";
import { Test } from "@nestjs/testing";
import { healthSchema } from "@watchdog/contract";
import request from "supertest";
import { afterEach, describe, expect, it } from "vitest";
import { ApiModule } from "../src/api.module.js";
import { ENV } from "../src/config/config.module.js";
import type { Env } from "../src/config/env.js";
import { testEnv, UNREACHABLE } from "./test-env.js";

let app: INestApplication;

async function startApi(env: Env) {
  const module = await Test.createTestingModule({ imports: [ApiModule] })
    .overrideProvider(ENV)
    .useValue(env)
    .compile();
  app = module.createNestApplication();
  await app.init();
  return request(app.getHttpServer() as Server);
}

afterEach(() => app.close());

describe("GET /health", () => {
  it("answers 200 when PostgreSQL and Redis are reachable", async () => {
    const api = await startApi(testEnv());
    const response = await api.get("/health").expect(200);

    expect(healthSchema.parse(response.body)).toEqual({
      status: "ok",
      checks: { postgres: "up", redis: "up" },
    });
  });

  it.each([
    ["PostgreSQL", { DATABASE_URL: UNREACHABLE.DATABASE_URL }, { postgres: "down", redis: "up" }],
    ["Redis", { REDIS_URL: UNREACHABLE.REDIS_URL }, { postgres: "up", redis: "down" }],
  ])("answers 503 and names %s when it is down", async (_name, overrides, checks) => {
    const api = await startApi(testEnv(overrides));
    const response = await api.get("/health").expect(503);

    expect(healthSchema.parse(response.body)).toEqual({ status: "error", checks });
  });
});
