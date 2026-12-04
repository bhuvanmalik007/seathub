@AGENTS.md
# SeatHub

Event ticketing API built as a step-by-step backend learning project.
Stack: NestJS, TypeScript (strict, ESM), PostgreSQL, Prisma, Vitest. AWS later.
Roadmap and current step: docs/ROADMAP.md

## Working agreement
- I'm learning. Explain the "why" briefly before the "how".
- Don't write or edit code unless I explicitly ask. Default to guiding, reviewing and answering.
- When reviewing, point out problems and let me fix them.
- If there are several reasonable approaches, state the trade-off in 1–2 sentences and recommend one.
- Explain errors before fixing them.

## Commands
- `npm run start:dev`: run the API in watch mode
- `npm test`: unit tests (Vitest)
- `npm run test:e2e`: end-to-end tests (Vitest, `vitest.config.e2e.ts`)
- `npm run lint`: oxlint

## Conventions
- Conventional Commits (feat, fix, test, refactor, chore, docs)
- One branch per roadmap step, named `short-name` (e.g. `nest-fundamentals`), no `step-NN` prefix

## ESM and Vitest
- The project is ESM (`"type": "module"`): relative imports end in `.js`, `__dirname` doesn't exist (use `import.meta.dirname`).
- Tests use Vitest: mocks are `vi.fn()` / `vi.spyOn()`, never `jest.*`.