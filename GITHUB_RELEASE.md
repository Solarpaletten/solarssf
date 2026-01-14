# v1.0.0 — MVP: Fair Real Estate Financing Platform

**Solar Social Finance — First Public Release**

---

## 🎯 What Is This?

Solar Social Finance is an alternative mortgage financing platform designed to protect borrowers who are rejected by traditional banks but face predatory terms from credit unions.

This MVP demonstrates the core value proposition: **transparent terms, limited liability, and guaranteed protections**.

---

## ✅ What's Included

### Frontend (8 Pages)
| Page | Description |
|------|-------------|
| Landing | Value proposition, 3 principles, comparison preview |
| Calculator | Financing calculator UI |
| Comparison | Full model comparison table |
| Membership | Plan selection (Basic/Annual/Premium) |
| Login | User authentication form |
| Register | New account creation |
| Dashboard | Member area (mock data) |
| About | Company information |

### Backend API (8 Endpoints)
| Endpoint | Purpose |
|----------|---------|
| `/api/health` | Service health check |
| `/api/calculator` | Calculate financing terms (full logic) |
| `/api/comparison` | Get comparison matrix |
| `/api/membership` | Plan management |
| `/api/auth` | Authentication (mock) |
| `/api/user` | Profile management (mock) |
| `/api/simulation` | Save calculations |
| `/api/tts` | Text-to-Speech (ready for integration) |

### Documentation
- README.md — Project overview and quick start
- ARCHITECTURE.md — System design and decisions
- API_REFERENCE.md — Complete API documentation
- CALCULATOR_LOGIC.md — Business rules and formulas
- ROADMAP.md — Development plan

---

## 🛠 Tech Stack

| Component | Technology |
|-----------|------------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript 5 |
| Database | PostgreSQL + Prisma ORM |
| Build Size | 84.2 KB (First Load JS) |

---

## 🚀 Quick Start

```bash
git clone https://github.com/Solarpaletten/solarssf.git
cd solarssf
pnpm install
cp .env.example .env
npx prisma generate
npx prisma db push
pnpm dev
```

Open: http://localhost:3000

---

## 📊 What Works

| Feature | Status |
|---------|--------|
| Landing page | ✅ Live |
| Calculator UI | ✅ Renders |
| Calculator API | ✅ Full logic |
| Comparison table | ✅ Complete |
| Membership plans | ✅ Displayed |
| Auth forms | ✅ UI ready |
| Dashboard | ✅ Mock data |
| Build | ✅ Passing |

---

## 🔜 What's Next (v1.1.0)

- Wire calculator form to API
- Display calculation results
- Save simulations to database
- Router constants and navigation

See [ROADMAP.md](docs/ROADMAP.md) for full plan.

---

## ⚠️ Disclaimer

**Solar Social Finance is not a bank.**

This platform does not provide financial advice, investment recommendations, or banking services. All calculations are illustrative. Actual loan terms depend on individual assessment, jurisdiction, and partner institutions.

The information presented is for educational and informational purposes only.

---

## 📁 Repository

- **GitHub:** https://github.com/Solarpaletten/solarssf
- **License:** Proprietary

---

**Built with ☀️ by Solar Team**
