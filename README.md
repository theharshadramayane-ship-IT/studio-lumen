# Studio Lumen

A modern, animated branding & digital studio website — built end-to-end as a learning project.

Frontend uses **React + Vite + GSAP + Lenis** for smooth scroll and scroll-triggered animations.  
Backend uses **Express + SQLite + Nodemailer** for form persistence and email notifications.

---

## Stack

| Layer | Tech |
|---|---|
| **Frontend** | React 18, Vite 5, React Router 6, GSAP 3 (ScrollTrigger), Lenis |
| **Styling** | Plain CSS with design tokens (CSS custom properties) |
| **Backend** | Node.js, Express 4, better-sqlite3, Nodemailer, dotenv |
| **Tooling** | Git, GitHub, VS Code |
| **Fonts** | Sora (display), Inter (body) — via Google Fonts |

---

## Features

- **Animated preloader** — dark screen, animated hexagon draw, percentage counter, fade-out into app
- **Smooth scroll** — Lenis, integrated with GSAP ticker for shared frame loop
- **Scroll reveal** — GSAP ScrollTrigger with `[data-r]` attribute pattern; auto-refreshes on route change
- **Design system** — CSS custom properties (palette, type, spacing, motion, hexagon shape)
- **Home page** — Hero, Trust marquee, Services accordion, Featured Work, Process + Numbers count-up, Testimonials, CTA
- **Work page** — filterable project grid (All / Branding / Websites / Social) + dynamic case study routes
- **About page** — Hero, 3 pillars, 4 beliefs, team grid, CTA
- **Contact page** — validated form, honeypot spam protection, SQLite persistence, dev-mode email log
- **Brand Audit** — 3-step wizard, step-level validation, SQLite persistence, email notification
- **Per-page SEO** — `usePageMeta` hook for dynamic title + meta description
- **ErrorBoundary** — graceful fallback on render errors
- **Responsive** — mobile-first; breakpoints at 1000px and 600px

---

## Structure

```
studio-lumen/
├── client/                 # React + Vite frontend
│   ├── src/
│   │   ├── animations/     # GSAP + Lenis + reveal setup
│   │   ├── components/     # Nav, Footer, Preloader, sections
│   │   ├── data/           # Static project data
│   │   ├── hooks/          # usePageMeta, etc.
│   │   ├── pages/          # Home, Work, CaseStudy, About, Contact, BrandAudit, NotFound
│   │   ├── styles/         # global.css (design tokens + components)
│   │   ├── App.jsx         # Routes
│   │   └── main.jsx        # Entry point
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── server/                 # Express + SQLite backend
│   ├── src/
│   │   ├── controllers/    # contact, audit
│   │   ├── routes/         # /api/contact, /api/audit
│   │   ├── utils/          # validate, mailer
│   │   ├── db.js           # SQLite setup + schema
│   │   └── index.js        # Express app
│   ├── data/               # SQLite file (gitignored)
│   ├── .env.example
│   └── package.json
├── docs/
│   └── api-contract.md     # Endpoint specs (shapes, validation, status codes)
├── .gitignore
└── README.md
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Backend (terminal 1)

```powershell
cd server
npm install
copy .env.example .env
npm run dev
# → ✅ Server running at http://localhost:4000
```

### Frontend (terminal 2)

```powershell
cd client
npm install
copy .env.example .env
npm run dev
# → http://localhost:5173
```

---

## Environment Variables

### `server/.env`

| Var | Purpose |
|---|---|
| `PORT` | Server port (default `4000`) |
| `FRONTEND_ORIGIN` | Comma-separated allowed CORS origins |
| `SMTP_HOST` / `SMTP_PORT` / `SMTP_USER` / `SMTP_PASS` | Optional SMTP creds — if empty, emails log to console (dev mode) |
| `MAIL_TO` | Recipient address for notifications |

### `client/.env`

| Var | Purpose |
|---|---|
| `VITE_API_URL` | Backend base URL (default `http://localhost:4000`) |

---

## API

See [`docs/api-contract.md`](docs/api-contract.md) for full details.

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/api/health` | Server health check |
| `POST` | `/api/contact` | Contact form submission (validated, saved to SQLite, email logged/sent) |
| `POST` | `/api/audit` | Brand audit form submission (validated, saved, email logged/sent) |

---

## Scripts

### Frontend (`client/`)

| Command | What it does |
|---|---|
| `npm run dev` | Start Vite dev server (port 5173) |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Preview the production build (port 4173) |

### Backend (`server/`)

| Command | What it does |
|---|---|
| `npm run dev` | Node `--watch` dev server (auto-restart) |
| `npm start` | Production start |

---

## Design System

| Token | Value |
|---|---|
| `--ink` | `#0B0D10` |
| `--paper` | `#F4F2EE` |
| `--paper-warm` | `#EDE8DF` |
| `--accent` | `#2E5BFF` |
| `--muted` | `#6B6F78` |
| `--hex` | `polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%)` |
| **Display font** | Sora |
| **Body font** | Inter |
| **Easing** | `cubic-bezier(0.2, 0.7, 0.1, 1)` |

---

## Notes

- This is a **learning project**. All brand names, clients, metrics, and testimonials are placeholders — none represent real businesses or people.
- Content was designed from scratch; the codebase is original.
- Not intended for production deployment as-is.

---

## License

Learning project. Free to use for educational purposes.