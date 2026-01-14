# Roadmap

**Solar Social Finance — Development Plan**

---

## Version History

| Version | Date | Milestone |
|---------|------|-----------|
| v1.0.0 | January 2026 | MVP Release |

---

## v1.0.0 — MVP Release ✅

**Status:** Complete

### Delivered

**Frontend (8 pages)**
- [x] Landing page with value proposition
- [x] Calculator page (static UI)
- [x] Comparison page
- [x] Membership plans page
- [x] Login page
- [x] Register page
- [x] Dashboard page (mock data)
- [x] About page

**Backend API (8 endpoints)**
- [x] `/api/health` — Service health check
- [x] `/api/calculator` — Full calculation logic
- [x] `/api/comparison` — Comparison matrix
- [x] `/api/membership` — Plan management
- [x] `/api/auth` — Authentication (mock)
- [x] `/api/user` — Profile management (mock)
- [x] `/api/simulation` — Save calculations
- [x] `/api/tts` — Text-to-Speech ready

**Infrastructure**
- [x] Next.js 14 App Router
- [x] TypeScript configuration
- [x] Prisma ORM setup
- [x] Database schema (User, Membership, Payment, Simulation)
- [x] Production build passing

**Documentation**
- [x] README.md
- [x] ARCHITECTURE.md
- [x] API_REFERENCE.md
- [x] CALCULATOR_LOGIC.md
- [x] ROADMAP.md

---

## v1.1.0 — Calculator Wiring 🔄

**Status:** Next

**Goal:** Connect calculator UI to API, enable saving simulations.

### Planned

**Calculator**
- [ ] Wire form inputs to state
- [ ] POST to `/api/calculator` on submit
- [ ] Display results in UI
- [ ] Show model comparison table
- [ ] Highlight savings vs credit union

**Simulations**
- [ ] Save calculation to database
- [ ] List saved simulations on dashboard
- [ ] Load previous simulation

**Navigation**
- [ ] Router constants (`lib/routes.ts`)
- [ ] Active link highlighting
- [ ] Consistent navigation component

**Polish**
- [ ] Loading states
- [ ] Error handling
- [ ] Input validation feedback

---

## v1.2.0 — Authentication & Dashboard

**Status:** Planned

**Goal:** Real user accounts, persistent data.

### Planned

**Authentication**
- [ ] NextAuth.js integration
- [ ] Email/password login
- [ ] Session management
- [ ] Protected routes

**Dashboard**
- [ ] Real user data
- [ ] Membership status from database
- [ ] Simulation history
- [ ] Profile editing

**Membership**
- [ ] Stripe integration
- [ ] Payment processing
- [ ] Subscription management
- [ ] Invoice history

---

## v1.3.0 — Multi-language Support

**Status:** Planned

**Goal:** German and Russian translations.

### Planned

- [ ] i18n framework setup
- [ ] German translations (DE)
- [ ] Russian translations (RU)
- [ ] Language switcher
- [ ] Localized number formatting

---

## v2.0.0 — AI Features

**Status:** Future

**Goal:** AI-powered explanations and voice interface.

### Planned

**AI Explain**
- [ ] OpenAI integration
- [ ] "Explain these terms" button
- [ ] Contextual explanations
- [ ] Risk analysis narrative

**Text-to-Speech**
- [ ] TTS service integration
- [ ] Read results aloud
- [ ] Multi-language support
- [ ] Accessibility compliance

**Document Analysis**
- [ ] Upload loan contract
- [ ] Extract key terms
- [ ] Compare to SSF standards
- [ ] Risk highlighting

---

## v2.1.0 — Legal Review Tools

**Status:** Future

**Goal:** Professional tools for document preparation.

### Planned

- [ ] Contract template generator
- [ ] Checklist generator
- [ ] Risk assessment report
- [ ] PDF export
- [ ] Legal disclaimer generator

---

## v3.0.0 — Partner Integration

**Status:** Future

**Goal:** Connect with financial institutions.

### Planned

- [ ] Bank API integration
- [ ] Real-time rate fetching
- [ ] Application submission
- [ ] Status tracking
- [ ] Multi-jurisdiction support

---

## Versioning Policy

| Type | Version Bump | Example |
|------|--------------|---------|
| Bug fixes | Patch (x.x.1) | Fix calculation rounding |
| New features | Minor (x.1.0) | Add simulation saving |
| Breaking changes | Major (1.0.0) | API restructure |

---

## Release Checklist

Before each release:

- [ ] All tests passing
- [ ] Build successful (`pnpm build`)
- [ ] Documentation updated
- [ ] CHANGELOG.md updated
- [ ] Git tag created
- [ ] GitHub Release published

---

## Contributing

See [CONTRIBUTING.md](../CONTRIBUTING.md) for guidelines.

---

*Last updated: January 2026*
