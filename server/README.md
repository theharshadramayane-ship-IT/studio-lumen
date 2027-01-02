# Studio Lumen — Server

Express + SQLite + Nodemailer backend for Studio Lumen.

## Stack

- Node.js (ESM)
- Express 4
- better-sqlite3
- Nodemailer
- dotenv

## Setup

```powershell
cd server
npm install
copy .env.example .env
npm run dev
```

Runs on `http://localhost:4000` by default.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start with Node `--watch` (auto-restart) |
| `npm start` | Production start |

## Environment Variables

| Variable | Default | Description |
|---|---|---|
| `PORT` | `4000` | Server port |
| `FRONTEND_ORIGIN` | `http://localhost:5173` | Comma-separated allowed CORS origins |
| `SMTP_HOST` | — | SMTP server host (optional in dev) |
| `SMTP_PORT` | `587` | SMTP port |
| `SMTP_USER` | — | SMTP username |
| `SMTP_PASS` | — | SMTP password |
| `MAIL_TO` | `hello@studiolumen.example` | Recipient email for notifications |

If SMTP variables are empty, emails are logged to the console (dev mode).

## Endpoints

See [`../docs/api-contract.md`](../docs/api-contract.md).

- `GET /api/health`
- `POST /api/contact`
- `POST /api/audit`

## Database

SQLite file is created automatically at `server/data/studio.db` on first run. Tables:

- `contacts` — name, email, message, created_at
- `audits` — name, email, company, website, brand_type, location, payload (JSON), created_at

The `data/` directory and `*.db` files are gitignored.

## Project Structure

```
server/
├── src/
│   ├── controllers/    # contact.js, audit.js
│   ├── routes/         # contact.js, audit.js
│   ├── utils/          # validate.js, mailer.js
│   ├── db.js           # SQLite connection + schema
│   └── index.js        # Express app entry
├── data/               # SQLite database (gitignored)
├── .env.example
└── package.json
```