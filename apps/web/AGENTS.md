# Web

Root rules: [AGENTS.md](../../AGENTS.md).

- Next.js changes often. Read the guide in `node_modules/next/dist/docs/` before you use one of its APIs. `next.config.ts` stops `next dev` from writing into this file. Keep it that way.
- The web app holds no business rules. It talks only to the API, never to PostgreSQL, Redis or Google.
- Data types and validation come from `packages/contract`. Don't redeclare them.
- Render on the server. Use a client component only where the visitor interacts.
- Every visible text is in `messages/fr.json` and `messages/en.json`, never inside a component.
- Every screen handles loading, empty, error and no data.
- Everything works with a keyboard, has a visible focus and readable contrast.
- No component or chart library until `docs/design-system.md` names one.
