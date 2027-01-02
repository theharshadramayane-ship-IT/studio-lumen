import { useState } from 'react'
import { usePageMeta } from '../hooks/usePageMeta.js' // ✅ NEW: meta hook import

// ✅ NEW: env se API base URL
const API_URL = `${import.meta.env.VITE_API_URL || 'http://localhost:4000'}/api/audit`

const BRAND_TYPES = [
  'Founder / Entrepreneur',
  'Coach / Consultant',
  'Professional / Personal Brand',
  'Small or Medium Business',
  'Established Company',
  'Other',
]

const FEEL_OPTIONS = [
  'Trust',
  'Confidence',
  'Excitement',
  'Inspiration',
  'Connection',
  'Authority',
  'Other',
]

const IMPROVE_OPTIONS = [
  'Brand Identity',
  'Messaging and Positioning',
  'Website',
  'Social Media Presence',
  'Content',
  'Marketing Strategy',
  'Customer Experience',
  'Not sure yet',
]

const CHALLENGE_OPTIONS = [
  'Getting noticed by the right audience',
  'Building trust and credibility',
  'Standing out from competitors',
  'Converting attention into enquiries',
  'Communicating our value clearly',
  'Growing consistently',
  'Other',
]

const GOALS_OPTIONS = [
  'Build a stronger brand',
  'Improve visibility',
  'Attract better-fit clients',
  'Generate more enquiries',
  'Improve conversion',
  'Expand into new markets',
  'Establish thought leadership',
  'Other',
]

const TIMELINE_OPTIONS = [
  'Immediately',
  'Within the next 30 days',
  'Within 3 months',
  'Exploring possibilities',
]

const SUPPORT_OPTIONS = [
  "Yes, I'd like to explore working together.",
  "Maybe. I'd like to understand my options.",
  "Not right now. I'm looking for insights first.",
]

