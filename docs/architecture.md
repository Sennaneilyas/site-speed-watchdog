# Architecture

One NestJS codebase runs as two processes, next to one Next.js app. What we use and why is in [stack.md](stack.md).

## Folders

```text
apps/web            Next.js: barometer, test page, report, "how it's built"
apps/api            NestJS: the API process and the worker process
packages/contract   Zod schemas, types, generated openapi.yaml
data/sites.json     The 60 barometer sites, checked by CI
tools/guardrails    Checks and limits for the agents that build this repo
docs/               Decisions and guides
```

## Running parts

| Part | Job | Talks to |
| --- | --- | --- |
| `web` | Shows pages, holds no business rules | `api` only |
| `api` | Checks requests, reads and saves data, adds jobs | PostgreSQL, Redis |
| `worker` | Runs audits and weekly imports | Redis, Google APIs, PostgreSQL |
| PostgreSQL | Keeps everything that must survive a restart | |
| Redis | Holds the queue and request limits; can be lost without losing a report | |

`worker` starts from the same code as `api`, without an HTTP server.

## Modules in `apps/api`

| Module | Owns | MVP |
| --- | --- | --- |
| `sites` | The 60 sites, their country and sector | Yes |
| `field-data` | Weekly real-visitor data from CrUX | Yes |
| `audits` | Lab audits: queue, worker, and the interface with PageSpeed behind it | Yes |
| `reports` | A visitor's test, its two views and its place next to Moroccan sites | Yes |
| `contact` | "Get this fixed" messages | Yes |
| `deploys`, `incidents`, `alerts` | The Watch door | Release 2 |

## What happens when a visitor tests a page

1. `web` sends the URL and the Turnstile token to `api`.
2. `api` checks the token, the visitor's limit and the URL.
3. If a report less than 24 hours old exists for that URL, `api` uses its result and stops here.
4. Otherwise `api` saves a report as `queued`, adds a job, and answers at once with the report's address.
5. `worker` takes the job, calls PageSpeed, and saves the audit. It retries twice, then marks the report `failed`.
6. `worker` emits `audit.finished`. `reports` compares the result with the latest lab audits of the Moroccan sites and marks the report `ready`.
7. Meanwhile, `web` asks for the report's status every two seconds.

One trace follows all seven steps, including the jump through the queue.

Two schedules use the same worker: the CrUX import and the lab audit of the 60 home pages, both once a week.

## Rules that keep modules separable

- A module reads another module's data through its service, never through its tables.
- Work that can wait travels as an event or a job, with an id so that doing it twice changes nothing.
- Everything that crosses a border (HTTP, queue, Google) is validated with a schema from `packages/contract` or the module itself.
- `web` never talks to PostgreSQL, Redis or Google.

When a module leaves, its interface stays and only the transport changes. The signals that start a split are in `plan.md`, under "Growth path".

## Rules the database enforces

- A site has one row per week of real-visitor data, so an import can run twice.
- A report has one status: `queued`, `running`, `ready` or `failed`. A `ready` report always has an audit.
- An audit records its kind and date, and lab and real-visitor data live in separate tables.

## Safety

- Only public `http` and `https` addresses are accepted. Addresses with a password, local names and private IPs are refused.
- Reports have long random addresses, are hidden from search engines, and are deleted after 90 days.
- Secrets come from the environment. They never appear in the repo, in logs or in traces.
- Contact details never go to logs or traces.

## From commit to server

1. A pull request runs typecheck, lint, tests, the `data/sites.json` check, and a check that `openapi.yaml` matches the schemas.
2. A merge to `main` builds the Docker images and stores them in GitHub's registry.
3. The server takes the new images, runs the database migrations, and restarts.
4. If the health check fails, the previous images come back. So a migration must also work with the previous version of the code.

PostgreSQL is backed up every day outside the server, and a restore is tested once before launch.
