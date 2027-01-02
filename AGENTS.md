# Site speed watchdog

Shows anyone, in words they understand, how good a website is for its visitors and where it stands next to Moroccan sites. Scope and rules are in [plan.md](plan.md).

**State:** the workspace runs, with a health check and one empty page. No product feature exists yet.

## Stack

- TypeScript strict, ESM. Node 26 LTS.
- Package manager: **pnpm** only, with workspaces. Never `npm` or `yarn`.
- Web: Next.js 16 (App Router), Tailwind CSS 4, next-intl in French and English.
- API and worker: NestJS 12, PostgreSQL with Prisma 8, BullMQ on Redis.
- Contract: Zod 4 in `packages/contract`.
- Tests: Vitest, Supertest, Playwright.

## Map

```text
apps/web            pages, no business rules
apps/api            API and worker processes
packages/contract   schemas and types shared by both
data/sites.json     the 60 barometer sites (not created yet)
tools/guardrails    checks and limits for agents (not built yet)
docs/               decisions and guides
```

Each app and package has its own `AGENTS.md` with only what differs there. Read it before you change a file in that folder.

## Before you start

1. Read your role file in `docs/team/`: [PM](docs/team/pm.md), [Engineer](docs/team/software-engineer.md), [QA](docs/team/qa-engineer.md) or [Orchestrator](docs/team/orchestrator.md).
2. Read the issue, then only the files under its "Read first".
3. Read more only when the table below says so. Extra context makes worse work.

## Spec first

- A feature needs `SPEC.md` and a groomed issue. Build what they say, and invent nothing.
- `SPEC.md` grows step by step. It says what the product gives at the current step and what comes later. Don't build what is later.
- A gap is written down before it is built. Never fill it with a guess:
  - The PM takes the small decisions while grooming, and writes them in the issue.
  - The Engineer decides only internal code details, such as names and structure.
  - If something is missing or two documents disagree, don't ask Ilyas and don't guess. Send the issue back to `backlog` and say what is missing.
  - If the missing decision isn't small, the PM sets the issue to `blocked`, and Ilyas completes `SPEC.md`.
- A pull request that builds a decision taken in the issue also writes it into `SPEC.md`, and adds nothing else there.
- Don't change an acceptance criterion to fit the code. If it is wrong, say so.
- Without an issue, change only documents and config, or make a small fix that Ilyas asks for, through a pull request. File other work as a new issue.
- An issue labelled `mine` is Ilyas's to code. Don't write it, only review and explain.
- The guardrails and limits in [docs/guardrails.md](docs/guardrails.md) always apply.

## Check your work

Run these from the root, and show the output.

| Command | Checks |
| --- | --- |
| `pnpm typecheck` | Types in every package |
| `pnpm lint` | ESLint and Prettier |
| `pnpm test` | Unit and API tests |
| `pnpm test:e2e` | Visitor paths, when a page changed |
| `pnpm build` | The apps build |
| `pnpm openapi:check` | `openapi.yaml` matches the schemas |

- In a fresh clone, first run `cp .env.example .env` and `pnpm install`.
- Tests need the services: `pnpm dev:services`, then `pnpm db:migrate`.
- Browser tests need, once, `pnpm --filter @watchdog/web exec playwright install chromium`.
- `pnpm dev` starts the site, the API and the worker.
- Never report a command as passed without running it.

## Read more when

| You are about to | Read |
| --- | --- |
| Add a package or change a tool | [docs/stack.md](docs/stack.md) |
| Add a module, a job, a table or a call to another service | [docs/architecture.md](docs/architecture.md) |
| Write or change a test | [docs/testing-guidelines.md](docs/testing-guidelines.md) |
| Move an issue, open a pull request or merge | [docs/process.md](docs/process.md) |
| Write or change what a page shows or does | `SPEC.md`. Until it exists, build no feature |
| Write or change a screen | `docs/design-system.md`. Until it exists, design no screen |

## Always

- Write code, comments, commits and issues in English.
- Start every issue or pull request comment with your role, such as `## Engineer`. Only a comment from Ilyas's account without a role heading is Ilyas speaking.
- Never commit secrets, personal details or a client's name without written agreement.
- Never name an AI tool as author or co-author.
- Work on a branch. `main` only accepts pull requests that pass CI. Commit small working steps, as `type: what changed`.
