# Monorepo restructure: move domain & application into a shared package

**Date:** 2026-12-08  
**Author:** Zed agent (brainstorming skill applied)

---

## Intent and why

Dr House is a medical tracking platform split into three apps sharing one backend API:

| Workspace | Package | Role |
|---|---|---|
| `backend/` | `dr-house-backend` | API métier (Hono, Drizzle ORM, Postgres) |
| `mobile/`   | `dr-house-mobile` | Tauri + SvelteKit SPA (mobile) |
| `desktop/`  | `dr-house-desktop` | Tauri + SvelteKit SPA (desktop) |
| `packages/` | (reserves) | Types partagés |

The user wants:
1. Put `backend/` into `apps/` (new workspace) — i.e. expose it as `@dr-house/backend` / `apps/backend`.
2. Put `backend/src/domaine/` and `backend/src/application/` into `packages/shared/` (i.e. `@dr-house/shared/domaine`, `@dr-house/shared/application`).

This gives a single source of truth for business entities, value objects, services, repositories, cas d'utilisation, DTOs, ports, etc., while keeping each client lightweight.

## Goals

- **Move** `backend/src/domaine/**` → `packages/shared/src/domaine/`
- **Move** `backend/src/application/**` → `packages/shared/src/application/`
- **Create** `packages/shared/package.json` (type module, exports from domain & application)
- **Add** `apps/` workspace and update root `package.json` workspaces
- **Rewire** cross‑client imports (`mobile/src/lib/domaine/index.ts`, `desktop/src/lib/domaine`) to point at `@dr-house/shared/…`
- **Preserve** existing Hono routes in `backend/src/index.ts`; backend stays as thin HTTP façade
- **Keep** database migrations, Drizzle schema, and backend infra untouched
- Maintain TypeScript strictness and existing dev scripts

## Constraints

- Rust/Tauri native build unaffected.
- PostgreSQL migration scripts live in `backend/src/infrastructure/database/` — no change.
- `packages/shared` is a fresh package; no existing code lives there yet.
- Network access blocked for commands; use `allow_hosts` only if installing deps.
- Git metadata writes (e.g. `.git`) are protected and must be handled separately.

## Approach considered

### Option A — Full extraction (chosen)
Physically copy the two trees into `packages/shared/src/...`, create the shared package, rewrite the few client import paths. Biggest churn but gives clean separation and lets shared evolve independently.

### Option B — Shared re‑exports (lighter)
Leave `backend/src/...` intact; make `packages/shared` a re‑export shim that points at selected backend modules. Smaller diff, but couples shared internals to backend APIs and makes future breaking changes riskier.

### Option C — Hybrid (middle ground)
Move only `entites/value-objets/` and core service interfaces to shared; keep heavy domain logic (evenements, repositories) behind the backend. Not fully aligned with the request ("met les fichiers @domaine et @application dans @shared").

**Decision:** Option A, matching the user's explicit instruction and best practice for maintainability.

## How it gets made (parts of the how)

1. **Create** `packages/shared/` and `packages/shared/src/{domaine,application}`.
2. **Copy** `backend/src/domaine/*` → `packages/shared/src/domaine/` (preserving filenames).
3. **Copy** `backend/src/application/*` → `packages/shared/src/application/` (preserving filenames).
4. **Delete** old `backend/src/domaine` and `backend/src/application` (or keep as symlinks for compatibility during transition).
5. **Update** root `package.json`:
   - workspaces: replace `"backend","mobile","desktop","packages/*"` with `"apps","backend","mobile","desktop","packages/*"`
   - add `"dev:apps": "bun run dev:apps"` (if desired) — currently only dev scripts target backend/mobile/desktop.
6. **Create** `packages/shared/package.json`:
   ```json
   {
     "name": "dr-house-shared",
     "version": "0.0.1",
     "private": true,
     "type": "module",
     "workspaces": ["@dr-house/backend", "@dr-house-mobile", "@dr-house-desktop"], // or direct paths
     ...
   }
   ```
   Dependencies: drizzle-kit, better-auth, postgres, hono, typescript etc. (mirror backend deps minus infra).
7. **Rewire imports** in `mobile/src/lib/domaine/index.ts` and `desktop/src/lib/domaine` (and any other lib/domaine consumers):
   - Old: `from '../../../../backend/src/application/dto/index'`
   - New: `from '@dr-house/shared/application/dto/index'` (or `from '../../packages/shared/src/application/dto/index'` depending on resolved path).
8. **Update** `mobile/package.json` and `desktop/package.json` dependency declarations (`@backend` → `@dr-house-backend`).
9. **Run** `bun install` (root) to regenerate symlinks / workspace links.
10. **Verify** builds (`bun run build:mobile`, `bun run build:desktop`, `bun run build:backend`), run typecheck, and smoke-test the health endpoint.

## What's left for the builder

- Populate `@dr-house/shared/application/dto/`, `domaine/services/`, `domaine/repositories/`, `cas-d-utilisation/`, etc. with real implementations (currently stubs imported by routes).
- Write integration tests for shared domain/application (routes still live in `backend/src/infrastructure/http/routes/...` — may need to keep those or refactor).
- Migrate data seed scripts (`db:seed`) if they reference old paths.
- Update `README.md` arboretage (add `apps/` row, `packages/shared/` row).
- Commit the changes once design doc is approved.

## Proposed order

1. Create `packages/shared/` skeleton.
2. Move files (Option A).
3. Update package.json workspaces & dependency declarations.
4. Rewire client lib/domaine imports.
5. `bun install` + build sanity checks.
6. Tests & documentation.

---

*Once reviewed and approved, I will invoke `skill:requesting-code-review` (or `superpowers:writing-plans`) to flesh out the detailed plan.*
