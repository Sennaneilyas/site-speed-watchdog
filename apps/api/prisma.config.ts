import { existsSync } from "node:fs";
import { loadEnvFile } from "node:process";
import { fileURLToPath } from "node:url";
import { defineConfig as ormConfig } from "@prisma/orm-postgres/config";
import { definePrismaConfig } from "prisma/config";

const envFile = fileURLToPath(new URL("../../.env", import.meta.url));
if (existsSync(envFile)) loadEnvFile(envFile);

const databaseUrl = process.env["DATABASE_URL"];

export default definePrismaConfig({
  orm: ormConfig({
    contract: "./src/database/contract.prisma",
    // Left out when missing, so that Prisma says so. "db:emit" works without a database
    ...(databaseUrl && { db: { connection: databaseUrl } }),
  }),
});
