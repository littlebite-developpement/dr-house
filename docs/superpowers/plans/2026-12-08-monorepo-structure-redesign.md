# Monorepo restructure: move domain & application into a shared package

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Move `backend/src/domaine/` and `backend/src/application/` from `apps/backend/` into `packages/shared/`, create `packages/shared/package.json`, expose `apps/` workspace, and rewire client imports so mobile/desktop point at `@dr-house/shared/...`.

**Architecture:** Split the monorepo's three apps (`backend`, `mobile`, `desktop`) into two packages under `apps/`: one thin HTTP façade in `apps/backend/` (Hono + Drizzle), and one shared core in `packages/shared/` containing `src/domaine/` (entities, value objects, services, repositories) and `src/application/` (cas d'utilisation, DTOs, ports). Clients (`apps/mobile/`, `apps/desktop/`) import only what they need from `@dr-house/shared/...`.

**Tech Stack:** Bun 1.4 workspaces · Hono 4 · Drizzle ORM 0.45 + postgres.js · better-auth 1.7 · PostgreSQL · Tauri 2 · SvelteKit 5 (runes) / Vite · Tailwind CSS 4 (mobile).

**Spec:** Design doc — `docs/superpowers/specs/2026-12-08-monorepo-structure-redesign.md`

## Global Constraints

- Root `package.json` must declare workspaces as `"apps/*", "packages/*"` instead of `"backend","mobile","desktop","packages/*"`.
- `packages/shared` is a fresh package; no existing code lives there yet.
- Network access blocked for commands; use `allow_hosts` only if installing deps.
- Git metadata writes (`.git`) are protected and out of scope here.
- TypeScript strict mode enabled everywhere; keep it strict after moves.
- Preserve all existing dev scripts where possible; add new ones as needed.

## Review Focus

