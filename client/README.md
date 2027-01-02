# Studio Lumen — Client

React + Vite + GSAP + Lenis frontend for Studio Lumen.

## Stack

- React 18
- Vite 5
- React Router 6
- GSAP 3 (ScrollTrigger)
- Lenis (smooth scroll)
- Plain CSS with custom properties

## Setup

```powershell
cd client
npm install
copy .env.example .env
npm run dev
```

Runs on `http://localhost:5173` by default.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview production build (`http://localhost:4173`) |

## Environment Variables

| Variable | Default | Description |
|---|---|---|
| `VITE_API_URL` | `http://localhost:4000` | Backend base URL |

## Routes

| Path | Page |
|---|---|
| `/` | Home |
| `/work` | Work (filterable grid) |
| `/work/:slug` | Case study detail |
| `/about` | About |
| `/contact` | Contact form |
| `/brand-audit` | 3-step brand audit wizard |
| `*` | 404 NotFound |

## Architecture Notes

- **Animations:** `src/animations/` holds GSAP/ScrollTrigger registration, Lenis setup, and the `[data-r]` scroll-reveal helper.
- **Page layout:** `src/components/Layout.jsx` wraps every route (Preloader, Nav, main, Footer) and resets scroll + re-inits reveal triggers on route change.
- **SEO:** every page calls `usePageMeta({ title, description })` from `src/hooks/usePageMeta.js`.
- **Error safety:** `ErrorBoundary` wraps the app in `main.jsx`.
- **Data:** static project data lives in `src/data/projects.js`.

## Project Structure

```
client/
├── src/
│   ├── animations/     # gsap.js, lenis.js, reveal.js, hero.js
│   ├── components/     # Layout, Nav, Footer, Preloader, Services, FeaturedWork, ProcessNumbers, TestimonialsCta, ErrorBoundary
│   ├── data/           # projects.js
│   ├── hooks/          # usePageMeta.js
│   ├── pages/          # Home, Work, CaseStudy, About, Contact, BrandAudit, NotFound
│   ├── styles/         # global.css
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── index.html
├── package.json
└── vite.config.js
```
