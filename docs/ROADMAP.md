# SeatHub Roadmap

Event ticketing API built step by step to learn backend engineering:
schema design, querying, Prisma, APIs, migrations, indexes, cursor pagination,
concurrency, testing, CI/CD and AWS.

**Stack:** NestJS · TypeScript (strict, ESM) · PostgreSQL · Prisma · Vitest · Docker · GitHub Actions · AWS
**Cost goal:** ~$0. Local Docker for development; AWS free tier / scale-to-zero at the end.

## How we work
- One branch per step, named `short-name` (e.g. `nest-fundamentals`), merged into `main` via PR.
- Conventional Commits: `feat`, `fix`, `test`, `refactor`, `chore`, `docs`.
- Each step ends with working code, passing tests and a merged PR.
- ESM project: relative imports end in `.js`, use `import.meta.dirname` instead of `__dirname`. Tests run on Vitest (`vi.fn()`, not `jest.fn()`).
- Agent workflow: I write the code; Claude explains, reviews and answers.
  Use plan mode for multi-file changes. Start a fresh session per step.

## Domain
Organizers create **events** at **venues**. Each event has **ticket tiers**
(e.g. General, VIP) with limited capacity. A user places a **hold** on tickets
(it expires after 10 minutes), then checks out to create an **order**. Expired
holds release their tickets. The system must never oversell.

---

## Status

- [x] 0. Tooling, scaffold, GitHub repo
- [x] 1. NestJS fundamentals
- [ ] 2. Postgres in Docker
- [ ] 3. Prisma and the first migration
- [ ] 4. Events CRUD API
- [ ] 5. Testing foundations
- [ ] 6. Seeding at scale
- [ ] 7. Cursor pagination, filtering, sorting
- [ ] 8. Indexes and query plans
- [ ] 9. Ticket tiers, holds, orders schema
- [ ] 10. Concurrency: holding tickets safely
- [ ] 11. Checkout and idempotency
- [ ] 12. Hold expiry job
- [ ] 13. Reporting queries
- [ ] 14. Migration hygiene
- [ ] 15. CI with GitHub Actions
- [ ] 16. Deploy to AWS
- [ ] 17. (Optional) Auth
- [ ] 18. (Optional) Observability

---

## Steps

### 0. Tooling, scaffold, GitHub repo
**Learn:** Git config, Conventional Commits, repo hygiene, CLAUDE.md.
**Done when:** Nest app runs locally; clean history pushed to GitHub.

### 1. NestJS fundamentals — `nest-fundamentals`
**Learn:** modules, controllers, providers, dependency injection, request lifecycle, config via env vars.
**Build:** `GET /health` endpoint; `ConfigModule` reading `.env`.
**Done when:** you can explain how a request reaches a controller method and who creates services.

### 2. Postgres in Docker — `postgres-docker`
**Learn:** where the DB lives locally: containers, images, volumes, port mapping, connection strings; `psql` basics.
**Build:** `docker-compose.yml` with a dev DB and a separate test DB; `.env.example`.
**Done when:** you can connect with `psql`, stop/start the container without losing data, and explain why.

### 3. Prisma and the first migration — `prisma-setup`
**Learn:** Prisma schema, models, relations, `migrate dev`, reading generated SQL, Prisma Studio.
**Build:** `Organizer`, `Venue`, `Event` models; first migration; `PrismaService`.
**Done when:** tables exist in Postgres and you can explain every line of the migration SQL.

### 4. Events CRUD API — `events-crud`
**Learn:** DTOs, `class-validator`, pipes, exception filters, mapping Prisma errors to HTTP codes, REST conventions.
**Build:** create, read, update and delete for events (plus organizers and venues).
**Done when:** invalid input returns 400, missing records 404, unique violations 409.

### 5. Testing foundations — `testing`
**Learn:** unit vs integration vs e2e; Vitest; mocking; testing against a real Postgres; isolating tests from each other.
**Build:** unit tests for services; e2e tests for the events API using the test DB.
**Done when:** `npm test` and `npm run test:e2e` pass from a clean DB.

### 6. Seeding at scale — `seed`
**Learn:** seed scripts, generating fake data, bulk inserts (`createMany`), why realistic volume matters.
**Build:** seed ~100k events across cities, dates, categories and price ranges.
**Done when:** one command resets and reseeds the DB in seconds.

