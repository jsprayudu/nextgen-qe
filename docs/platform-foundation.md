# Platform foundation

## Workspace conventions

- Node.js 20+ and pnpm 9.15.0 are the supported toolchain.
- Applications live under `apps/*`; reusable libraries live under `packages/*`.
- Keep application-specific dependencies in the owning workspace package.
- Shared runtime contracts belong in `packages/contracts`; execution logic belongs in `packages/core-engine`.
- Never commit `.env` files or credentials.

## Local database

1. Copy `.env.example` to `.env`.
2. Run `docker compose up -d postgres`.
3. Run `pnpm install`.
4. Run `pnpm db:generate`.
5. Run `pnpm db:migrate` to create a development migration.
6. Start the API with `pnpm --filter @nextgen-qe/api start:dev`.

## Execution history API

- `POST /api/v1/executions`: create a run and its results in one database operation.
- `GET /api/v1/executions?limit=20&offset=0`: list recent runs.
- `GET /api/v1/executions/:id`: fetch a run and its results.
- `PATCH /api/v1/executions/:id/status`: update run status.

Execution creation accepts a run name, optional status and timestamps, and optional result records. Result statuses are `PASSED`, `FAILED`, and `SKIPPED`; run statuses are `QUEUED`, `RUNNING`, `PASSED`, `FAILED`, and `CANCELLED`.

## CI checks

GitHub Actions provisions PostgreSQL and runs Prisma generation, schema synchronization, TypeScript checks, unit tests, builds, and formatting checks on pushes to main/feature branches and pull requests to main.

The initial workflow uses `prisma db push` for CI validation. Use committed Prisma migrations for production deployments.
