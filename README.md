# PRD Ingestion

Monorepo for uploading and parsing PRD documents to define product scope.

## Prerequisites

- Node.js 22+
- npm 10+

## Getting started

1. Install dependencies:

   ```bash
   npm ci
   ```

2. Copy an environment profile to the repo root:

   ```bash
   cp config/env.development.example .env.local
   ```

   Staging and production templates live in `config/` and should be loaded from your deployment platform's secret store — never commit real secrets.

3. Start the web app:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000).

## Workspace layout

| Path              | Purpose                                          |
| ----------------- | ------------------------------------------------ |
| `apps/web`        | Next.js application                              |
| `packages/shared` | Shared types, env helpers, and auth scaffolding  |
| `config/`         | Environment profile templates for dev/stage/prod |

## Scripts

| Command                | Description                           |
| ---------------------- | ------------------------------------- |
| `npm run dev`          | Start the web app in development mode |
| `npm run build`        | Build the web app for production      |
| `npm run typecheck`    | Run TypeScript project references     |
| `npm run lint`         | Run ESLint                            |
| `npm run format`       | Format files with Prettier            |
| `npm run format:check` | Verify formatting                     |
| `npm test`             | Run Vitest unit tests                 |
| `npm run check`        | Run the full CI check suite locally   |

## Repository conventions

- **Node.js 22+** — pinned via `.nvmrc`; run `nvm use` after cloning.
- **npm workspaces** — `apps/*` for deployable apps, `packages/*` for shared libraries.
- **Formatting** — Prettier with `.editorconfig` for editor consistency.
- **Linting** — ESLint flat config at the repo root.
- **CI** — GitHub Actions runs typecheck, lint, format check, test, and build on every PR.

## Environment variables

| Variable         | Required                  | Description                                      |
| ---------------- | ------------------------- | ------------------------------------------------ |
| `APP_ENV`        | Recommended               | Active profile: development, staging, production |
| `SESSION_SECRET` | Staging & production      | Secret used to sign session cookies              |
| `DATABASE_URL`   | Staging & production      | Postgres connection string for Prisma            |
| `PORT`           | Optional (default `3000`) | HTTP port for the web app                        |

See `config/env.*.example` for profile-specific templates and `.env.example` for a quick local start.
