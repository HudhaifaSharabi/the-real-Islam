# The Real Islam — Platform

An editorial, serene, high-trust digital sanctuary and conversation platform crafted for a Western audience, powered by a **Headless Frappe Backend & Desk** and a blazing-fast **Next.js Cinematic Frontend**.

---

## Architecture Overview

```text
.
├── frontend/                   # Next.js App Router (TypeScript, Tailwind v4, GSAP, Lenis, Three.js/R3F)
├── frappe-app/                 # (Upcoming) Frappe Custom App for CMS, Join Requests Workflow & Moderated Chat
├── docs/
│   └── DESIGN_SYSTEM_60_30_10.md   # Strict 3-color 60-30-10 system (Light/Dark + Image Art Direction)
└── .github/                    # GitHub Actions CI & PR/Issue templates
```

## Brand Design System (Strict 3-Color 60-30-10)

| Color | HEX | Light Mode | Dark Mode |
|---|---|---|---|
| **Alabaster Ivory** | `#F8F7F4` | **60% Dominant** (Canvas) | **30% Secondary** (Typography & Structure) |
| **Midnight Navy** | `#011A33` | **30% Secondary** (Typography & Structure) | **60% Dominant** (Canvas) |
| **Solar Amber** | `#FD9A01` | **10% Accent** (CTAs & Dawn Light) | **10% Accent** (CTAs & Dawn Light) |

All photography and visual media follow the same 60-30-10 balance via the `<BrandMedia />` component and the guidelines in [docs/DESIGN_SYSTEM_60_30_10.md](docs/DESIGN_SYSTEM_60_30_10.md).

---

## Quick Start (Frontend)

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

### Quality Commands

```bash
npm run lint        # ESLint
npm run typecheck   # TypeScript strict check
npm run build       # Production build check
```
