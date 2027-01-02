# Testing guidelines

## What to test

Each acceptance criterion has at least one test, including its failure case. There is no coverage target: a percentage doesn't show that the right things are checked.

| Level | Tool | Use it for |
| --- | --- | --- |
| Unit | Vitest | Rules without input or output: scores, address checks, wording of results |
| API | Vitest and Supertest, with real PostgreSQL and Redis in containers | Endpoints, database rules, jobs |
| Visitor path | Playwright | The few journeys that must never break: test a page, read a report, send a message |

Choose the lowest level that can fail for the right reason. Tests live in the `test/` folder of their app or package, and browser tests in `apps/web/e2e/`.

## Outside services

Tests never call Google, Resend or Turnstile. They use fakes built from saved real answers, with secrets and personal details removed. Each fake also covers the answers that go wrong: no data, quota reached, slow and broken.

## How to write one

- The name says the behaviour: `refuses a private address`, not `test validateUrl`.
- Write it first, or check that it fails without your change.
- A test sets up its own data and passes in any order.
- Control the clock and random values. Never wait with a fixed sleep.
- Check what a user or caller can see, not private functions.
- A bug gets a failing test before its fix.

## Never

- Skip, delete or weaken a test to make the suite pass.
- Retry a flaky test until it is green. A test that passes only on CI's retry is flaky too. Find the cause, or file an issue and say so.
- Report a command as passed without running it.
