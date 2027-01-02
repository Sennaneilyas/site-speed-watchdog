import { describe, expect, it } from "vitest";
import { parseEnv } from "../src/config/env.js";

const valid = {
  DATABASE_URL: "postgresql://user:secret-value@localhost:5432/db",
  REDIS_URL: "redis://localhost:6379",
};

describe("parseEnv", () => {
  it("fills in the defaults", () => {
    expect(parseEnv(valid)).toMatchObject({ API_PORT: 3001, LOG_LEVEL: "info" });
  });

  it("names a missing variable", () => {
    expect(() => parseEnv({ DATABASE_URL: valid.DATABASE_URL })).toThrow("REDIS_URL");
  });

  it("names a wrong variable without printing its value", () => {
    const parse = () => parseEnv({ ...valid, DATABASE_URL: "mysql://user:secret-value@host/db" });
    expect(parse).toThrow("DATABASE_URL");
    expect(parse).not.toThrow("secret-value");
  });
});
