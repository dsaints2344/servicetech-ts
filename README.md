# ServiceTech

Technician & team management app, built as a full-stack **TypeScript** monorepo:
a **NestJS + TypeORM** API and an **Angular + Taiga UI** single-page app.

> Migrated from a Laravel 7 (PHP) + Vue 2 monolith. See [MIGRATION.md](MIGRATION.md) for the
> full before/after, decisions, and caveats.

## Stack

| | |
|--|--|
| **Backend** | NestJS 11, TypeORM 0.3, MySQL, JWT auth |
| **Frontend** | Angular 22 (standalone, esbuild), Taiga UI 5, Angular Router, signals |
| **Tooling** | ESLint + Prettier (both projects) |

## Structure

```
backend/       NestJS + TypeORM API  (see backend/src)
frontend/      Angular + Taiga UI SPA (see frontend/src)
MIGRATION.md   Migration notes (Laravel/Vue → NestJS/Angular)
```

## Prerequisites

- Node.js 22.22+/24.15+/26+ and npm
- A running MySQL instance

## Getting started

### Backend — `http://localhost:3000/api`

```bash
cd backend
cp .env.example .env      # set DB_* credentials and JWT_SECRET
npm install
# create the database named in DB_DATABASE, then:
npm run migration:run     # create the schema
npm run start:dev
```

### Frontend — `http://localhost:4200`

```bash
cd frontend
npm install
npm start
```

The API base URL is set in `frontend/src/environments/environment.ts`.

## Commands

| | Backend | Frontend |
|--|---------|----------|
| Build | `npm run build` | `npm run build` |
| Dev server | `npm run start:dev` | `npm start` |
| Lint | `npm run lint` | `npm run lint` |
| Format | `npm run format` | `npm run format` |
| DB migrate | `npm run migration:run` / `migration:revert` | — |

## API overview

REST endpoints under the `/api` prefix, authenticated with a JWT Bearer token:

- `POST /api/auth/login` → `{ status, token, user }`
- `GET /api/user`, `PATCH /api/user`, `PATCH /api/user/password`
- `GET /api/teams`, `GET /api/teams/:id`, `POST /api/teams/store`,
  `PUT /api/teams/:id`, `POST /api/teams/destroy`, `DELETE /api/teams/:id/destroy`

See [MIGRATION.md](MIGRATION.md) for the mapping from the original Laravel routes.
