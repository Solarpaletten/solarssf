# Architecture

**Solar Social Finance — System Design Document**

---

## Overview

```
┌─────────────────────────────────────────────────────────────┐
│                        Browser                               │
└─────────────────────────┬───────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│                     Next.js App                              │
│  ┌─────────────────┐  ┌─────────────────┐                   │
│  │   Pages (UI)    │  │   API Routes    │                   │
│  │   app/*.tsx     │  │   app/api/*     │                   │
│  └────────┬────────┘  └────────┬────────┘                   │
│           │                    │                             │
│           └────────┬───────────┘                             │
│                    ▼                                         │
│  ┌─────────────────────────────────────────────────────────┐│
│  │                    lib/                                  ││
│  │  calculator.ts │ constants.ts │ prisma.ts │ auth.ts     ││
│  └─────────────────────────────────────────────────────────┘│
└─────────────────────────┬───────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│                    PostgreSQL                                │
│                   (via Prisma)                               │
└─────────────────────────────────────────────────────────────┘
```

---

## Design Decisions

### 1. Why Next.js App Router

| Decision | Reasoning |
|----------|-----------|
| App Router over Pages Router | Modern standard, better layouts, server components |
| Single `app/` directory | Unified routing, no ambiguity |
| File-based routing | Predictable, zero configuration |

### 2. Why No Dynamic Routes

**Rejected:**
```
app/user/[id]/page.tsx      ❌
app/loan/[slug]/page.tsx    ❌
app/[...catchAll]/page.tsx  ❌
```

**Accepted:**
```
app/calculator/page.tsx     ✅
app/dashboard/page.tsx      ✅
app/membership/page.tsx     ✅
```

**Reasoning:**
- Explicit routes are easier to audit
- No runtime route resolution errors
- Simpler security model
- MVP doesn't require dynamic user pages

### 3. Why API in `app/api/*`

| Alternative | Why Rejected |
|-------------|--------------|
| Separate backend service | Adds deployment complexity |
| tRPC | Overkill for MVP |
| GraphQL | Unnecessary flexibility |
| External API | Network latency, auth complexity |

**Chosen:** REST routes in `app/api/*` because:
- Zero additional infrastructure
- Same deployment target
- Type safety via TypeScript
- Easy to test with curl

### 4. Why Business Logic in `lib/`

```
lib/
├── calculator.ts    # All calculation formulas
├── constants.ts     # Configuration values
├── prisma.ts        # Database singleton
└── auth.ts          # Auth utilities
```

**Principle:** API routes are thin. They validate input, call `lib/`, return output.

```typescript
// app/api/calculator/route.ts
export async function POST(request: Request) {
  const body = await request.json()           // 1. Parse
  const validated = validate(body)            // 2. Validate
  const result = calculate(validated)         // 3. Call lib/
  return NextResponse.json({ data: result })  // 4. Return
}
```

### 5. Why Prisma Singleton

```typescript
// lib/prisma.ts
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const prisma = globalForPrisma.prisma ?? new PrismaClient()

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma
}
```

**Problem solved:** Next.js hot reload creates multiple Prisma instances → connection pool exhaustion.

**Solution:** Attach to `globalThis` in development.

---

## Directory Structure

```
solar-ssf/
│
├── app/                          # Next.js App Router
│   ├── layout.tsx                # Root layout (header, footer)
│   ├── page.tsx                  # Landing page (/)
│   ├── globals.css               # Global styles
│   │
│   ├── calculator/page.tsx       # /calculator
│   ├── comparison/page.tsx       # /comparison
│   ├── membership/page.tsx       # /membership
│   ├── dashboard/page.tsx        # /dashboard
│   ├── login/page.tsx            # /login
│   ├── register/page.tsx         # /register
│   ├── about/page.tsx            # /about
│   │
│   └── api/                      # API Routes
│       ├── health/route.ts       # GET /api/health
│       ├── calculator/route.ts   # GET, POST /api/calculator
│       ├── comparison/route.ts   # GET /api/comparison
│       ├── membership/route.ts   # GET, POST /api/membership
│       ├── auth/route.ts         # GET, POST /api/auth
│       ├── user/route.ts         # GET, PUT /api/user
│       ├── simulation/route.ts   # GET, POST /api/simulation
│       └── tts/route.ts          # GET, POST /api/tts
│
├── components/                   # React components (future)
│   ├── layout/
│   ├── calculator/
│   ├── membership/
│   └── ui/
│
├── lib/                          # Business logic
│   ├── calculator.ts             # Calculation engine
│   ├── constants.ts              # App configuration
│   ├── prisma.ts                 # Database client
│   └── auth.ts                   # Auth utilities
│
├── prisma/
│   └── schema.prisma             # Database schema
│
├── docs/                         # Documentation
│   ├── ARCHITECTURE.md           # This file
│   ├── API_REFERENCE.md          # API docs
│   ├── CALCULATOR_LOGIC.md       # Business rules
│   └── ROADMAP.md                # Development plan
│
└── public/                       # Static assets
```

