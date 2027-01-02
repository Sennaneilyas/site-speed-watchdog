import { Processor, WorkerHost } from "@nestjs/bullmq";
import { Logger } from "@nestjs/common";
import type { Job } from "bullmq";
import { PING_QUEUE } from "./ping.queue.js";

@Processor(PING_QUEUE)
export class PingProcessor extends WorkerHost {
  private readonly logger = new Logger(PingProcessor.name);

  override process(job: Job): Promise<string> {
    this.logger.log(`Ping job ${job.id} received`);
    return Promise.resolve("pong");
  }
}
