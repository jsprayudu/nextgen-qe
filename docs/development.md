# Development Guide

## Requirements

- Node.js 20+
- pnpm 9+
- Docker Desktop (for local infrastructure)

## Install dependencies

```bash
corepack enable
pnpm install
```

## Workspace conventions

- Applications live in `apps/`.
- Reusable libraries live in `packages/`.
- Shared TypeScript compiler settings live in `tsconfig.base.json`.
- Keep package dependencies directional: applications may depend on packages; the core engine should not depend on applications.

## Quality checks

As package scripts are introduced, use the root commands:

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

The root scripts intentionally use `--if-present` while the monorepo is being bootstrapped.
