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

2. Copy the environment template and start Postgres:

   ```bash
   cp .env.example .env.local
   docker compose up -d postgres
   npm run db:migrate
   ```

3. Start the web app:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000).

## Workspace layout

| Path                | Purpose                                         |
| ------------------- | ----------------------------------------------- |
| `apps/web`          | Next.js application                             |
| `packages/shared`   | Shared types, env helpers, and auth scaffolding |
| `packages/database` | Prisma schema, migrations, and database client  |
| `packages/auth`     | Session tokens, password hashing, and API guards |

## Scripts

| Command                  | Description                           |
| ------------------------ | ------------------------------------- |
| `npm run dev`            | Start the web app in development mode |
| `npm run build`          | Build the web app for production      |
| `npm run typecheck`      | Run TypeScript project references     |
| `npm run lint`           | Run ESLint                            |
| `npm run format`         | Format files with Prettier            |
| `npm run format:check`   | Verify formatting                     |
| `npm test`               | Run Vitest unit tests                 |
| `npm run db:migrate`     | Apply database migrations             |
| `npm run db:migrate:dev` | Create or apply migrations locally    |
| `npm run db:generate`    | Regenerate the Prisma client          |

## Environment variables

| Variable         | Required   | Description                           |
| ---------------- | ---------- | ------------------------------------- |
| `SESSION_SECRET` | Production | Secret used to sign session cookies   |
| `DATABASE_URL`   | Yes        | Postgres connection string for Prisma |

See `.env.example` for local defaults.