### 7. Cursor pagination, filtering, sorting — `pagination`
**Learn:** why offset pagination breaks (drift, slow deep pages); keyset/cursor pagination; composite cursors for non-unique sort keys; opaque base64 cursors; stable tie-breakers.
**Build:** `GET /events?city=&from=&to=&minPrice=&sort=date|price&cursor=&limit=`.
**Done when:** paging through all results never skips or repeats a row, even while rows are inserted.

### 8. Indexes and query plans — `indexes`
**Learn:** `EXPLAIN ANALYZE`, sequential vs index scans, B-tree composite indexes and column order, partial indexes, index cost on writes.
**Build:** indexes matching the step 7 queries, with before/after timings recorded in the PR.
**Done when:** every listing query uses an index and you can justify each one.

### 9. Ticket tiers, holds, orders — `orders-schema`
**Learn:** modelling money (integer cents), enums, `CHECK` constraints, cascade rules, migrating tables that already hold data.
**Build:** `TicketTier`, `Hold`, `Order`, `OrderItem` models and migrations.
**Done when:** the DB itself rejects invalid states (e.g. negative stock).

### 10. Concurrency: holding tickets safely — `concurrency`
**Learn:** race conditions, transactions, isolation levels, `SELECT ... FOR UPDATE`, optimistic locking, atomic conditional updates.
**Build:** `POST /holds`; a test that fires 100 parallel requests at the last 10 tickets.
**Done when:** the test proves exactly 10 succeed and nothing oversells.

### 11. Checkout and idempotency — `checkout`
**Learn:** idempotency keys, order state machine, multi-table transactions, retries.
**Build:** `POST /orders` (hold to order); order history with cursor pagination.
**Done when:** retrying the same checkout request never creates a duplicate order.

### 12. Hold expiry job — `hold-expiry`
**Learn:** scheduled jobs, batch updates, idempotent jobs, index on `expiresAt`.
**Build:** a job that releases expired holds (Nest scheduler now; EventBridge + Lambda in step 16).
**Done when:** expired holds return their tickets to stock, and running the job twice is safe.

### 13. Reporting queries — `reporting`
**Learn:** aggregations, `groupBy`, `$queryRaw` and typed raw SQL, window functions, where Prisma stops and SQL starts.
**Build:** revenue per event, sell-through rate, top events by city.
**Done when:** reports return correct numbers against the seeded data, with tests.

### 14. Migration hygiene — `migrations`
**Learn:** expand/contract (zero-downtime renames), data migrations, backfills, recovering from a failed migration, `migrate deploy` vs `migrate dev`.
**Build:** rename a column on a populated table without downtime.
**Done when:** you can describe a safe production migration process.

### 15. CI with GitHub Actions — `ci`
**Learn:** workflows, Postgres service containers, caching, branch protection, required checks.
**Build:** lint, type-check, unit and e2e tests on every PR.
**Done when:** a PR cannot merge into `main` while tests fail.

### 16. Deploy to AWS — `aws`
**Learn:** where the DB lives on a server: VPC, subnets, security groups, RDS/Aurora, connection pooling, Secrets Manager or SSM, IAM, Lambda + API Gateway, running migrations in production, billing alarms.
**Build:** billing alarm first; database; API on Lambda; expiry job on EventBridge; CD from GitHub Actions.
**Done when:** a public API URL works, costs stay ~$0, and you can tear it all down and recreate it.

### 17. (Optional) Auth — `auth`
**Learn:** JWT, guards, password hashing, authorization rules (organizers only edit their own events).

### 18. (Optional) Observability — `observability`
**Learn:** structured logs, tracing, metrics; OpenTelemetry vs a hosted service; CloudWatch.

---

## Learning log
Short notes after each step: what surprised you, what broke, what you'd do differently.

- Step 0: Nest CLI's optional observability add-on broke `npm install`; re-scaffolded without it. Moved to Node 26.
- Step 1: A controller belongs to its feature module only; registering it in `AppModule` too didn't fail, so nothing flagged it. Env vars are always strings, and `get<number>()` doesn't convert them, so validate and coerce at startup (Zod). Editor formatting didn't follow `.prettierrc` at first; check with `prettier --check`.