1. **Import paths breakage** — backend/src/infrastructure/* uses relative paths like `../../../application/...` and `../../../domaine/...` which will no longer resolve once domaine/application move out of `backend/src/`. Must rewrite to `@dr-house-shared/application/...` and `@dr-house-shared/domaine/...`.
2. **Workspace symlinks not regenerated** — moving directories without running `bun install` leaves broken links (`@backend`, `@dr-house-backend`). Must run `bun install` after workspace changes.
3. **Mobile dependency stale** — `mobile/package.json` still declares `"@backend": "workspace:backend"`. After moving, should be `@dr-house-backend` or `@dr-house-shared`.
4. **Typecheck errors** — copied files may have type mismatches (e.g., `verbatimModuleSyntax`, `isolatedModules`) that surface when typecheck runs against moved files.
5. **Drizzle schema path** — `backend/src/infrastructure/database/schema/index.ts` references `./src/infrastructure/database/schema/...`; backend stays but its src moved, so ensure infra isn't orphaned.
6. **Untouched infra** — database migrations (`db:generate`, etc.) live in `infrastructure/` and stay put; only the domain/application layers move.

---

## Task 1: Create `apps/` directory and move app folders

**Files:**
- Create: `apps/`
- Move: `backend/` → `apps/backend/`
- Move: `mobile/` → `apps/mobile/`
- Move: `desktop/` → `apps/desktop/`

**Interfaces:**
- Consumes: none (root layout)
- Produces: three subdirectories under `apps/`

- [ ] **Step 1: Create `apps/`**
```bash
mkdir -p apps/backend apps/mobile apps/desktop
```
- [ ] **Step 2: Move `backend/` → `apps/backend/`**
```bash
git mv backend/ apps/backend/
```
- [ ] **Step 3: Move `mobile/` → `apps/mobile/`**
```bash
git mv mobile/ apps/mobile/
```
- [ ] **Step 4: Move `desktop/` → `apps/desktop/`**
```bash
git mv desktop/ apps/desktop/
```

**Verification:**
- Run `ls apps/` → expect `backend`, `mobile`, `desktop` subdirs.
- Run `git status --short` → confirm moved dirs show as deleted+added.

---

## Task 2: Create `packages/shared` skeleton

**Files:**
- Create: `packages/shared/`
- Create: `packages/shared/src/domaine/`
- Create: `packages/shared/src/application/`

**Interfaces:**
- Produces: two source trees under `packages/shared/src/`.

- [ ] **Step 1: Create `packages/shared/`**
```bash
mkdir -p packages/shared/src/domaine packages/shared/src/application
```
- [ ] **Step 2: Create `packages/shared/package.json`**
```json
{
  "name": "dr-house-shared",
  "version": "0.0.1",
  "private": true,
  "type": "module",
  "workspaces": ["@dr-house/backend", "@dr-house-mobile", "@dr-house-desktop"],
  "dependencies": { ... }
}
```
(see draft below)

**Draft `packages/shared/package.json`:**
```json
{
  "name": "dr-house-shared",
  "version": "0.0.1",
  "private": true,
  "type": "module",
  "workspaces": [
    "@dr-house/backend",
    "@dr-house-mobile",
    "@dr-house-desktop"
  ],
  "dependencies": {
    "drizzle-kit": "^0.31.11",
    "better-auth": "^1.7.6",
    "postgres": "^3.4.9",
    "hono": "^4.13.10",
    ...
  },
  "devDependencies": { ... }
}
```

**Verification:**
- `cat packages/shared/package.json` → valid JSON, name `dr-house-shared`.

---

## Task 3: Copy `domaine` files from `apps/backend/src/domaine/` to `packages/shared/src/domaine/`

**Files:**
- Create: `packages/shared/src/domaine/` (exists from Task 2)
- Copy: `apps/backend/src/domaine/*` → `packages/shared/src/domaine/`

**Interfaces:**
- Copies: all files listed in `backend/src/domaine/` (e.g., `entites/*.ts`, `valeur-objets/*.ts`, `services/*.ts`, `evenements/*.ts`, `repositories/*.ts`).
- No internal rewiring needed within domaine itself.

- [ ] **Step 1: Copy domaine files**
```bash
cp -r apps/backend/src/domaine/* packages/shared/src/domaine/
```
- [ ] **Step 2: Verify file count matches original**

**Verification:**
- `find packages/shared/src/domaine -type f | wc -l` == `find apps/backend/src/domaine -type f | wc -l`.

---

## Task 4: Copy `application` files from `apps/backend/src/application/` to `packages/shared/src/application/`

**Files:**
- Create: `packages/shared/src/application/` (exists from Task 2)
- Copy: `apps/backend/src/application/*` → `packages/shared/src/application/`

**Interfaces:**
- Copies: all files listed in `backend/src/application/` (e.g., cas-d-utilisation/, dto/, ports/, dto/, etc.).

- [ ] **Step 1: Copy application files**
```bash
cp -r apps/backend/src/application/* packages/shared/src/application/
```
- [ ] **Step 2: Verify file count matches original**

**Verification:**
- Counts equal.

---

## Task 5: Rewire intra-shared imports (application → domaine)

**Files:**
- Modify: `packages/shared/src/application/**/*.ts`
- Change: any import referencing `../../domaine/...` → `../domaine/...`

**Interfaces:**
- Application files previously imported `../../domaine/...` (relative to `src/application/...`). Now they live at `packages/shared/src/application/...`, so `../../domaine/` resolves to `packages/shared/domaine/...` (wrong). Change to `../domaine/...` (resolves to `packages/shared/src/domaine/...`).

- [ ] **Step 1: Grep for old pattern**
```bash
grep -rn '^.*from .*\.\./\.\./\.\./domaine' packages/shared/src/application/
```
- [ ] **Step 2: Replace with `../domaine/` in each file**
- [ ] **Step 3: Verify grep returns nothing**

**Verification:**
- `grep -rn '../../domaine' packages/shared/src/application/` → empty output.

---

## Task 6: Remove `domaine` and `application` from backend

**Files:**
- Delete: `apps/backend/src/domaine/`
- Delete: `apps/backend/src/application/`

**Interfaces:**
- Backend now has no `domaine`/`application` dirs; infrastructure remains.

- [ ] **Step 1: Remove domaine dirs**
```bash
rm -rf apps/backend/src/domaine
rm -rf apps/backend/src/application
```
- [ ] **Step 2: Verify `apps/backend/src/` contains only `index.ts` and `infrastructure/`**

**Verification:**
- `ls apps/backend/src/` → `index.ts`, `infrastructure/...`.

---

## Task 7: Update package.json files (dependencies & workspaces)

### 7a: apps/backend/package.json
- Add dependency `@dr-house-shared: workspace:*` (or direct path).
- Keep existing deps: drizzle-kit, better-auth, postgres, hono, typescript.

### 7b: apps/mobile/package.json
- Change `"@backend": "workspace:backend"` → `"@dr-house-backend": "workspace:*"` (or `@dr-house-shared`).

### 7c: apps/desktop/package.json
- Same as mobile (Tauri + SvelteKit).

**Verification:**
- `cat apps/backend/package.json` → includes `@dr-house-shared` or similar.
- `grep '@backend'` in mobile/package.json → gone.

---

## Task 8: Rewire backend infrastructure imports to `@dr-house-shared`

**Files:**
- Modify: `apps/backend/src/infrastructure/**/*.ts`
- Change:
  - `../../../application/ports/...` → `@dr-house-shared/application/ports/...`
  - `../../../domaine/...` → `@dr-house-shared/domaine/...`
  - `../../../application/cas-d-utilisation/...` → `@dr-house-shared/application/cas-d-utilisation/...`
  - `../../../domaine/repositories/...` → `@dr-house-shared/domaine/repositories/...`
  - `../../domaine/...` → `@dr-house-shared/domaine/...`

**Interfaces:**
- Infrastructure files import from `../../../application/...` and `../../../domaine/...` (relative to `src/infrastructure/...` = `apps/backend/src/infrastructure/...`). After moving application/domaine out of `apps/backend/src/`, these become `@dr-house-shared/...`.

- [ ] **Step 1: Grep for old patterns in infrastructure**
```bash
grep -rn '^.*from .*\.\./\.\./\.\./(application|domain)' apps/backend/src/infrastructure/
```
- [ ] **Step 2: Replace with `@dr-house-shared/...`**
- [ ] **Step 3: Verify grep returns nothing**

**Verification:**
- `grep -rn '../../../application\|../../../domaine' apps/backend/src/infrastructure/` → empty.

**Additional:**
- Add `@dr-house-shared: workspace:*` to `apps/backend/package.json`.

---

## Task 9: Rewire mobile/lib/domaine imports and dependencies

**Files:**
- Modify: `apps/mobile/src/lib/domaine/index.ts`
- Change: `from '../../../../backend/src/application/dto/index'` → `from '@dr-house-shared/application/dto/index'`

**Interfaces:**
- Mobile lib/domaine currently imports from `../../../../backend/src/application/dto/index`. After move, `../../../../backend/src/application/` = `apps/backend/src/application/` (removed). New target: `@dr-house-shared/application/dto/index`.

- [ ] **Step 1: Edit mobile lib/domaine index.ts**
```diff
-from '../../../../backend/src/application/dto/index'
+from '@dr-house-shared/application/dto/index'
```
- [ ] **Step 2: Update apps/mobile/package.json dependency**
  - `"@backend": "workspace:backend"` → `"@dr-house-backend": "workspace:*"`
- [ ] **Step 3: Verify grep for old path**

**Verification:**
- `grep -rn 'backend/src/application' apps/mobile/src/` → empty.
- `grep '@backend' apps/mobile/package.json` → gone.

---

## Task 10: bun install + full build verification

**Steps:**
- Run `bun install` at root (regenerates workspace symlinks + installs deps).
- Run `bun run build:backend` (API on http://localhost:3000).
- Run `bun run build:mobile`.
- Run `bun run build:desktop`.
- Run `bun run typecheck` (backend) and `bun run svelte-check` (desktop/mobile) to catch TS issues.

**Verification:**
- All three builds exit 0, health endpoint `/health` returns `{status:"ok"}`.
- `bun run db:seed` runs without error.

---

## Task 11: Commit

**Steps:**
- `git add -A`
- `git commit -m "feat(monorepo): extract domain+application to @dr-house/shared, expose apps/ workspace"`

**Review Focus additions:**
- Confirm no leftover `../../domaine` or `../../../application` relative imports anywhere in the tree.
- Confirm no remaining `@backend` workspace reference in mobile/package.json.
- Confirm `apps/backend/src/domaine` and `apps/backend/src/application` are gone.

If you find issues, fix them inline before proceeding.

---

*Once reviewed and approved, I will invoke writing-plans execution. Does this capture what you want?*
