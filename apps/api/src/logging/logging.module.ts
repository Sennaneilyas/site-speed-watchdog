import { Module } from "@nestjs/common";
import { trace } from "@opentelemetry/api";
import { LoggerModule } from "nestjs-pino";
import { ENV } from "../config/config.module.js";
import type { Env } from "../config/env.js";

/** Adds the current trace to each log line, so a log can be found from its trace and back. */
function currentTrace() {
  const context = trace.getActiveSpan()?.spanContext();
  return context ? { trace_id: context.traceId, span_id: context.spanId } : {};
}

@Module({
  imports: [
    LoggerModule.forRootAsync({
      inject: [ENV],
      useFactory: (env: Env) => ({
        pinoHttp: {
          level: env.LOG_LEVEL,
          mixin: currentTrace,
          redact: ["req.headers.authorization", "req.headers.cookie", 'res.headers["set-cookie"]'],
        },
      }),
    }),
  ],
})
export class LoggingModule {}
