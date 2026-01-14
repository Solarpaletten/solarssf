# Solar Social Finance

**Fair mortgage financing for underserved borrowers**

[![Next.js](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)
[![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748)](https://www.prisma.io/)
[![License](https://img.shields.io/badge/License-Proprietary-red)]()

---

## The Problem

Traditional banks reject borrowers with non-standard income. Credit unions accept them but expose them to:

| Risk | Bank | Credit Union | Impact |
|------|------|--------------|--------|
| Collateral Multiplier | 1.0–1.1× | 1.5–2.0× | Hidden debt capacity |
| Penalty Rate | 0.01–0.03%/day | 0.03–0.05%/day | Accelerating debt spiral |
| Penalty Cap | Usually exists | Often none | Unlimited liability |
| Restructuring | At discretion | Rare | No safety net |
| Residual Debt | Possible | Likely | Debt survives property sale |

**Result:** Borrowers lose their homes and still owe money.

---

## The Solution

Solar Social Finance provides alternative mortgage financing with contractually guaranteed protections:

### Three Principles

| Principle | Guarantee |
|-----------|-----------|
| **Limited Collateral** | Maximum 120% of loan. No hidden reserves. |
| **Capped Penalties** | ≤0.01%/day, capped at 5% of loan total. |
| **Right to Exit** | Mandatory restructuring. Sale closes all debt. |

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript 5 |
| Database | PostgreSQL + Prisma ORM |
| Styling | CSS (no framework) |
| API | REST (app/api/*) |

**Architecture:** Unified codebase. No backend/frontend separation. No dynamic routes.

---

## MVP Scope (v1.0.0)

### Frontend
- Landing page with value proposition
- Financing calculator (UI)
- Model comparison table
- Membership plans
- Login / Register forms
- Member dashboard (mock)

### Backend API
- `/api/health` — Service health check
- `/api/calculator` — Financing calculations
- `/api/comparison` — Model comparison matrix
- `/api/membership` — Plan management
- `/api/auth` — Authentication (mock)
- `/api/user` — Profile management (mock)
- `/api/simulation` — Saved calculations
- `/api/tts` — Text-to-Speech ready

---

## Quick Start

```bash
# Clone
git clone https://github.com/Solarpaletten/solarssf.git
cd solarssf

# Install
pnpm install

# Configure
cp .env.example .env
# Edit DATABASE_URL in .env

# Database
npx prisma generate
npx prisma db push

# Development
pnpm dev

# Production build
pnpm build
pnpm start
```

**Open:** http://localhost:3000

---

## API Overview

```bash
# Health check
curl http://localhost:3000/api/health

# Calculate financing
curl -X POST http://localhost:3000/api/calculator \
  -H "Content-Type: application/json" \
  -d '{"propertyPrice":150000,"downPayment":30000,"loanTerm":20,"interestRate":7}'

# Get comparison matrix
curl http://localhost:3000/api/comparison

# Get membership plans
curl http://localhost:3000/api/membership
```

Full API documentation: [docs/API_REFERENCE.md](docs/API_REFERENCE.md)

---

## Project Structure

```
solar-ssf/
├── app/                    # Next.js App Router
│   ├── page.tsx            # Landing
│   ├── calculator/         # Calculator page
│   ├── comparison/         # Comparison page
│   ├── membership/         # Plans page
│   ├── dashboard/          # Member area
│   └── api/                # API routes
├── lib/                    # Business logic
│   ├── calculator.ts       # Calculation engine
│   ├── constants.ts        # Configuration
│   └── prisma.ts           # Database client
├── prisma/
│   └── schema.prisma       # Data models
└── docs/                   # Documentation
```

---

## Roadmap

| Version | Milestone | Status |
|---------|-----------|--------|
| v1.0.0 | MVP: Landing, Calculator, API | ✅ Done |
| v1.1.0 | Calculator wiring, Save simulations | 🔄 Next |
| v1.2.0 | Real auth, Dashboard data | ⬜ Planned |
| v2.0.0 | AI Explain, TTS, Legal review | ⬜ Planned |

Full roadmap: [docs/ROADMAP.md](docs/ROADMAP.md)

---

## Documentation

| Document | Description |
|----------|-------------|
| [ARCHITECTURE.md](docs/ARCHITECTURE.md) | System design and decisions |
| [API_REFERENCE.md](docs/API_REFERENCE.md) | Complete API documentation |
| [CALCULATOR_LOGIC.md](docs/CALCULATOR_LOGIC.md) | Business rules and formulas |
| [ROADMAP.md](docs/ROADMAP.md) | Development phases |

---

## Legal Disclaimer

**Solar Social Finance is not a bank.** This platform does not provide financial advice, investment recommendations, or banking services. All calculations are illustrative. Actual loan terms depend on individual assessment, jurisdiction, and partner institutions.

The information presented is for educational and informational purposes only. Consult qualified legal and financial professionals before making decisions.

---

## License

Proprietary. All rights reserved.

© 2026 Solar Social Finance
