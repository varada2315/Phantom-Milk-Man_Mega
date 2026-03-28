# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **Auth**: JWT (jsonwebtoken)

## Artifacts

### `artifacts/phantom-milkman` — Phantom: The Milk Man
- React + Vite frontend, white/light elegant design
- Landing page at `/` with hero, feature sections, and CTA buttons
- Login at `/login`, Sign Up at `/signup`, Dashboard at `/dashboard`
- Full user registration with bcrypt password hashing
- Dashboard: Impedance as PRIMARY metric, freshness indicator bar
- Status badges: Fresh (green), Borderline (orange), Spoiled (red)
- Live auto-refresh every 3 seconds, Framer Motion animations
- Preview path: `/`
- Default admin: username `admin`, password `1234`

### `artifacts/api-server` — API Server
- Express 5, handles all `/api/*` routes
- `POST /api/register` — user signup with bcrypt hashing
- `POST /api/login` — login against users DB with bcrypt compare
- `GET /api/readings` — all readings, latest first (requires Bearer token)
- `POST /api/data` — ingest reading from Raspberry Pi (no auth needed)
- Seeds default admin user (admin/1234) on first startup if no users exist

## Structure

```text
artifacts-monorepo/
├── artifacts/              # Deployable applications
│   ├── api-server/         # Express API server
│   └── phantom-milkman/    # Phantom - The Milk Man React app
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/                # Utility scripts
├── pnpm-workspace.yaml
├── tsconfig.base.json
├── tsconfig.json
└── package.json
```

## Database Schema

### `readings` table
- `id` (serial PK)
- `name` (text)
- `impedance` (real)
- `temperature` (real)
- `ph` (real) — mapped to `pH` in app
- `microbial` (real)
- `status` (text) — Fresh | Marginal | Spoiled
- `confidence` (real)
- `timestamp` (timestamp)

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`. The root `tsconfig.json` lists all packages as project references.

- **Always typecheck from the root** — run `pnpm run typecheck`
- **`emitDeclarationOnly`** — we only emit `.d.ts` files during typecheck
- **Project references** — when package A depends on package B, A's `tsconfig.json` must list B in its `references` array

## Root Scripts

- `pnpm run build` — runs `typecheck` first, then recursively runs `build` in all packages that define it
- `pnpm run typecheck` — runs `tsc --build --emitDeclarationOnly` using project references
