import { isString, isEmail } from '../utils/validate.js'

const EMAIL_MAX = 200
const NAME_MIN = 2, NAME_MAX = 100
const MESSAGE_MIN = 10, MESSAGE_MAX = 2000

export async function postContact(req, res) {
  const { name, email, message, website } = req.body || {}

  // 1. Honeypot — if "website" field has any value, it's a bot
  //    Silently return success (don't tell spammer they were caught)
  if (website && String(website).trim() !== '') {
    console.log('[contact] honeypot triggered — spam rejected')
    return res.json({ ok: true, message: "Thanks, we'll be in touch." })
  }

  // 2. Validate
  const errors = {}
  if (!isString(name, NAME_MIN, NAME_MAX)) {
    errors.name = `Must be ${NAME_MIN}–${NAME_MAX} characters`
  }
  if (!isEmail(email) || email.length > EMAIL_MAX) {
    errors.email = 'Must be a valid email'
  }
  if (!isString(message, MESSAGE_MIN, MESSAGE_MAX)) {
    errors.message = `Must be ${MESSAGE_MIN}–${MESSAGE_MAX} characters`
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({
      ok: false,
      error: 'VALIDATION_FAILED',
      fields: errors,
    })
  }

  // 3. Clean
  const clean = {
    name: name.trim(),
    email: email.trim().toLowerCase(),
    message: message.trim(),
  }

  // 4. TODO (Phase 5): insert into SQLite
  // 5. TODO (Phase 5): send email via Nodemailer
  // For now: just log so we can verify the pipeline works
  console.log('[contact] received:', clean)

  // 6. Generate a fake id (until DB provides real one)
  const id = 'c_' + Math.random().toString(36).slice(2, 10)

  return res.json({
    ok: true,
    id,
    message: "Thanks, we'll be in touch.",
  })
}