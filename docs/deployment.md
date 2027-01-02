# Deployment Guide

This is a learning project. If you deploy it, here is the recommended setup.

## Target architecture

| Layer | Platform | Notes |
|---|---|---|
| Frontend | **Vercel** (or Netlify) | Static build from `client/` |
| Backend | **Render** or **Railway** | Node service from `server/` |
| Database | **SQLite file on backend disk** | For production, consider Postgres/Supabase |

## Backend deployment (Render / Railway)

1. Create a new **Web Service**, connect this repo, root directory: `server/`
2. Build command: `npm install`
3. Start command: `npm start`
4. Environment variables:
   - `PORT` — platform provides automatically
   - `FRONTEND_ORIGIN` — your Vercel URL (comma-separated if multiple, e.g. `https://studio-lumen.vercel.app,http://localhost:5173`)
   - `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` — your SMTP provider (Gmail App Password, Resend, SendGrid, etc.)
   - `MAIL_TO` — recipient email
5. Note the deployed backend URL (e.g. `https://studio-lumen-api.onrender.com`)

> SQLite note: file persists only if the platform mounts a persistent disk (Render Disk, Railway Volume). Otherwise use Postgres/Supabase in production.

## Frontend deployment (Vercel)

1. Import this repo, root directory: `client/`
2. Framework: **Vite**
3. Build command: `npm run build`
4. Output directory: `dist`
5. Environment variable:
   - `VITE_API_URL` — your deployed backend URL (e.g. `https://studio-lumen-api.onrender.com`)
6. Deploy

## After deploy — checklist

- [ ] `GET <backend>/api/health` returns `{ "ok": true }`
- [ ] Contact form submits from deployed frontend
- [ ] Brand audit wizard completes end-to-end
- [ ] `/work`, `/work/:slug`, `/about`, `/contact`, `/brand-audit` all load
- [ ] 404 page works
- [ ] Browser DevTools console shows no errors
- [ ] Mobile view renders cleanly
- [ ] Page titles and meta descriptions change per route

## Post-deploy — SMTP test

Once SMTP credentials are configured on backend, submit a test contact form. Verify the email arrives at `MAIL_TO` and is not in spam.