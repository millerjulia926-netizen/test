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

2. Copy the environment template and adjust values as needed:

   ```bash
   cp .env.example .env.local
   ```

3. Start the web app:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000).

## Workspace layout

| Path              | Purpose                                         |
| ----------------- | ----------------------------------------------- |
| `apps/web`        | Next.js application                             |
| `packages/shared` | Shared types, env helpers, and auth scaffolding |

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

| Variable         | Required   | Description                           |
| ---------------- | ---------- | ------------------------------------- |
| `SESSION_SECRET` | Production | Secret used to sign session cookies   |
| `DATABASE_URL`   | Later WOs  | Postgres connection string for Prisma |

See `.env.example` for local defaults.
