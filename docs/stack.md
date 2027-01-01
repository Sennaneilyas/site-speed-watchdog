# Tech stack

Decided on 1 January 2027. This file says what we use and why. Exact versions live in `package.json` and the lockfile. How the parts work together is in [architecture.md](architecture.md).

## Main choices

| Part | Choice | Why | Not chosen |
| --- | --- | --- | --- |
| Repo | One repo, pnpm workspaces | One backlog, and one pull request can change the contract and both sides | One repo per app; Turborepo, until CI is slow |
| Language | TypeScript 6.0, strict, ESM | One language from database to screen | TypeScript 7, until typescript-eslint supports it |
| Runtime | Node 26 LTS | Current long-term version, accepted by every tool below | |
| Web | Next.js 16, App Router | Server-rendered pages that load fast and can be found on Google | |
| Styles | Tailwind CSS 4, own components | The design is made from scratch, see `design-system.md` | Ready-made templates |
| Languages | next-intl, French and English | One address per language | |
| API | NestJS 12 | Clear modules that can later become services | |
| Contract | Zod 4 in a shared package | One source for types, validation and `openapi.yaml` | Hand-written YAML; decorator classes |
| Database | PostgreSQL with Prisma 8 | Relations, constraints, history | SQLite, MongoDB |
| Queue | BullMQ on Redis | Retries, rate limits and schedules for slow audits | Kafka, until several services need the same events |
| Email for contact messages | Resend | Free plan: 100 emails a day and 3,000 a month on 1 January 2027. The message is saved in PostgreSQL first, so none is lost if an email fails | |
| Bot check | Cloudflare Turnstile | Free plan, and no account for the visitor | |

## Quality

| Part | Choice |
| --- | --- |
| Unit and API tests | Vitest, with Supertest for the API |
| Visitor paths | Playwright |
| Lint and format | ESLint with typescript-eslint, Prettier |
| CI/CD | GitHub Actions |
| Logs, metrics, traces | OpenTelemetry, with Pino for structured logs |
| Viewing them | `grafana/otel-lgtm` container while developing, Grafana Cloud's free plan after launch |

## Hosting

- **While building:** everything runs on Ilyas's laptop with Docker Compose, within Docker's 4 GB limit.
- **After launch:** one small Linux server runs everything with Docker Compose, behind Cloudflare's free CDN. Grafana stays outside it, to save memory and to keep working when the server fails.
- **Costs from launch:** the server, about 6 to 10 euros a month, and a domain name, paid yearly.
- Vercel's free plan is for personal, non-commercial use only, so the web app runs on the same server.

## Version rule

Checked against the npm registry on 1 January 2027: typescript-eslint 8 accepts TypeScript below 6.1, while the newest TypeScript is 7.1. Check again before moving up. Never install the newest major version without reading what its neighbours accept.

## Design is a separate layer

Name, logo, identity, interfaces, dashboard and charts are decided by Ilyas in their own phase and written in `design-system.md`. Until then, this file chooses no component or chart library, and the API and its contract don't depend on any of it.
