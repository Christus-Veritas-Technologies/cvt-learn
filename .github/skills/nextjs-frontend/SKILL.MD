---
name: nextjs-frontend
description: Use this skill whenever writing any code inside apps/web. Triggers include: creating React components, writing custom hooks, making API calls, setting up data fetching, building forms, handling loading/error states, or structuring any Next.js page or layout. This skill defines the canonical patterns for the CVT Learn frontend.
---

# CVT Learn — Next.js Frontend Skill

This skill defines every pattern used in `apps/web`. Follow these conventions exactly. Do not invent new patterns — if something isn't covered here, ask before proceeding.

---

## Stack

```
Next.js 14+         App Router (no Pages Router)
TypeScript          Strict mode always on
Tailwind CSS        Utility-first, no CSS modules
shadcn/ui           Base component library
TanStack Query      All server state (data fetching, caching, mutations)
Axios               HTTP client (always wrapped — never used raw)
React Hook Form     All forms
Zod                 Schema validation (shared with API via @cvt/types)
Lucide React        Icons only — no other icon library
```

---

## Folder Structure Inside `apps/web`

```
apps/web/
└── src/
    ├── app/                      ← Next.js App Router pages
    │   ├── layout.tsx            ← Root layout (providers go here)
    │   ├── page.tsx              ← Home page
    │   ├── courses/
    │   │   ├── page.tsx
    │   │   └── [slug]/
    │   │       └── page.tsx
    │   ├── audit/
    │   │   └── page.tsx
    │   ├── pricing/
    │   │   └── page.tsx
    │   └── api/                  ← Next.js route handlers (thin proxies only)
    │
    ├── components/               ← App-specific components
    │   ├── layout/               ← NavBar, Footer, PageHero, AuditCTA
    │   ├── home/                 ← HeroDiagram, StatsBar, TwoFuturesTable
    │   ├── courses/              ← SystemCard, CourseGrid, SessionTimeline
    │   ├── audit/                ← AuditFlow, AuditStep, AuditResults
    │   └── pricing/              ← PricingTable
    │
    ├── hooks/                    ← Custom React hooks
    ├── lib/
    │   ├── api.ts                ← Axios instance (single source of truth)
    │   ├── env.ts                ← Typed environment variables
    │   └── queryClient.ts        ← TanStack Query client config
    ├── services/                 ← One file per API resource
    └── types/                    ← Local frontend-only types (not shared)
```

---

## 1. Axios — Always Wrapped

**Never use Axios directly in a component or hook. Always go through `lib/api.ts`.**

```ts
// apps/web/src/lib/api.ts
import axios from 'axios'
import { env } from './env'

export const api = axios.create({
  baseURL: env.apiUrl,
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true,
})

// Request interceptor — attach auth token if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Response interceptor — handle 401 globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // redirect to login or clear session
    }
    return Promise.reject(error)
  }
)
```

---

## 2. Services — One File Per Resource

Group all API calls for a resource into a service file. No API calls in components or hooks directly.

```ts
// apps/web/src/services/courses.service.ts
import { api } from '@/lib/api'
import type { Course } from '@cvt/types'

export const coursesService = {
  getAll: () =>
    api.get<Course[]>('/courses').then((r) => r.data),

  getBySlug: (slug: string) =>
    api.get<Course>(`/courses/${slug}`).then((r) => r.data),
}
```

```ts
// apps/web/src/services/audit.service.ts
import { api } from '@/lib/api'
import type { AuditSubmission, AuditResult } from '@cvt/types'

export const auditService = {
  submit: (payload: AuditSubmission) =>
    api.post<AuditResult>('/audit', payload).then((r) => r.data),
}
```

---

## 3. TanStack Query — Query Keys + Hooks Pattern

**All data fetching lives in custom hooks inside `apps/web/src/hooks/`.** Components never call services directly.

### Query Key Factory
```ts
// apps/web/src/hooks/useCourses.ts
export const courseKeys = {
  all:    () => ['courses'] as const,
  bySlug: (slug: string) => ['courses', slug] as const,
}
```

### Query Hook
```ts
import { useQuery } from '@tanstack/react-query'
import { coursesService } from '@/services/courses.service'
import { courseKeys } from './useCourses'

export function useCourses() {
  return useQuery({
    queryKey: courseKeys.all(),
    queryFn:  coursesService.getAll,
    staleTime: 1000 * 60 * 5,   // 5 minutes
  })
}

export function useCourse(slug: string) {
  return useQuery({
    queryKey: courseKeys.bySlug(slug),
    queryFn:  () => coursesService.getBySlug(slug),
    enabled:  !!slug,
    staleTime: 1000 * 60 * 5,
  })
}
```

