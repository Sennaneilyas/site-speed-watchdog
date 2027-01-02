import {
  Controller,
  Get,
  HttpStatus,
  Res,
  SerializeOptions,
  StandardSchemaSerializerInterceptor,
  UseInterceptors,
} from "@nestjs/common";
import { type Health, healthSchema } from "@watchdog/contract";
import type { Response } from "express";
import { HealthService } from "./health.service.js";

@Controller("health")
export class HealthController {
  constructor(private readonly health: HealthService) {}

  @Get()
  @UseInterceptors(StandardSchemaSerializerInterceptor)
  @SerializeOptions({ schema: healthSchema })
  async getHealth(@Res({ passthrough: true }) response: Response): Promise<Health> {
    const health = await this.health.check();
    if (health.status === "error") response.status(HttpStatus.SERVICE_UNAVAILABLE);
    return health;
  }
}
