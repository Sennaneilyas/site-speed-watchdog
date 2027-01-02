import { readFile, writeFile } from "node:fs/promises";
import { renderOpenApi } from "./openapi.js";

const file = new URL("../openapi.yaml", import.meta.url);
const command = process.argv[2];

if (command === "generate") {
  await writeFile(file, renderOpenApi());
  console.log("openapi.yaml written");
} else if (command === "check") {
  const current = await readFile(file, "utf8").catch(() => "");
  if (current !== renderOpenApi()) {
    console.error('openapi.yaml does not match the schemas. Run "pnpm openapi:generate".');
    process.exitCode = 1;
  } else {
    console.log("openapi.yaml matches the schemas");
  }
} else {
  console.error("Use: openapi-cli generate | check");
  process.exitCode = 1;
}
