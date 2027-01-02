import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { Logger } from "nestjs-pino";
import { ApiModule } from "./api.module.js";
import { ENV } from "./config/config.module.js";
import type { Env } from "./config/env.js";

const app = await NestFactory.create(ApiModule, { bufferLogs: true });
app.useLogger(app.get(Logger));
app.enableShutdownHooks();
const env = app.get<Env>(ENV);
await app.listen(env.API_PORT, env.API_HOST);
