# API and worker

Root rules: [AGENTS.md](../../AGENTS.md). Modules and safety rules: [architecture.md](../../docs/architecture.md).

- One codebase, two processes: `api` answers requests, `worker` runs jobs. A request never waits for an audit.
- A module reads another module's data through its service, never through its tables.
- Validate everything that enters, from HTTP, the queue or Google, with a schema.
- A job can run twice and change nothing the second time.
- A failed call is saved as failed, never as zero.
- Fetch a visitor's URL only after the safety checks. Private and local addresses are refused.
- Prisma 8 differs from older versions: there is no `PrismaClient`. Follow `src/database` and check the current docs.
- Tables are defined in `src/database/contract.prisma`. After a change, run `pnpm --filter @watchdog/api run db:emit`, then `db:plan` for the migration. Never edit `contract.json` or `contract.d.ts` by hand.
- A migration works with the previous version of the code. It is a protected change.
- Logs and traces hold no secrets and no contact details.