export default function BrandAudit() {
  // ✅ NEW: Page title + meta description
  usePageMeta({
    title: 'Brand Audit · Studio Lumen',
    description:
      'Get a personalised brand audit across Feel, Look and Grow.',
  })

  const [step, setStep] = useState(1)
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [fieldErrors, setFieldErrors] = useState({})
  const [serverMessage, setServerMessage] = useState('')
  const [resultId, setResultId] = useState('')

  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    website: '',
    brandType: '',
    location: '',
    feel: [],
    clarity: 3,
    consistency: 3,
    improve: [],
    challenge: [],
    goals: [],
    most: '',
    timeline: '',
    support: '',
  })

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    if (fieldErrors[key]) {
      setFieldErrors((prev) => ({ ...prev, [key]: undefined }))
    }
  }

  const toggleArray = (key, value) => {
    setForm((prev) => {
      const arr = prev[key]
      const exists = arr.includes(value)
      return {
        ...prev,
        [key]: exists ? arr.filter((v) => v !== value) : [...arr, value],
      }
    })
    if (fieldErrors[key]) {
      setFieldErrors((prev) => ({ ...prev, [key]: undefined }))
    }
  }

  const validateStep = () => {
    const errs = {}

    if (step === 1) {
      if (!form.name.trim() || form.name.trim().length < 2)
        errs.name = 'Must be 2–100 characters'
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
        errs.email = 'Must be a valid email'
      if (!form.company.trim()) errs.company = 'Must be 1–200 characters'
      if (!form.brandType) errs.brandType = 'Please select an option'
    }

    if (step === 2) {
      if (form.feel.length === 0) errs.feel = 'Choose at least one option'
      if (form.improve.length === 0) errs.improve = 'Choose at least one option'
      if (form.challenge.length === 0) errs.challenge = 'Choose at least one option'
      if (form.goals.length === 0) errs.goals = 'Choose at least one option'
    }

    if (step === 3) {
      if (form.most.trim().length < 10)
        errs.most = 'Must be 10–2000 characters'
      if (!form.timeline) errs.timeline = 'Please select an option'
      if (!form.support) errs.support = 'Please select an option'
    }

    setFieldErrors(errs)
    return Object.keys(errs).length === 0
  }

  const nextStep = () => {
    if (!validateStep()) return
    setStep((s) => Math.min(3, s + 1))
  }

  const prevStep = () => {
    setFieldErrors({})
    setStep((s) => Math.max(1, s - 1))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validateStep()) return

    setStatus('sending')
    setServerMessage('')

    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()

      if (!res.ok || !data.ok) {
        if (data.fields) setFieldErrors(data.fields)
        setServerMessage(data.message || 'Please check the highlighted fields.')
        setStatus('error')
        return
      }

      setResultId(data.id)
      setStatus('success')
    } catch (err) {
      setStatus('error')
      setServerMessage('Could not connect to the server. Is the backend running?')
    }
  }

  return (
    <div className="audit-page">
      <section className="sec audit-hero" style={{ paddingTop: '140px' }}>
        <div className="wrap">
          <span className="eyebrow" data-r>
            Brand Audit · Studio Lumen
          </span>
          <h1 style={{ marginTop: '20px' }} data-r>
            Let’s get to know{' '}
            <em style={{ color: 'var(--accent)', fontStyle: 'normal' }}>
              your brand.
            </em>
          </h1>
          <p className="lead" style={{ marginTop: '16px' }} data-r>
            Answer a few questions about your business and where you want to go.
            We’ll assess your brand across Feel, Look and Grow.
          </p>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          {status === 'success' ? (
            <div className="audit-done" data-r>
              <span className="audit-done-hex">✓</span>
              <h2>Your brand audit is on its way.</h2>
              <p>
                Thank you for sharing your brand with us. We’re putting together
                your assessment across Feel, Look and Grow.
              </p>
              <p className="audit-ref">Reference: {resultId}</p>
            </div>
          ) : (
            <form className="audit-wiz" onSubmit={handleSubmit} noValidate data-r>
              {/* Progress */}
              <div className="wiz-prog">
                {[
                  ['01', 'About your business'],
                  ['02', 'Your brand today'],
                  ['03', 'Your next move'],
                ].map(([n, label], i) => {
                  const idx = i + 1
                  const state = step === idx ? 'cur' : step > idx ? 'done' : ''
                  return (
                    <div className={`wiz-p ${state}`} key={n}>
                      <span className="wiz-p-bar">
                        <i style={{ transform: `scaleX(${step >= idx ? 1 : 0})` }} />
                      </span>
                      <small>
                        {n} · {label}
                      </small>
                    </div>
                  )
                })}
              </div>

              <div className="wiz-panel">
                {/* STEP 1 */}
                {step === 1 && (
                  <div className="wiz-step">
                    <h2>First, tell us a little about yourself.</h2>
                    <div className="wiz-grid">
                      <div className="fld">
                        <label>Name *</label>
                        <input
                          value={form.name}
                          onChange={(e) => setField('name', e.target.value)}
                          placeholder="Your full name"
                        />
                        {fieldErrors.name && <span className="fld-err">{fieldErrors.name}</span>}
                      </div>

                      <div className="fld">
                        <label>Work email *</label>
                        <input
                          type="email"
                          value={form.email}
                          onChange={(e) => setField('email', e.target.value)}
                          placeholder="name@company.com"
                        />
                        {fieldErrors.email && <span className="fld-err">{fieldErrors.email}</span>}
                      </div>

                      <div className="fld">
                        <label>Company / brand name *</label>
                        <input
                          value={form.company}
                          onChange={(e) => setField('company', e.target.value)}
                          placeholder="Your company or brand"
                        />
                        {fieldErrors.company && <span className="fld-err">{fieldErrors.company}</span>}
                      </div>

                      <div className="fld">
                        <label>Website / online presence</label>
                        <input
                          value={form.website}
                          onChange={(e) => setField('website', e.target.value)}
                          placeholder="https://yourwebsite.com"
                        />
                        {fieldErrors.website && <span className="fld-err">{fieldErrors.website}</span>}
                      </div>

                      <div className="fld full">
                        <label>What best describes your brand? *</label>
                        <div className="opts">
                          {BRAND_TYPES.map((opt) => (
                            <label key={opt} className={form.brandType === opt ? 'sel' : ''}>
                              <input
                                type="radio"
                                name="brandType"
                                checked={form.brandType === opt}
                                onChange={() => setField('brandType', opt)}
                              />
                              <span>{opt}</span>
                            </label>
                          ))}
                        </div>
                        {fieldErrors.brandType && (
                          <span className="fld-err">{fieldErrors.brandType}</span>
                        )}
                      </div>

                      <div className="fld">
                        <label>Based in</label>
                        <input
                          value={form.location}
                          onChange={(e) => setField('location', e.target.value)}
                          placeholder="City, Country"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 2 */}
                {step === 2 && (
                  <div className="wiz-step">
                    <h2>Let’s understand how your brand shows up.</h2>

                    <div className="wiz-group">
                      <small className="wiz-grp-t">Feel</small>
                      <label>What do you want people to feel? *</label>
                      <div className="opts">
                        {FEEL_OPTIONS.map((opt) => (
                          <label key={opt} className={form.feel.includes(opt) ? 'sel' : ''}>
                            <input
                              type="checkbox"
                              checked={form.feel.includes(opt)}
                              onChange={() => toggleArray('feel', opt)}
                            />
                            <span>{opt}</span>
                          </label>
                        ))}
                      </div>
                      {fieldErrors.feel && <span className="fld-err">{fieldErrors.feel}</span>}

                      <label style={{ marginTop: '16px', display: 'block' }}>
                        How clearly does your brand communicate what makes you different? *
                      </label>
                      <div className="rate">
                        {[1, 2, 3, 4, 5].map((n) => (
                          <label key={n} className={form.clarity === n ? 'sel' : ''}>
                            <input
                              type="radio"
                              checked={form.clarity === n}
                              onChange={() => setField('clarity', n)}
                            />
                            <span>{n}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="wiz-group">
                      <small className="wiz-grp-t">Look</small>
                      <label>How consistent is your brand across channels? *</label>
                      <div className="rate">
                        {[1, 2, 3, 4, 5].map((n) => (
                          <label key={n} className={form.consistency === n ? 'sel' : ''}>
                            <input
                              type="radio"
                              checked={form.consistency === n}
                              onChange={() => setField('consistency', n)}
                            />
                            <span>{n}</span>
                          </label>
                        ))}
                      </div>

                      <label style={{ marginTop: '16px', display: 'block' }}>
                        Which areas need improvement? *
                      </label>
                      <div className="opts">
                        {IMPROVE_OPTIONS.map((opt) => (
                          <label key={opt} className={form.improve.includes(opt) ? 'sel' : ''}>
                            <input
                              type="checkbox"
                              checked={form.improve.includes(opt)}
                              onChange={() => toggleArray('improve', opt)}
                            />
                            <span>{opt}</span>
                          </label>
                        ))}
                      </div>
                      {fieldErrors.improve && (
                        <span className="fld-err">{fieldErrors.improve}</span>
                      )}
                    </div>

                    <div className="wiz-group">
                      <small className="wiz-grp-t">Grow</small>
                      <label>What is your biggest brand or business challenge? *</label>
                      <div className="opts">
                        {CHALLENGE_OPTIONS.map((opt) => (
                          <label key={opt} className={form.challenge.includes(opt) ? 'sel' : ''}>
                            <input
                              type="checkbox"
                              checked={form.challenge.includes(opt)}
                              onChange={() => toggleArray('challenge', opt)}
                            />
                            <span>{opt}</span>
                          </label>
                        ))}
                      </div>
                      {fieldErrors.challenge && (
                        <span className="fld-err">{fieldErrors.challenge}</span>
                      )}

                      <label style={{ marginTop: '16px', display: 'block' }}>
                        What are you hoping to achieve in 6–12 months? *
                      </label>
                      <div className="opts">
                        {GOALS_OPTIONS.map((opt) => (
                          <label key={opt} className={form.goals.includes(opt) ? 'sel' : ''}>
                            <input
                              type="checkbox"
                              checked={form.goals.includes(opt)}
                              onChange={() => toggleArray('goals', opt)}
                            />
                            <span>{opt}</span>
                          </label>
                        ))}
                      </div>
                      {fieldErrors.goals && <span className="fld-err">{fieldErrors.goals}</span>}
                    </div>
                  </div>
                )}

                {/* STEP 3 */}
                {step === 3 && (
                  <div className="wiz-step">
                    <h2>What would growth look like for your brand?</h2>

                    <div className="fld full" style={{ marginTop: '20px' }}>
                      <label>What would you most like to improve? *</label>
                      <textarea
                        value={form.most}
                        onChange={(e) => setField('most', e.target.value)}
                        placeholder="Tell us what feels missing, frustrating, or what you'd like your brand to do better."
                        style={{ minHeight: '130px' }}
                      />
                      {fieldErrors.most && <span className="fld-err">{fieldErrors.most}</span>}
                    </div>

                    <div className="fld full" style={{ marginTop: '20px' }}>
                      <label>How soon are you looking to make changes? *</label>
                      <div className="opts">
                        {TIMELINE_OPTIONS.map((opt) => (
                          <label key={opt} className={form.timeline === opt ? 'sel' : ''}>
                            <input
                              type="radio"
                              checked={form.timeline === opt}
                              onChange={() => setField('timeline', opt)}
                            />
                            <span>{opt}</span>
                          </label>
                        ))}
                      </div>
                      {fieldErrors.timeline && (
                        <span className="fld-err">{fieldErrors.timeline}</span>
                      )}
                    </div>

                    <div className="fld full" style={{ marginTop: '20px' }}>
                      <label>Would you like support after your audit? *</label>
                      <div className="opts">
                        {SUPPORT_OPTIONS.map((opt) => (
                          <label key={opt} className={form.support === opt ? 'sel' : ''}>
                            <input
                              type="radio"
                              checked={form.support === opt}
                              onChange={() => setField('support', opt)}
                            />
                            <span>{opt}</span>
                          </label>
                        ))}
                      </div>
                      {fieldErrors.support && (
                        <span className="fld-err">{fieldErrors.support}</span>
                      )}
                    </div>
                  </div>
                )}

                {status === 'error' && (
                  <p className="fok on err" role="alert" style={{ marginTop: '20px' }}>
                    {serverMessage || 'Something went wrong. Please try again.'}
                  </p>
                )}

                {/* Navigation */}
                <div className="wiz-nav">
                  <button
                    type="button"
                    className="btn ghost"
                    onClick={prevStep}
                    disabled={step === 1}
                    style={{ visibility: step === 1 ? 'hidden' : 'visible' }}
                  >
                    ← Back
                  </button>

                  {step < 3 ? (
                    <button type="button" className="btn" onClick={nextStep}>
                      Continue
                      <span className="ar">
                        <span>→</span>
                        <span>→</span>
                      </span>
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className="btn"
                      disabled={status === 'sending'}
                    >
                      {status === 'sending' ? 'Sending…' : 'Start Your Brand Audit'}
                      <span className="ar">
                        <span>↗</span>
                        <span>↗</span>
                      </span>
                    </button>
                  )}
                </div>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  )
}