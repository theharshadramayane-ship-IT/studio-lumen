import { isString, isEmail } from '../utils/validate.js'
import { sendMail } from '../utils/mailer.js'
import db from '../db.js'

const EMAIL_MAX = 200
const NAME_MIN = 2, NAME_MAX = 100
const MESSAGE_MIN = 10, MESSAGE_MAX = 2000

const insertContact = db.prepare(
  'INSERT INTO contacts (name, email, message) VALUES (@name, @email, @message)'
)

export async function postContact(req, res) {
  const { name, email, message, website } = req.body || {}

  if (website && String(website).trim() !== '') {
    console.log('[contact] honeypot triggered — spam rejected')
    return res.json({ ok: true, message: "Thanks, we'll be in touch." })
  }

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

  const clean = {
    name: name.trim(),
    email: email.trim().toLowerCase(),
    message: message.trim(),
  }

  const info = insertContact.run(clean)
  const id = `c_${info.lastInsertRowid}`

  console.log('[contact] saved:', { id, ...clean })

  // Send notification email (dev logs to console)
  try {
    await sendMail({
      subject: `New enquiry from ${clean.name}`,
      replyTo: clean.email,
      text: `Name: ${clean.name}\nEmail: ${clean.email}\n\n${clean.message}\n\n— Ref ${id}`,
    })
  } catch (err) {
    console.error('[contact] email failed:', err.message)
    // Do not fail the request — submission is already saved in DB
  }

  return res.json({
    ok: true,
    id,
    message: "Thanks, we'll be in touch.",
  })
}