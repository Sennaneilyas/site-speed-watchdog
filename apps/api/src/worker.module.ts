import { BullModule } from "@nestjs/bullmq";
import { Module } from "@nestjs/common";
import { ConfigModule } from "./config/config.module.js";
import { DatabaseModule } from "./database/database.module.js";
import { LoggingModule } from "./logging/logging.module.js";
import { PingProcessor } from "./ping/ping.processor.js";
import { PING_QUEUE } from "./ping/ping.queue.js";
import { QueueModule } from "./queue/queue.module.js";

/** The worker process. It takes jobs from the queue and has no HTTP server. */
@Module({
  imports: [
    ConfigModule,
    LoggingModule,
    DatabaseModule,
    QueueModule,
    BullModule.registerQueue({ name: PING_QUEUE }),
  ],
  providers: [PingProcessor],
})
export class WorkerModule {}
