# Micro-Frontend Orchestrator

A production-grade monorepo architecture for Micro-Frontends, built with **Turborepo**, **pnpm**, **Vite**, and **Module Federation**.

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Turborepo (Orchestrator)                  │
├──────────────────────┬──────────────────────────────────────┤
│   apps/host          │   apps/remote-auth                   │
│   (Shell MFE)        │   (Auth MFE)                        │
│   Port: 5000         │   Port: 5001                        │
│                      │                                      │
│   ┌─ FSD ──────────┐ │   ┌─ FSD ──────────┐               │
│   │ app/           │ │   │ app/           │               │
│   │ pages/         │ │   │ features/      │               │
│   │ widgets/       │ │   │   └─ login/    │               │
│   │ features/      │ │   │ shared/        │               │
│   │ entities/      │ │   └────────────────┘               │
│   │ shared/        │ │                                     │
│   └────────────────┘ │   Exposes: LoginForm                │
│                      │                                      │
│   Consumes: remote_auth via Module Federation              │
├──────────────────────┴──────────────────────────────────────┤
│                    packages/                                │
│   ├── config/                                              │
│   │   ├── eslint-preset      @config/eslint-preset         │
│   │   ├── typescript-config  @config/typescript-config     │
│   │   └── tailwind-preset    @config/tailwind-preset       │
│   ├── env-validation         @packages/env-validation      │
│   └── shared-types           @packages/shared-types        │
└─────────────────────────────────────────────────────────────┘
```

## Quick Start

```bash
# Install all dependencies
pnpm install

# Start all apps in parallel
pnpm dev

# Build everything
pnpm build

# Lint
pnpm lint

# Type check
pnpm type-check
```

## Key Features

- **Turborepo** — Incremental builds with topological task ordering
- **pnpm workspaces** — Strict dependency management, no phantom deps
- **Module Federation** — Runtime micro-frontend composition via Vite
- **Feature-Sliced Design** — Scalable folder architecture per app
- **Tailwind CSS v4** — CSS-first design tokens shared across all apps
- **Zod + t3-env** — Build-time environment variable validation
- **TypeScript** — Strict mode, end-to-end type safety across MFE boundaries

## Environment Variables

Copy `.env.example` to `.env` and configure:

| Variable | Required | Description |
|:---|:---|:---|
| `VITE_REMOTE_AUTH_URL` | ✅ | URL where remote-auth MFE is served |
| `VITE_APP_TITLE` | ❌ | Browser tab title (default: MFE Orchestrator) |
| `API_BASE_URL` | ❌ | Backend API base URL |
| `API_SECRET_KEY` | ❌ | Server-to-server auth key |

All variables are validated at build-time with Zod. Missing or invalid variables will cause the build to fail immediately with a descriptive error.

## Adding a New Remote MFE

1. Create a new app in `apps/` following the FSD structure
2. Configure Module Federation in its `vite.config.ts` (expose components)
3. Add federation type contracts in `packages/shared-types/src/federation.ts`
4. Register the remote in the host's `vite.config.ts`
5. Add type declarations in the host's `vite-env.d.ts`
