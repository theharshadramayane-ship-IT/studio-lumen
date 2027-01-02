import { useState } from 'react'
import { usePageMeta } from '../hooks/usePageMeta.js' // ✅ NEW: meta hook import

// ✅ NEW: env se API base URL
const API_URL = `${import.meta.env.VITE_API_URL || 'http://localhost:4000'}/api/contact`

export default function Contact() {
  // ✅ NEW: Page title + meta description
  usePageMeta({
    title: 'Contact · Studio Lumen',
    description:
      'Start a project with Studio Lumen. Tell us about your brand and goals.',
  })

  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
    website: '', // honeypot
  })

  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [fieldErrors, setFieldErrors] = useState({})
  const [serverMessage, setServerMessage] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    setFieldErrors({})
    setServerMessage('')

    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      const data = await res.json()

      if (!res.ok || !data.ok) {
        if (data.fields) {
          setFieldErrors(data.fields)
        }
        setServerMessage(data.message || 'Please check the highlighted fields.')
        setStatus('error')
        return
      }

      setStatus('success')
      setForm({ name: '', email: '', message: '', website: '' })
    } catch (err) {
      setStatus('error')
      setServerMessage('Could not connect to the server. Is the backend running?')
    }
  }

  return (
    <div className="contact-page">
      {/* ============ CONTACT HERO ============ */}
      <section className="sec contact-hero" style={{ paddingTop: '140px' }}>
        <div className="wrap">
          <span className="eyebrow" data-r>
            Contact
          </span>
          <h1 style={{ marginTop: '20px' }} data-r>
            Do you have a project{' '}
            <em style={{ color: 'var(--accent)', fontStyle: 'normal' }}>
              in mind?
            </em>
          </h1>
          <p className="lead" style={{ marginTop: '18px' }} data-r>
            Tell us where you are and where you want to go. We usually reply
            within one working day.
          </p>
        </div>
      </section>

      {/* ============ CONTACT GRID ============ */}
      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap ct-main">
          {/* Left: Studio Info Card */}
          <aside className="ct-card" data-r>
            <span
              className="eyebrow"
              style={{ color: 'rgba(244,242,238,0.7)' }}
            >
              Studio Lumen
            </span>
            <h2>Contact Us</h2>

            <ul className="ct-rows">
              <li>
                <span className="hx">01</span>
                <div>
                  <small>Location</small>
                  <p>Nagpur, India</p>
                </div>
              </li>
              <li>
                <span className="hx">02</span>
                <div>
                  <small>Phone</small>
                  <a href="tel:+910000000000">+91 00000 00000</a>
                </div>
              </li>
              <li>
                <span className="hx">03</span>
                <div>
                  <small>Email</small>
                  <a href="mailto:hello@studiolumen.example">
                    hello@studiolumen.example
                  </a>
                </div>
              </li>
              <li>
                <span className="hx">04</span>
                <div>
                  <small>Working Hours</small>
                  <div className="hours">
                    <b>Mon to Fri</b>
                    <span>9:30 am – 6:30 pm</span>
                    <b>Sat</b>
                    <span>9:30 am – 4:30 pm</span>
                    <b>Sun</b>
                    <span>Closed</span>
                  </div>
                </div>
              </li>
            </ul>
          </aside>

          {/* Right: Contact Form */}
          <div className="ct-formw" data-r>
            <form className="form" onSubmit={handleSubmit} noValidate>
              <h3>Send a message</h3>
              <p className="hint">
                Fields marked with <em>*</em> are required.
              </p>

              <div className="fgrid">
                <div className="fld">
                  <label htmlFor="c-name">
                    Name <em>*</em>
                  </label>
                  <input
                    id="c-name"
                    name="name"
                    type="text"
                    placeholder="Your full name"
                    value={form.name}
                    onChange={handleChange}
                    autoComplete="name"
                  />
                  {fieldErrors.name && (
                    <span className="fld-err">{fieldErrors.name}</span>
                  )}
                </div>

                <div className="fld">
                  <label htmlFor="c-email">
                    Email <em>*</em>
                  </label>
                  <input
                    id="c-email"
                    name="email"
                    type="email"
                    placeholder="name@company.com"
                    value={form.email}
                    onChange={handleChange}
                    autoComplete="email"
                  />
                  {fieldErrors.email && (
                    <span className="fld-err">{fieldErrors.email}</span>
                  )}
                </div>

                <div className="fld full">
                  <label htmlFor="c-msg">
                    Message <em>*</em>
                  </label>
                  <textarea
                    id="c-msg"
                    name="message"
                    placeholder="Tell us about your project, timeline, and goals."
                    value={form.message}
                    onChange={handleChange}
                    style={{ minHeight: '160px' }}
                  />
                  {fieldErrors.message && (
                    <span className="fld-err">{fieldErrors.message}</span>
                  )}
                </div>
              </div>

              {/* Honeypot field — hidden from humans */}
              <input
                type="text"
                name="website"
                value={form.website}
                onChange={handleChange}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  left: '-9999px',
                  width: '1px',
                  height: '1px',
                  opacity: 0,
                }}
              />

              <div className="fsend">
                <button
                  className="sbtn"
                  type="submit"
                  disabled={status === 'sending'}
                >
                  {status === 'sending' ? 'Sending…' : 'Submit'} <span>→</span>
                </button>
                <span className="fnote">
                  We usually reply within one working day.
                </span>
              </div>

              {status === 'success' && (
                <p className="fok on" role="status">
                  Thank you! Your message has been sent. We’ll get back to you
                  soon.
                </p>
              )}

              {status === 'error' && (
                <p className="fok on err" role="alert">
                  {serverMessage || 'Something went wrong. Please try again.'}
                </p>
              )}
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}