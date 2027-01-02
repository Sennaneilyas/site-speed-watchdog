# Contract

Root rules: [AGENTS.md](../../AGENTS.md).

- Zod schemas are the only source. Types are inferred from them.
- `openapi.yaml` is generated. After a change run `pnpm openapi:generate`, and never edit the file by hand.
- No import from `apps/`, and nothing that only runs in Node or only in a browser.
- A changed field is changed on both sides in the same pull request.
