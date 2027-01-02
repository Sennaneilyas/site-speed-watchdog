import { describe, expect, it } from "vitest";
import { parse } from "yaml";
import { healthSchema } from "../src/health.js";
import { renderOpenApi } from "../src/openapi.js";

describe("healthSchema", () => {
  it("accepts a complete answer", () => {
    const health = { status: "ok", checks: { postgres: "up", redis: "up" } };
    expect(healthSchema.parse(health)).toEqual(health);
  });

  it("refuses an answer that leaves out a dependency", () => {
    const result = healthSchema.safeParse({ status: "ok", checks: { postgres: "up" } });
    expect(result.success).toBe(false);
  });
});

describe("renderOpenApi", () => {
  it("describes both answers of /health with the shared schema", () => {
    const document: unknown = parse(renderOpenApi());
    const answer = {
      content: { "application/json": { schema: { $ref: "#/components/schemas/Health" } } },
    };

    expect(document).toMatchObject({
      paths: { "/health": { get: { responses: { 200: answer, 503: answer } } } },
      components: { schemas: { Health: { required: ["status", "checks"] } } },
    });
  });
});
