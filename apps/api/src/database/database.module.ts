import { Global, Inject, Module, type OnApplicationShutdown } from "@nestjs/common";
import postgres from "@prisma/orm-postgres/runtime";
import { contractFromJson } from "@prisma/orm-postgres/static";
import { Pool } from "pg";
import { ENV } from "../config/config.module.js";
import type { Env } from "../config/env.js";
import type { Contract } from "./contract.d.js";
import contractJson from "./contract.json" with { type: "json" };

export const PG_POOL = Symbol("PG_POOL");
export const DB = Symbol("DB");

const createDb = (pool: Pool) =>
  postgres({ contract: contractFromJson<Contract>(contractJson), pg: pool });

export type Db = ReturnType<typeof createDb>;

@Global()
@Module({
  providers: [
    {
      provide: PG_POOL,
      inject: [ENV],
      useFactory: (env: Env) => {
        const pool = new Pool({
          connectionString: env.DATABASE_URL,
          connectionTimeoutMillis: 2_000,
        });
        // An idle connection that breaks must not stop the process: the pool opens a new one
        pool.on("error", () => undefined);
        return pool;
      },
    },
    { provide: DB, inject: [PG_POOL], useFactory: createDb },
  ],
  exports: [PG_POOL, DB],
})
export class DatabaseModule implements OnApplicationShutdown {
  constructor(@Inject(PG_POOL) private readonly pool: Pool) {}

  async onApplicationShutdown() {
    await this.pool.end();
  }
}
