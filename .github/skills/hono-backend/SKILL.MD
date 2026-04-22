---
name: hono-backend
description: Use this skill whenever writing any code inside apps/api. Triggers include: creating API routes, writing middleware, handling authentication, defining request/response schemas, connecting to a database, or structuring any Hono endpoint. This skill defines the canonical patterns for the CVT Learn backend.
---

# CVT Learn — Hono Backend Skill

This skill defines every pattern used in `apps/api`. Follow these conventions exactly. The API is a **Hono** application. Clean, typed, and minimal.

---

## Stack

```
Hono              Web framework
TypeScript        Strict mode always on
Zod               Request/response validation (schemas shared via @cvt/types)
jose              JWT authentication
@hono/zod-validator  Request validation middleware
```

---

## Folder Structure Inside `apps/api`

```
apps/api/
└── src/
    ├── index.ts              ← Entry point — mounts all routers
    ├── lib/
    │   ├── env.ts            ← Typed environment variables
    │   └── db.ts             ← Database client (single instance)
    ├── middleware/
    │   ├── auth.ts           ← JWT auth middleware
    │   ├── errorHandler.ts   ← Global error handler
    │   └── logger.ts         ← Request logger
    ├── routes/               ← One file per resource
    │   ├── courses.ts
    │   ├── audit.ts
    │   └── enrollments.ts
    └── types/                ← API-internal types (not shared)
```

---

## 1. Entry Point

```ts
// apps/api/src/index.ts
import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { logger } from 'hono/logger'
import { errorHandler } from './middleware/errorHandler'
import { coursesRouter } from './routes/courses'
import { auditRouter } from './routes/audit'
import { env } from './lib/env'

const app = new Hono()

// Global middleware — order matters
app.use('*', logger())
app.use('*', cors({
  origin: env.allowedOrigins,
  allowMethods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  allowHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
}))

// Health check
app.get('/health', (c) => c.json({ status: 'ok', timestamp: new Date().toISOString() }))

// Routes
app.route('/courses',     coursesRouter)
app.route('/audit',       auditRouter)

// Global error handler — always last
app.onError(errorHandler)
app.notFound((c) => c.json({ error: 'Not found' }, 404))

export default {
  port: env.port,
  fetch: app.fetch,
}
```

---

## 2. Route Files — One Per Resource

Each route file creates its own `Hono` router and exports it. No business logic inside route handlers — delegate to a handler function.

```ts
// apps/api/src/routes/courses.ts
import { Hono } from 'hono'
import { zValidator } from '@hono/zod-validator'
import { z } from 'zod'
import { authMiddleware } from '../middleware/auth'

export const coursesRouter = new Hono()

// GET /courses
coursesRouter.get('/', async (c) => {
  try {
    const courses = await getCourses()
    return c.json({ data: courses })
  } catch (error) {
    throw error   // let global error handler catch it
  }
})

// GET /courses/:slug
coursesRouter.get('/:slug',
  zValidator('param', z.object({ slug: z.string().min(1) })),
  async (c) => {
    const { slug } = c.req.valid('param')
    const course = await getCourseBySlug(slug)
    if (!course) return c.json({ error: 'Course not found' }, 404)
    return c.json({ data: course })
  }
)

// POST /courses — protected
coursesRouter.post('/',
  authMiddleware,
  zValidator('json', createCourseSchema),
  async (c) => {
    const body = c.req.valid('json')
    const course = await createCourse(body)
    return c.json({ data: course }, 201)
  }
)
```

---

## 3. Request Validation — Always With zValidator

**Never trust unvalidated request data.** All route params, query strings, and JSON bodies must be validated with `zValidator` before use.

```ts
import { zValidator } from '@hono/zod-validator'
import { z } from 'zod'

// Validate JSON body
zValidator('json', z.object({
  email: z.string().email(),
  courseSlug: z.string().min(1),
}))

// Validate URL params
zValidator('param', z.object({
  slug: z.string().min(1),
}))

// Validate query string
zValidator('query', z.object({
  page:  z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().max(50).default(20),
}))
```

