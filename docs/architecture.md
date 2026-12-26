# Architecture

## High-level
Browser (React) ──HTTP──▶ Express API ──▶ SQLite
│
└──▶ Nodemailer ──▶ Email (Gmail/Resend)


## Frontend

- **Framework:** React 18 + Vite
- **Routing:** React Router v6
- **Animations:** GSAP + ScrollTrigger, Lenis (smooth scroll)
- **Styling:** Plain CSS + design tokens (`:root` variables)
- **Structure:**
  - `pages/` — route components
  - `components/` — reusable UI
  - `animations/` — GSAP setup
  - `styles/` — global CSS

## Backend

- **Runtime:** Node.js
- **Framework:** Express
- **Database:** SQLite (`better-sqlite3`)
- **Email:** Nodemailer (dev: console.log, prod: SMTP)
- **Structure:**
  - `src/routes/` — route definitions
  - `src/controllers/` — request handlers
  - `src/utils/` — validation, helpers
  - `data/` — SQLite file (gitignored)

## API

See `docs/api-contract.md`.

## Environments

| Env | Frontend | Backend |
|---|---|---|
| Dev | `http://localhost:5173` | `http://localhost:4000` |
| Prod | Vercel | Render/Railway |

## Data flow (Contact form)
User fills form → React state

Submit → fetch POST /api/contact

Express validates → inserts SQLite row → sends email

Response → React shows success

