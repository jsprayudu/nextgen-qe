# Architecture

## High-level components

NextGen QE is planned as a pnpm monorepo with three applications and reusable packages.

- **Web app:** project, test-suite, run and report experience.
- **API:** authentication boundary, project metadata, run orchestration and persistence.
- **CLI:** local and CI entry point for validating and executing test definitions.
- **Contracts:** shared domain types and runtime schemas.
- **Core engine:** execution lifecycle, scheduling hooks, cancellation and result aggregation.
- **Adapters:** browser and HTTP/API integrations behind stable interfaces.
- **Reporting:** normalized events, summaries and export formats.

## Execution lifecycle

1. Load and validate a test definition.
2. Resolve configuration and secret references.
3. Select the required adapter.
4. Execute steps and emit structured events.
5. Normalize outcomes into a run result.
6. Persist and publish reports through configured reporters.

## Design constraints

- Keep the core engine independent of the web UI and database implementation.
- Keep adapter-specific dependencies inside adapter packages.
- Use shared contracts at application boundaries.
- Never store plaintext secrets in test definitions or run logs.
- Keep advanced self-healing internals out of the public MVP until design and IP review are complete.

## Initial delivery sequence

1. Repository conventions, contracts and developer workflow.
2. Core execution interfaces and HTTP adapter.
3. CLI execution path and sample API checks.
4. Persistence/API integration.
5. Browser adapter and dashboard.
6. CI templates, reporting and governance capabilities.
