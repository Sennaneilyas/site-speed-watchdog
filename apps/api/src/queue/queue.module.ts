import { BullModule } from "@nestjs/bullmq";
import { Module } from "@nestjs/common";
import { BullMQOtel } from "bullmq-otel";
import { ENV } from "../config/config.module.js";
import type { Env } from "../config/env.js";

@Module({
  imports: [
    BullModule.forRootAsync({
      inject: [ENV],
      useFactory: (env: Env) => ({
        connection: { url: env.REDIS_URL },
        // Carries the trace through the queue, from the process that adds a job to the worker
        telemetry: new BullMQOtel({ tracerName: "watchdog" }),
      }),
    }),
  ],
})
export class QueueModule {}
