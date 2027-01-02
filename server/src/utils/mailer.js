import nodemailer from 'nodemailer'

let transporter = null

function getTransporter() {
  if (transporter) return transporter

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env

  if (SMTP_HOST && SMTP_USER && SMTP_PASS) {
    transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT || 587),
      secure: Number(SMTP_PORT) === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    })
  }

  return transporter
}

/**
 * Send an email. In dev (no SMTP creds), logs to console instead of throwing.
 */
export async function sendMail({ subject, text, replyTo }) {
  const to = process.env.MAIL_TO || 'hello@studiolumen.example'
  const from = process.env.SMTP_USER || 'no-reply@studiolumen.local'

  const t = getTransporter()

  if (!t) {
    console.log('\n📧 [mail:dev]', { to, subject, replyTo })
    console.log(text, '\n')
    return { dev: true }
  }

  const info = await t.sendMail({
    from: `Studio Lumen <${from}>`,
    to,
    replyTo,
    subject,
    text,
  })

  return { messageId: info.messageId }
}