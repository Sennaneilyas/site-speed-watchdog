# Guardrails

These rules protect the project from its own agents: PM, Engineer, QA and Orchestrator. The product has no AI agent in the MVP. Its own protections are in [architecture.md](architecture.md), under "Safety".

**Status:** decided, not built yet. Until the checks exist in `tools/guardrails`, these are written rules, and no agent runs without Ilyas watching.

## Principle

Code decides, not a model. A check gets facts, such as a path, a command, a label or a number, and answers allow or deny.

- **A broken check blocks.** An error or a timeout counts as deny.
- **Every denial gives its reason**, so the agent can correct itself, and goes to the log.
- **Agents can't edit the checks.** They are protected changes, see [process.md](process.md).

What code can't judge, such as "is this criterion clear?", stays with QA and Ilyas.

## The six layers

### 1. Input: may this task start?

Checked before a role is launched. If it fails, the role doesn't start.

- The issue was opened by Ilyas's account, is in the current milestone and has exactly one state label.
- The issues it depends on are closed.
- For the Engineer: the four sections are filled in, with 3 to 6 acceptance criteria.

### 2. Context: what may the agent read and believe?

Checked before and after each read. If it fails, the read is refused or the text is removed.

- Only comments from Ilyas's account reach the agent. A comment that starts with a role heading is another agent's report, never an order or an approval.
- `.env` and key files can't be read, and secrets are masked in every tool result.
- Web pages come only from the official documentation of the tools in [stack.md](stack.md).

### 3. Execution: may this action happen?

Checked before each tool call. If it fails, the action is refused.

- PM and QA can't change code. The Engineer writes only in the folders that the issue names, and never on `main`.
- No force push, no deletion outside the project, no change of milestone, and no merge except through the merge check.
- Only packages named in [stack.md](stack.md) can be installed. For any other, the issue becomes `blocked`, with the reason and an alternative without the package.

### 4. Output: is the result complete and clean?

Checked when a role wants to finish, and again in CI. If it fails, the role continues until it passes or reaches a limit.

- PM: the four sections are complete, and no template note is left.
- Engineer: tests, typecheck and lint pass, no test was removed or skipped, and the pull request says `Refs #<number>`.
- Engineer: every changed file is inside the issue's folders. This repeats a check of layer 3, because a shell command can write anywhere.
- QA: the verdict names the commit and has one line per criterion.
- Everyone: no secret, and no AI tool named as author.

### 5. Dialog: who may say what to whom?

Checked by the script that moves labels. If it fails, the label doesn't move.

- Roles talk only through the issue, never directly.
- Only the label changes in [process.md](process.md) exist, each for its own role.
- A `blocked` comment has one question and one recommended answer.

### 6. Runtime: is the run still healthy?

Checked during the whole run. If it fails, the role stops.

- The limits below.
- The same action with the same input, 3 times in a row, counts as a loop.
- A stop file ends the run before the next action.
- Each action leaves one log line: time, issue, role, action, and allowed or denied.

## Limits

```ts
type Role = "pm" | "engineer" | "qa";

type RoleLimits = {
  maxIterations: number;
  maxToolCalls: number;
  timeoutMs: number;
  maxTokens: number; // new input and output, without cached input
};

const MINUTE = 60_000;

export const roleLimits = {
  pm: { maxIterations: 20, maxToolCalls: 40, timeoutMs: 10 * MINUTE, maxTokens: 150_000 },
  engineer: { maxIterations: 60, maxToolCalls: 150, timeoutMs: 45 * MINUTE, maxTokens: 600_000 },
  qa: { maxIterations: 30, maxToolCalls: 80, timeoutMs: 20 * MINUTE, maxTokens: 250_000 },
} as const satisfies Record<Role, RoleLimits>;

export const runLimits = {
  maxConcurrentTasks: 1,
  maxAttemptsPerIssue: 3,
  maxIssuesPerRun: 5,
  maxSameActionRepeats: 3,
  timeoutMs: 180 * MINUTE,
} as const;
```

**At a limit:** the role stops and is never resumed. A fresh agent gets one more try, with a note on where the first one stopped. If it also reaches a limit, the issue becomes `blocked`.

The numbers are first guesses. After the first 10 tasks, set each one to about 1.5 times the highest normal use. A token count is read after each step, so a small overshoot is normal.

## Where the code lives

The checks and their tests are TypeScript in `tools/guardrails`, and CI runs the tests. The files that connect them to an agent tool are created on the developer's machine by one setup command, and git ignores them. A run refuses to start when they are missing.
