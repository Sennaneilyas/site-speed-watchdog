# Site speed watchdog

Shows anyone, in words they understand, how good a website is for its visitors and where it stands next to Moroccan sites.

**Status:** planning. The scope and the stack are decided, and no code is written yet.

## What it will do

| Door | Question it answers | Release |
| --- | --- | --- |
| **See** | How fast are Moroccan shops and public services, next to France, the UK and the USA? | MVP |
| **Test** | How good is my site, and what should be fixed first? | MVP |
| **Watch** | When did my page become slow, and after which deploy? | Release 2 |

A test gives one report with two views: one for the business owner, without technical terms, and one for the developer.

## Stack

TypeScript, Next.js, NestJS, PostgreSQL with Prisma, Redis with BullMQ, OpenTelemetry and Grafana, Docker Compose, GitHub Actions.

## Documents

- [plan.md](plan.md): mission, MVP scope, rules and roadmap
- [docs/stack.md](docs/stack.md): what is used and why
- [docs/architecture.md](docs/architecture.md): how the parts work together
- [docs/process.md](docs/process.md): how a task goes from an idea to `main`, and the role of each AI agent

Work is tracked in the repo's issues.

## Data

Real-visitor data comes from Google's Chrome UX Report (CrUX), under CC BY 4.0.

## Author

Ilyas Sennane, full-stack developer, Morocco. [GitHub](https://github.com/Sennaneilyas)
