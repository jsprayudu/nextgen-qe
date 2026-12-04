# NextGen QE

**Next-generation Quality Engineering platform for Web, API and CLI testing.**

NextGen QE is an open-source, TypeScript-first quality engineering platform designed to bring test authoring, execution, reporting and governance into one extensible workflow.

> Project status: early-stage MVP. Interfaces and package boundaries may evolve as the platform develops.

## Vision

- One execution model for browser, API and command-line checks.
- Reusable contracts and a pluggable execution engine.
- Clear, machine-readable results and human-friendly reports.
- Local-first development with Docker-backed services.
- CI-ready workflows that can run in GitHub Actions and other CI systems.

## Planned technology

| Area | Technology |
|---|---|
| Web dashboard | React, TypeScript, Vite |
| API service | NestJS, TypeScript |
| Persistence | PostgreSQL, Prisma |
| CLI | TypeScript, Commander |
| Validation | Zod |
| Unit testing | Vitest |
| Automation adapters | Playwright foundation and native HTTP/API adapter |
| Local infrastructure | Docker Compose |
| CI | GitHub Actions |
| Monorepo | pnpm workspaces |

## Repository layout

```text
apps/
  web/                 React dashboard
  api/                 NestJS API
  cli/                 Command-line interface
packages/
  contracts/           Shared types and schemas
  core-engine/         Execution orchestration
  http-adapter/        HTTP/API execution adapter
  browser-adapter/     Browser automation adapter
  reporting-engine/    Result normalization and reporting
  shared/              Shared utilities
prisma/                Database schema and migrations
examples/              Example test definitions
docs/                  Architecture and contributor documentation
infrastructure/        Docker Compose and local infrastructure
.github/workflows/     Continuous integration
```

## Getting started

The repository is being bootstrapped in stages. The initial commit establishes the architecture, workspace conventions and contribution workflow. Application packages and runnable examples will be added incrementally.

### Prerequisites

- Node.js 20 or later
- pnpm 9 or later
- Docker Desktop (for PostgreSQL and local services)

### Setup

```bash
corepack enable
pnpm install
```

When the workspace applications and Docker Compose services are available, their individual startup commands will be documented here and in `docs/development.md`.

## Product principles

1. **Extensible:** adapters and reporters should be replaceable.
2. **Traceable:** every run should have a stable ID, timestamps and structured outcomes.
3. **Portable:** local execution and CI execution should use the same contracts.
4. **Secure by default:** secrets belong in environment variables or a secret manager, never in source control.
5. **Incremental:** stable public interfaces before advanced automation capabilities.

## Security and responsible disclosure

Do not commit credentials, access tokens, customer data or production test data. See [SECURITY.md](SECURITY.md) for reporting guidance.

## Contributing

Contributions are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) and open an issue before making substantial changes.

## License

Apache-2.0. See [LICENSE](LICENSE).
