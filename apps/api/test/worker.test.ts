import { getQueueToken } from "@nestjs/bullmq";
import { Test, type TestingModule } from "@nestjs/testing";
import { type Queue, QueueEvents } from "bullmq";
import { afterAll, beforeAll, expect, it } from "vitest";
import { ENV } from "../src/config/config.module.js";
import { PING_QUEUE } from "../src/ping/ping.queue.js";
import { WorkerModule } from "../src/worker.module.js";
import { testEnv } from "./test-env.js";

const env = testEnv();
let module: TestingModule;
let events: QueueEvents;

beforeAll(async () => {
  module = await Test.createTestingModule({ imports: [WorkerModule] })
    .overrideProvider(ENV)
    .useValue(env)
    .compile();
  await module.init();
  events = new QueueEvents(PING_QUEUE, { connection: { url: env.REDIS_URL } });
  await events.waitUntilReady();
});

afterAll(async () => {
  await events.close();
  await module.close();
});

it("takes a ping job from the queue and answers it", async () => {
  const queue = module.get<Queue>(getQueueToken(PING_QUEUE));
  const job = await queue.add("ping", {}, { removeOnComplete: 10 });

  expect(await job.waitUntilFinished(events, 5_000)).toBe("pong");
});