Always use `c.req.valid('json')` / `c.req.valid('param')` etc. — never `c.req.json()` directly in validated routes.

---

## 4. Response Shape

All responses follow the same envelope shape. Never return raw data.

```ts
// Success — single item
c.json({ data: item })

// Success — list
c.json({ data: items, meta: { total, page, limit } })

// Created
c.json({ data: item }, 201)

// Error
c.json({ error: 'Human-readable error message' }, statusCode)

// Validation error (handled automatically by zValidator)
// Shape: { success: false, error: ZodError }
```

---

## 5. Auth Middleware

```ts
// apps/api/src/middleware/auth.ts
import { createMiddleware } from 'hono/factory'
import { jwtVerify } from 'jose'
import { env } from '../lib/env'

export const authMiddleware = createMiddleware(async (c, next) => {
  const authHeader = c.req.header('Authorization')
  if (!authHeader?.startsWith('Bearer ')) {
    return c.json({ error: 'Unauthorized' }, 401)
  }

  const token = authHeader.slice(7)
  try {
    const secret = new TextEncoder().encode(env.jwtSecret)
    const { payload } = await jwtVerify(token, secret)
    c.set('userId', payload.sub as string)
    await next()
  } catch {
    return c.json({ error: 'Invalid or expired token' }, 401)
  }
})
```

Use `c.set('userId', ...)` to pass auth context to route handlers. Access with `c.get('userId')`.

---

## 6. Global Error Handler

```ts
// apps/api/src/middleware/errorHandler.ts
import type { ErrorHandler } from 'hono'

export const errorHandler: ErrorHandler = (error, c) => {
  console.error(`[ERROR] ${c.req.method} ${c.req.url}`, error)

  // Known HTTP error
  if (error instanceof HTTPException) {
    return c.json({ error: error.message }, error.status)
  }

  // Unknown error — don't leak internals
  return c.json({ error: 'Internal server error' }, 500)
}
```

**Rule:** Never catch errors in route handlers unless you're adding specific recovery logic. Let them propagate to the global handler.

---

## 7. Typed Hono App (Variables)

Use Hono's generic to type context variables set by middleware:

```ts
// apps/api/src/types/context.ts
export type AppVariables = {
  userId: string
}

// In routes that need auth context
import type { AppVariables } from '../types/context'
const app = new Hono<{ Variables: AppVariables }>()

// Now c.get('userId') is typed as string
```

---

## 8. Sharing Schemas With Frontend

Validation schemas used in both API (for validation) and frontend (for forms) live in `packages/types`:

```ts
// packages/types/src/audit.ts
import { z } from 'zod'

export const auditSubmissionSchema = z.object({
  selectedPath: z.enum(['automation', 'seo', 'ads', 'content']),
  answers: z.array(z.object({
    questionIndex: z.number().int().min(0).max(3),
    answerIndex:   z.number().int().min(0).max(3),
  })).length(4),
  email: z.string().email().optional(),
})

export type AuditSubmission = z.infer<typeof auditSubmissionSchema>
```

Import in API:
```ts
import { auditSubmissionSchema, type AuditSubmission } from '@cvt/types'
```

Import in frontend form:
```ts
import { auditSubmissionSchema } from '@cvt/types'
// use as zodResolver(auditSubmissionSchema) in React Hook Form
```

---

## Hard Rules

```
❌ Never use c.req.json() in routes with zValidator — use c.req.valid('json')
❌ Never return raw error messages or stack traces to the client
❌ Never put business logic inside route handler functions — extract to separate functions
❌ Never import from apps/web — the API is fully independent
❌ Never use any — all types must be explicit, use Hono generics

✅ Every route must have request validation via zValidator
✅ All responses follow the { data } / { error } envelope
✅ Auth-protected routes always use authMiddleware
✅ Schemas shared between API and frontend live in @cvt/types
✅ Global error handler catches all unhandled errors
✅ One router file per resource — never mix resources in one file
```