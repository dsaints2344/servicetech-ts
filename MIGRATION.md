# ServiceTech — Migration to TypeScript (Angular + NestJS)

This document records the migration of ServiceTech from a **Laravel 7 (PHP) + Vue 2**
monolith to a **TypeScript** stack: a **NestJS + TypeORM** API and an **Angular + Taiga UI**
single-page app.

> **Status:** the new stack is complete and build-verified. The original PHP/Vue source is
> still present for reference and has **not** been removed (see [Rollback](#rollback) and the
> final cleanup step).

---

## 1. Before → after

| Layer | Before | After |
|-------|--------|-------|
| Language | PHP 7.2 / JavaScript | TypeScript |
| Backend | Laravel 7, Eloquent ORM, Blade | **NestJS 11 + TypeORM 0.3** |
| Frontend | Vue 2.6, Vuex 3, Vue Router 3, Buefy/Bulma | **Angular 22 (standalone), Taiga UI 5, Angular Router** |
| Frontend state | Vuex store | **Angular signals + services** |
| Frontend build | Laravel Mix 5 (Webpack 4) | **Angular CLI (`@angular/build`, esbuild)** |
| HTTP client | global `axios` | **`HttpClient`** (typed) |
| Auth | Laravel session + CSRF cookie | **Stateless JWT** (Bearer token) |
| Database | MySQL (Eloquent) | **MySQL (TypeORM)** — unchanged schema |
| Lint/format | StyleCI (PHP), none for JS | **ESLint + Prettier** (both projects) |

---

## 2. Repository layout

```
servicetech-ts/
├── backend/            # NestJS + TypeORM API (NEW)
├── frontend/           # Angular + Taiga UI SPA (NEW)
├── app/, routes/, resources/js/, database/, ...   # original Laravel + Vue (legacy, for reference)
└── MIGRATION.md
```

The two new apps are self-contained. The legacy Laravel/Vue files remain until the cleanup
step is approved.

---

## 3. Backend (`backend/`) — NestJS + TypeORM

### Structure
```
src/
├── main.ts                 # bootstrap: global '/api' prefix, CORS, ValidationPipe, ClassSerializerInterceptor
├── app.module.ts
├── config/data-source.ts   # TypeORM DataSource (app + CLI migrations)
├── common/                 # bigint transformer, Carbon-style date helpers
├── entities/               # User, Team, File
├── migrations/             # 4 TypeORM migrations (users, password_resets, files, teams)
├── auth/                   # JWT: login, guard, strategy
├── users/                  # current-user controller + service
└── teams/                  # teams CRUD controller + service
```

### Eloquent → TypeORM mapping
- **Models → entities.** `User`, `Team`, `File` became TypeORM entities.
- **`$hidden` / `$appends` / accessors → class-transformer.** `@Exclude()` hides fields
  (`password`, `remember_token`, `created_at`/`updated_at`); `@Expose()` getters reproduce the
  appended/computed attributes (`avatar`, `avatar_filename`, `created`, `created_mm_dd_yyyy`,
  `File.url`). A global `ClassSerializerInterceptor` applies them to responses.
- **`SoftDeletes` → `@DeleteDateColumn`** on `Team` (`deleted_at`); deletes use `softDelete()`.
- **Carbon date accessors** (`toFormattedDateString()`, `format('m-d-Y')`) reimplemented in
  `src/common/dates.ts`.
- **BIGINT ids** are returned as strings by the MySQL driver; a transformer / `@Transform`
  converts them back to numbers so the JSON matches the original integer ids.

### Endpoint mapping
The original "API" was served over the **`web` guard** in `routes/web.php` (not `routes/api.php`).
All routes are reproduced under the `/api` prefix, preserving the original (non-RESTful) shapes:

| Original (Laravel, `web`) | New (NestJS) |
|---------------------------|--------------|
| `Auth::routes()` (session login) | `POST /api/auth/login` → `{ status, token, user }`, `GET /api/auth/me` |
| `GET /user` | `GET /api/user` |
| `PATCH /user` | `PATCH /api/user` |
| `PATCH /user/password` | `PATCH /api/user/password` |
| `GET /teams` | `GET /api/teams` |
| `GET /teams/{id}` | `GET /api/teams/:id` |
| `POST /teams/store` | `POST /api/teams/store` |
| `PUT /teams/{id}` | `PUT /api/teams/:id` |
| `POST /teams/destroy` | `POST /api/teams/destroy` (bulk) |
| `DELETE /teams/{id}/destroy` | `DELETE /api/teams/:id/destroy` |

Response envelopes are preserved: `{ data }`, `{ status: true }`, and
`{ status, created, data: { id } }`.

### Auth
Laravel session + CSRF is replaced by **stateless JWT**:
- `POST /api/auth/login` validates the email/password and returns a signed JWT.
- Passwords keep working: Laravel bcrypt hashes (`$2y$`) are verified by `bcryptjs`.
- Protected routes use a `JwtAuthGuard` (Passport JWT strategy) in place of the `auth` middleware.
- There is **no CSRF token flow** (not needed for a Bearer-token API).

---

## 4. Frontend (`frontend/`) — Angular + Taiga UI

### Structure
```
src/app/
├── app.ts / app.html      # root shell wrapped in <tui-root>
├── app.config.ts          # providers: router (+input binding), HttpClient (+interceptors), Taiga event plugins
├── app.routes.ts          # routes mirroring the Vue router
├── core/
│   ├── models/            # Team, User, API envelope types
│   ├── state/app-store.ts # signal store (replaces Vuex)
│   ├── services/          # auth, user, teams (typed HttpClient)
│   ├── interceptors/      # JWT bearer + 401→login
│   └── guards/            # authGuard
├── layout/                # navbar, aside-menu, footer-bar, layout shell
└── features/              # auth/login, dashboard, teams/(index|form)
```

### Vue → Angular mapping
- **Vuex store → `AppStore`** (`core/state/app-store.ts`), a `signal`-based service holding the
  current user and layout flags.
- **Global `axios` → typed `HttpClient` services**, returning `Observable<Team>` / `Observable<User>`.
- **`axios` 401 interceptor → `errorInterceptor`**; CSRF header logic dropped in favour of a
  **JWT bearer `authInterceptor`** (token stored in `localStorage`).
- **Buefy `<b-field>/<b-input>/<b-button>` → Taiga `tui-textfield` / `tuiButton`**;
  `this.$buefy.toast/snackbar` → `TuiAlertService`.
- **Vue Router → Angular Router** with the same paths (`/`, `/teams/index`, `/teams/new`,
  `/teams/:id`); the `props: true` param binding is reproduced with `withComponentInputBinding()`.

---

## 5. Key decisions

| Decision | Rationale |
|----------|-----------|
| **Angular 22 + Taiga UI 5** | "Latest Angular" as requested; Taiga peer is `@angular/core >=19`, so v22 is supported. |
| **Taiga UI** (not Angular Material) | Explicit choice. Buefy has no Angular equivalent, so the UI was rebuilt regardless. |
| **Signals + services** (not NgRx) | The original Vuex store was tiny (user + UI flags); NgRx would be over-engineering. |
| **Stateless JWT** | Standard for a decoupled SPA + API. Changes the security model (no server session/CSRF). |
| **Global `/api` prefix** | The original served the API at root over the `web` guard; namespacing is cleaner for a decoupled client. |
| **`users.file_id` added** | The 2014 users migration omitted it, but the `User` model (`belongsTo File`) and `CurrentUserController` require it. Added as a plain nullable column (no DB-level FK, matching Laravel's convention). |
| **Dead code skipped** | `AllUsersController` and `HomeController@getStat` reference a non-existent `TotalBillStat` model and aren't route-wired; not ported. |

---

## 6. Caveats & gotchas

- **Best-effort parity, no runtime diff.** The original app cannot run in the migration
  environment (no PHP, no MySQL, no `vendor/`), so the port was done by reading the source and
  verified by **building** the new code (`nest build`, `ng build`) — not by comparing responses
  against the running original.
- **Date formatting uses server-local time.** Carbon used the app timezone; the reimplemented
  helpers use the host's local time. Set the server timezone or extend `src/common/dates.ts` if
  exact tz behaviour matters.
- **Computed fields are always serialized.** The original appended `avatar` etc. only when a
  controller called `->append()`. The new entities expose them on every serialization (a
  harmless superset).
- **The `joined_date` field** uses a native `<input type="date">` inside a Taiga textfield rather
  than Taiga's `TuiInputDate` control — simplest working port; upgradeable later.
- **Dashboard chrome was scoped, not 1:1 ported.** The ~30 presentational Buefy/Bulma template
  components (cards, tiles, hero bars, recursive aside menu, chart mixins) were replaced by a
  clean equivalent shell. The functional CRUD + auth flows are fully ported.
- **The original `TeamsIndex.vue` was a half-wired sample** (it queried `/clients` with
  placeholder `company/city/progress` columns). The Angular teams list targets the real teams API.

---

## 7. Running the apps (development)

**Prerequisites:** Node.js (22.22+/24.15+/26+ recommended), npm, and a running MySQL instance.

### Backend
```bash
cd backend
cp .env.example .env          # set DB_* credentials and JWT_SECRET
npm install
# create the database named in DB_DATABASE, then:
npm run migration:run         # create the schema
npm run start:dev             # API on http://localhost:3000/api
```

### Frontend
```bash
cd frontend
npm install
npm start                     # SPA on http://localhost:4200
```
The API base URL is configured in `frontend/src/environments/environment.ts`
(`http://localhost:3000/api` by default).

---

## 8. Command reference

| | Backend (`backend/`) | Frontend (`frontend/`) |
|--|----------------------|------------------------|
| Build | `npm run build` | `npm run build` |
| Dev server | `npm run start:dev` | `npm start` |
| Lint | `npm run lint` | `npm run lint` |
| Format | `npm run format` | `npm run format` |
| DB migrate | `npm run migration:run` / `migration:revert` | — |

---

## 9. Follow-ups (not done in this migration)

- Wire up a real datepicker (`TuiInputDate`) and richer Taiga styling to match the old theme.
- Port the profile / password-update UI (`ProfileUpdateForm.vue`, `PasswordUpdateForm.vue`) — the
  backend endpoints already exist.
- Add automated tests (there were none on the frontend; the PHP PHPUnit tests were not ported).
- Add a `.env`-driven `environment.production.ts` and CORS origin for deployment.
- Decide on a users/admin API if `AllUsersController` functionality is still needed.

---

## Rollback

The entire original Laravel + Vue application is still in place (`app/`, `routes/`,
`resources/`, `database/`, `composer.json`, `webpack.mix.js`, …). To roll back, simply ignore or
delete the `backend/` and `frontend/` directories — nothing in the original stack was modified.
Removing the legacy source is a separate, explicitly-approved final step.
