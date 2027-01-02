# Site speed watchdog

Shows anyone, in words they understand, how good a website is for its visitors and where it stands next to Moroccan sites.

**Status:** foundation. The project runs on a developer's machine with an empty page, a health check and a test job. No feature is built yet.

## What it will do

| Door | Question it answers | Release |
| --- | --- | --- |
| **See** | How fast are Moroccan shops and public services, next to France, the UK and the USA? | MVP |
| **Test** | How good is my site, and what should be fixed first? | MVP |
| **Watch** | When did my page become slow, and after which deploy? | Release 2 |

A test gives one report with two views: one for the business owner, without technical terms, and one for the developer.

## Stack

TypeScript, Next.js, NestJS, PostgreSQL with Prisma, Redis with BullMQ, OpenTelemetry and Grafana, Docker Compose, GitHub Actions.

## Getting started

You need Node 26, pnpm 12 and Docker.

```sh
cp .env.example .env
pnpm install
pnpm dev:services   # PostgreSQL, Redis and Grafana in Docker
pnpm db:migrate
pnpm dev            # web, API and worker, restarted on each change
```

| Address | What it is |
| --- | --- |
| http://localhost:3000 | The site, in French and English |
| http://localhost:3001/health | The API's health check |
| http://localhost:3002 | Grafana, with the traces |

- **Before a commit:** `pnpm typecheck`, `pnpm lint` and `pnpm test`. The tests use the PostgreSQL and Redis containers.
- **In a browser:** `pnpm test:e2e`, after `pnpm --filter @watchdog/web exec playwright install chromium` the first time.
- **After a change in `packages/contract`:** `pnpm openapi:generate`.
- **Everything in Docker, as on a server:** stop `pnpm dev`, then run `docker compose up --build`.

## Documents

- [plan.md](plan.md): mission, MVP scope, rules and roadmap
- [docs/stack.md](docs/stack.md): what is used and why
- [docs/architecture.md](docs/architecture.md): how the parts work together
- [docs/process.md](docs/process.md): how a task goes from an idea to `main`, and the role of each AI agent
- [docs/guardrails.md](docs/guardrails.md): what agents may and may not do, and their limits
- [AGENTS.md](AGENTS.md): the rules every AI agent reads first
- [docs/testing-guidelines.md](docs/testing-guidelines.md): what is tested, and how

Work is tracked in the repo's issues.

## Data

Real-visitor data comes from Google's Chrome UX Report (CrUX), under CC BY 4.0.

## Author

Ilyas Sennane, full-stack developer, Morocco. [GitHub](https://github.com/Sennaneilyas)
