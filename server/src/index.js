import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import contactRouter from './routes/contact.js'
import auditRouter from './routes/audit.js'

const app = express()
const PORT = process.env.PORT || 4000

// Comma-separated multiple origins support
const allowedOrigins = (process.env.FRONTEND_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean)

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
)

app.use(express.json({ limit: '100kb' }))

// Health
app.get('/api/health', (req, res) => {
  res.json({
    ok: true,
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  })
})

// Routes
app.use('/api/contact', contactRouter)
app.use('/api/audit', auditRouter)

// 404
app.use((req, res) => {
  res.status(404).json({ ok: false, error: 'NOT_FOUND' })
})

// Error handler
app.use((err, req, res, next) => {
  console.error(err)
  res.status(500).json({ ok: false, error: 'SERVER_ERROR' })
})

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`)
})