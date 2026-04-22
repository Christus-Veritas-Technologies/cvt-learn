---
name: turborepo-structure
description: Use this skill whenever scaffolding, adding packages, creating apps, or touching monorepo config in the CVT Learn Turborepo. Triggers include: creating new files in apps/ or packages/, editing turbo.json or root package.json, adding shared utilities, setting up environment variables, or asking where a new piece of code should live.
---

# CVT Learn — Turborepo Structure Skill

This skill defines the canonical structure, naming conventions, import rules, and code placement logic for the CVT Learn monorepo. Follow every rule here before writing a single line of code.

---

## Monorepo Layout

```
/
├── apps/
│   ├── web/              ← Next.js 14 frontend (App Router)
│   └── api/              ← Hono backend
├── packages/
│   ├── ui/               ← Shared shadcn/ui component library
│   ├── types/            ← Shared TypeScript types (no logic)
│   ├── config/           ← Shared configs: tailwind, eslint, tsconfig
│   └── utils/            ← Shared pure utility functions (no React, no Hono)
├── turbo.json
├── package.json          ← Root (workspaces, devDependencies only)
└── .github/
    └── skills/           ← All Copilot skills live here
```

---

## Placement Rules

Before creating any file, answer: **"Is this shared or app-specific?"**

| Code type | Where it goes |
|---|---|
| React component used in >1 page | `packages/ui/src/components/` |
| React component used in 1 page only | `apps/web/src/components/[feature]/` |
| TypeScript type/interface | `packages/types/src/` |
| Utility function (pure, no deps) | `packages/utils/src/` |
| API route / endpoint | `apps/api/src/routes/` |
| API middleware | `apps/api/src/middleware/` |
| Next.js page | `apps/web/src/app/[route]/page.tsx` |
| Next.js layout | `apps/web/src/app/[route]/layout.tsx` |
| React hook (web-only) | `apps/web/src/hooks/` |
| React hook (shared) | `packages/ui/src/hooks/` |
| Environment variable access | Always via a typed `env.ts` file, never `process.env` inline |

---

## Package Naming

All internal packages use the `@cvt/` scope:

```json
{
  "name": "@cvt/ui",
  "name": "@cvt/types",
  "name": "@cvt/utils",
  "name": "@cvt/config"
}
```

Import them as:
```ts
import { Button } from '@cvt/ui'
import type { Course } from '@cvt/types'
import { formatPrice } from '@cvt/utils'
```

---

## turbo.json Pipeline

The pipeline defines task dependencies. Always respect this order:

```json
{
  "$schema": "https://turbo.build/schema.json",
  "pipeline": {
    "build": {
      "dependsOn": ["^build"],
      "outputs": [".next/**", "dist/**"]
    },
    "dev": {
      "cache": false,
      "persistent": true
    },
    "lint": {
      "dependsOn": ["^build"]
    },
    "type-check": {
      "dependsOn": ["^build"]
    },
    "test": {
      "dependsOn": ["^build"]
    }
  }
}
```

**Rule:** `api` must always be buildable independently of `web`. `web` may depend on `@cvt/*` packages but never on `api` directly.

---

## Environment Variables

Each app has its own `.env.local`. Never share env files between apps.

```
apps/web/.env.local       ← NEXT_PUBLIC_API_URL, etc.
apps/api/.env.local       ← DATABASE_URL, JWT_SECRET, etc.
```

Always define a typed env file at the root of each app:

```ts
// apps/web/src/lib/env.ts
export const env = {
  apiUrl: process.env.NEXT_PUBLIC_API_URL!,
} as const

// apps/api/src/lib/env.ts
export const env = {
  jwtSecret: process.env.JWT_SECRET!,
  databaseUrl: process.env.DATABASE_URL!,
  port: Number(process.env.PORT ?? 3001),
} as const
```

Never use `process.env.ANYTHING` inline anywhere else in the codebase.

---

## Root package.json Scripts

```json
{
  "scripts": {
    "dev": "turbo dev",
    "build": "turbo build",
    "lint": "turbo lint",
    "type-check": "turbo type-check",
    "dev:web": "turbo dev --filter=web",
    "dev:api": "turbo dev --filter=api"
  }
}
```

---

## Hard Rules

```
❌ Never import from apps/api inside apps/web — communicate via HTTP only
❌ Never put business logic in packages/types — types only, no functions
❌ Never use relative imports across package boundaries — always use @cvt/ scope
❌ Never add React as a dependency to packages/utils
❌ Never commit .env files — always .env.example with dummy values
✅ Every package must have its own tsconfig.json extending @cvt/config/tsconfig
✅ Every new package must be listed in the root package.json workspaces array
✅ All shared components in packages/ui must be exported from packages/ui/src/index.ts
```