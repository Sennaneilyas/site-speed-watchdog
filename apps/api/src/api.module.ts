import { Module, StandardSchemaValidationPipe } from "@nestjs/common";
import { APP_PIPE } from "@nestjs/core";
import { ConfigModule } from "./config/config.module.js";
import { DatabaseModule } from "./database/database.module.js";
import { HealthModule } from "./health/health.module.js";
import { LoggingModule } from "./logging/logging.module.js";

/** The HTTP process. Slow work belongs in the worker, not here. */
@Module({
  imports: [ConfigModule, LoggingModule, DatabaseModule, HealthModule],
  providers: [{ provide: APP_PIPE, useFactory: () => new StandardSchemaValidationPipe() }],
})
export class ApiModule {}