### Mutation Hook
```ts
// apps/web/src/hooks/useAuditSubmit.ts
import { useMutation } from '@tanstack/react-query'
import { auditService } from '@/services/audit.service'
import type { AuditSubmission } from '@cvt/types'

export function useAuditSubmit() {
  return useMutation({
    mutationFn: (payload: AuditSubmission) => auditService.submit(payload),
    onSuccess: (data) => {
      // handle success — navigate to results, etc.
    },
    onError: (error) => {
      // handle error
    },
  })
}
```

### TanStack Query Client Setup
```ts
// apps/web/src/lib/queryClient.ts
import { QueryClient } from '@tanstack/react-query'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime:  1000 * 60 * 5,
      retry:      1,
      refetchOnWindowFocus: false,
    },
  },
})
```

```tsx
// apps/web/src/app/layout.tsx
'use client'
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClient } from '@/lib/queryClient'

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <QueryClientProvider client={queryClient}>
          {children}
        </QueryClientProvider>
      </body>
    </html>
  )
}
```

---

## 4. Component Rules

### File naming
```
PascalCase for components:    SystemCard.tsx
camelCase for hooks:          useCourses.ts
camelCase for services:       courses.service.ts
camelCase for utilities:      formatPrice.ts
```

### Component structure — always in this order
```tsx
// 1. Imports — external, then internal, then types
import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Button } from '@cvt/ui'
import { useCourses } from '@/hooks/useCourses'
import type { Course } from '@cvt/types'

// 2. Types local to this component
type SystemCardProps = {
  course: Course
  featured?: boolean
}

// 3. Component (named export — never default export for components)
export function SystemCard({ course, featured = false }: SystemCardProps) {
  // 3a. Hooks first
  const [expanded, setExpanded] = useState(false)

  // 3b. Derived values
  const pricePerSession = course.price / course.sessions

  // 3c. Handlers
  const handleExpand = () => setExpanded((prev) => !prev)

  // 3d. Early returns (loading, error, empty)
  // (only if this component owns the data fetch — prefer lifting this to the parent)

  // 3e. Render
  return (
    <div className={...}>
      ...
    </div>
  )
}
```

### Loading and error states
```tsx
// In page components — always handle all 3 states
export default function CoursesPage() {
  const { data: courses, isLoading, isError } = useCourses()

  if (isLoading) return <CourseGridSkeleton />     // always a skeleton, never a spinner alone
  if (isError)   return <ErrorState message="Couldn't load courses. Try again." />

  return <CourseGrid courses={courses} />
}
```

---

## 5. Forms — React Hook Form + Zod

```tsx
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

const emailSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
})

type EmailForm = z.infer<typeof emailSchema>

export function AuditEmailCapture() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<EmailForm>({
    resolver: zodResolver(emailSchema),
  })

  const onSubmit = async (data: EmailForm) => {
    // call mutation here
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3">
      <input {...register('email')} placeholder="your@email.com" />
      {errors.email && <p className="text-danger text-sm">{errors.email.message}</p>}
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Sending...' : 'Send My Report'}
      </Button>
    </form>
  )
}
```

---

## 6. Page Components

Pages are always **Server Components by default**. Add `'use client'` only when the component uses hooks, event handlers, or browser APIs.

```tsx
// apps/web/src/app/courses/page.tsx
// No 'use client' — this is a Server Component
import { CourseGridClient } from '@/components/courses/CourseGridClient'

export const metadata = {
  title: 'Courses — CVT Learn',
  description: 'Four courses. One complete business system.',
}

export default function CoursesPage() {
  return (
    <main>
      <PageHero
        headline="Four courses. One complete business system."
        subheadline="Each course is a 4-week live cohort..."
      />
      <CourseGridClient />   {/* Client component handles data fetching */}
    </main>
  )
}
```

---

## 7. Absolute Imports

Always use `@/` for imports within `apps/web/src`:

```ts
// tsconfig.json paths
{
  "paths": {
    "@/*": ["./src/*"]
  }
}
```

```ts
// Correct
import { useCourses } from '@/hooks/useCourses'
import { api } from '@/lib/api'

// Wrong
import { useCourses } from '../../hooks/useCourses'
```

---

## Hard Rules

```
❌ Never call Axios directly in a component
❌ Never call a service directly in a component — always go through a hook
❌ Never use default exports for components
❌ Never use any — all types must be explicit
❌ Never put useQuery/useMutation in a page component — extract to a hook
❌ Never use React.FC — always type props explicitly
❌ Never use index.tsx as a component file — name it after the component

✅ All data fetching through TanStack Query
✅ All API calls through the Axios instance in lib/api.ts
✅ All forms through React Hook Form + Zod
✅ All icons from Lucide React only
✅ Loading states always use skeleton components, not spinners alone
✅ Every component file exports exactly one component (named export)
✅ Server Components by default — 'use client' only when required
```