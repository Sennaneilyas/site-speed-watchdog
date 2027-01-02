import { existsSync } from "node:fs";
import { loadEnvFile } from "node:process";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const path = (name: string) => fileURLToPath(new URL(`../../${name}`, import.meta.url));
loadEnvFile(existsSync(path(".env")) ? path(".env") : path(".env.example"));

export default defineConfig({
  test: { include: ["test/**/*.test.ts"] },
});
