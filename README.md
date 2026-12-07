# NextGen QE

**Next-generation Quality Engineering platform for Web, API and CLI testing.**

NextGen QE is an open-source, TypeScript-first quality engineering platform designed to bring test authoring, execution, reporting and governance into one extensible workflow.

> Project status: early-stage MVP. The first runnable slice includes a NestJS health API and a TypeScript CLI for HTTP/API checks.

## Current MVP

- NestJS API with a health endpoint.
- TypeScript CLI that executes JSON-defined HTTP requests.
- Assertions for expected HTTP status and response-body text.
- Example API health-check definition.
- pnpm workspace structure and GitHub Actions workflow.

## Planned technology

| Area | Technology |
|---|---|
| Web dashboard | React, TypeScript, Vite |
| API service | NestJS, TypeScript |
| Persistence | PostgreSQL, Prisma |
| CLI | TypeScript |
| Validation | Zod |
| Unit testing | Vitest |
| Automation adapters | Native HTTP/API adapter and browser automation foundation |
| Local infrastructure | Docker Compose |
| CI | GitHub Actions |
| Monorepo | pnpm workspaces |

## Repository layout

```text
apps/
  api/                 NestJS API service
  cli/                 TypeScript command-line runner
  web/                 Planned React dashboard
packages/
  contracts/           Shared types and schemas (planned)
  core-engine/         Execution orchestration (planned)
  http-adapter/        HTTP/API execution adapter (planned)
  browser-adapter/     Browser automation adapter (planned)
  reporting-engine/    Result normalization and reporting (planned)
  shared/              Shared utilities (planned)
examples/              JSON test definitions
docs/                  Architecture and contributor documentation
.github/workflows/     Continuous integration
```

## Getting started

### Prerequisites

- Node.js 20 or later
- pnpm 9 or later

### Install dependencies

```bash
corepack enable
pnpm install
```

### Start the API

```bash
pnpm --filter @nextgen-qe/api start:dev
```

Health endpoint: `http://localhost:3001/api/v1/health`.

### Build and run the CLI

```bash
pnpm --filter @nextgen-qe/cli build
node apps/cli/dist/index.js run examples/api-health-check.json
```

Start the API before running the example. The CLI exits with code 0 when all configured assertions pass and a non-zero code when a test fails.

## Platform foundation (in progress)

The `feature/platform-foundation` branch adds the first persistence slice:

- Prisma schema for execution runs and individual test results.
- PostgreSQL local development service through Docker Compose.
- NestJS endpoints to create, list and retrieve execution history, and update run status.
- Vitest unit tests for execution persistence behavior.
- GitHub Actions checks for Prisma generation, database schema validation, typechecking, unit tests, build and formatting.

See [platform foundation setup](docs/platform-foundation.md) for local database instructions and API examples. These changes are under CI validation and are not yet merged into `main`.

## Product principles

1. **Extensible:** adapters and reporters should be replaceable.
2. **Traceable:** every run should have a stable ID, timestamps and structured outcomes.
3. **Portable:** local execution and CI execution should use the same contracts.
4. **Secure by default:** secrets belong in environment variables or a secret manager, never in source control.
5. **Incremental:** stable public interfaces before advanced automation capabilities.

## Security and responsible disclosure

Do not commit credentials, access tokens, customer data or production test data. Before enabling hosted execution for untrusted users, implement outbound URL allow-listing, private-network and cloud-metadata blocking, redirect revalidation, timeouts, response-size limits, secret redaction and isolated workers. See [SECURITY.md](SECURITY.md) for reporting guidance.

## Contributing

Contributions are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) and open an issue before making substantial changes.

## License

Apache-2.0. See [LICENSE](LICENSE).