---

## Data Flow

### Calculator Request

```
User Input                API Route               Library              Response
    │                         │                      │                    │
    │  POST /api/calculator   │                      │                    │
    │  {propertyPrice: 150k}  │                      │                    │
    │─────────────────────────>                      │                    │
    │                         │  calculate(input)    │                    │
    │                         │─────────────────────>│                    │
    │                         │                      │ Monthly payment    │
    │                         │                      │ Model comparison   │
    │                         │                      │ Savings            │
    │                         │<─────────────────────│                    │
    │                         │                      │                    │
    │<─────────────────────────  {data: result}     │                    │
    │                         │                      │                    │
```

### Simulation Save

```
Calculator UI         API Route            Prisma              Database
    │                     │                   │                    │
    │  POST /api/simulation                   │                    │
    │─────────────────────>                   │                    │
    │                     │  prisma.simulation.create()            │
    │                     │──────────────────>│                    │
    │                     │                   │  INSERT INTO...    │
    │                     │                   │───────────────────>│
    │                     │                   │<───────────────────│
    │                     │<──────────────────│                    │
    │<─────────────────────  {saved: true}    │                    │
```

---

## API Response Format

All API endpoints return consistent JSON:

### Success
```json
{
  "status": "ok",
  "data": { ... },
  "timestamp": "2026-01-13T12:00:00.000Z"
}
```

### Error
```json
{
  "status": "error",
  "message": "Description of what went wrong"
}
```

---

## Security Considerations

| Area | Current State | Future |
|------|---------------|--------|
| Authentication | Mock (always succeeds) | JWT + session |
| Authorization | None | Role-based |
| Input Validation | Basic type checking | Zod schemas |
| Rate Limiting | None | Per-IP limits |
| CORS | Default Next.js | Explicit whitelist |
| SQL Injection | Prisma (parameterized) | ✅ Protected |
| XSS | React (escaped by default) | ✅ Protected |

---

## Performance

| Metric | Target | Current |
|--------|--------|---------|
| First Load JS | <100 KB | 84.2 KB ✅ |
| Build Time | <30 sec | ~10 sec ✅ |
| API Response | <100ms | ~20ms ✅ |
| Lighthouse Score | >90 | TBD |

---

## Deployment

### Recommended: Vercel
```bash
vercel --prod
```

### Alternative: Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN pnpm install
RUN pnpm build
EXPOSE 3000
CMD ["pnpm", "start"]
```

### Environment Variables
```
DATABASE_URL=postgresql://...
NEXTAUTH_SECRET=...
NEXTAUTH_URL=https://...
```

---

## Future Architecture

```
v2.0.0+
┌─────────────────────────────────────────────────────────────┐
│                        Browser                               │
└─────────────────────────┬───────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│                     Next.js App                              │
└─────────────────────────┬───────────────────────────────────┘
                          │
          ┌───────────────┼───────────────┐
          ▼               ▼               ▼
   ┌──────────┐    ┌──────────┐    ┌──────────┐
   │ PostgreSQL│    │  OpenAI  │    │   TTS    │
   │  (Prisma) │    │   API    │    │ Service  │
   └──────────┘    └──────────┘    └──────────┘
```

---

*Last updated: January 2026*
