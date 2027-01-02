import { Test, type TestingModule } from "@nestjs/testing";
import { afterAll, beforeAll, expect, it } from "vitest";
import { ConfigModule, ENV } from "../src/config/config.module.js";
import { DatabaseModule, DB, type Db } from "../src/database/database.module.js";
import { testEnv } from "./test-env.js";

let module: TestingModule;

beforeAll(async () => {
  module = await Test.createTestingModule({ imports: [ConfigModule, DatabaseModule] })
    .overrideProvider(ENV)
    .useValue(testEnv())
    .compile();
});

afterAll(() => module.close());

it("queries PostgreSQL through Prisma", async () => {
  const db = module.get<Db>(DB);
  const query = db.raw.sql`SELECT 1 AS one`.returnsRow({ one: "pg/int4@1" }).build();

  expect(await db.query(query)).toEqual([{ one: 1 }]);
});
