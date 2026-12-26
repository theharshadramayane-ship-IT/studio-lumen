import {
  isString,
  isEmail,
  isUrl,
  isInList,
  isArrayOfList,
  isIntInRange,
} from '../utils/validate.js'

// ---- Fixed lists (from api-contract.md) ----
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

export async function postAudit(req, res) {
  const b = req.body || {}
  const errors = {}

  // ---- Identity ----
  if (!isString(b.name, 2, 100)) {
    errors.name = 'Must be 2–100 characters'
  }
  if (!isEmail(b.email)) {
    errors.email = 'Must be a valid email'
  }
  if (!isString(b.company, 1, 200)) {
    errors.company = 'Must be 1–200 characters'
  }
  if (b.website && !isUrl(b.website)) {
    errors.website = 'Must be a valid URL or empty'
  }
  if (!isInList(b.brandType, BRAND_TYPES)) {
    errors.brandType = 'Invalid option'
  }
  if (b.location != null && !isString(b.location, 0, 100)) {
    errors.location = 'Max 100 characters'
  }

  // ---- Feel ----
  if (!isArrayOfList(b.feel, FEEL_OPTIONS, 1, 20)) {
    errors.feel = 'Choose at least one option'
  }
  if (!isIntInRange(b.clarity, 1, 5)) {
    errors.clarity = 'Must be 1–5'
  }

  // ---- Look ----
  if (!isIntInRange(b.consistency, 1, 5)) {
    errors.consistency = 'Must be 1–5'
  }
  if (!isArrayOfList(b.improve, IMPROVE_OPTIONS, 1, 20)) {
    errors.improve = 'Choose at least one option'
  }

  // ---- Grow ----
  if (!isArrayOfList(b.challenge, CHALLENGE_OPTIONS, 1, 20)) {
    errors.challenge = 'Choose at least one option'
  }
  if (!isArrayOfList(b.goals, GOALS_OPTIONS, 1, 20)) {
    errors.goals = 'Choose at least one option'
  }

  // ---- Next move ----
  if (!isString(b.most, 10, 2000)) {
    errors.most = 'Must be 10–2000 characters'
  }
  if (!isInList(b.timeline, TIMELINE_OPTIONS)) {
    errors.timeline = 'Invalid option'
  }
  if (!isInList(b.support, SUPPORT_OPTIONS)) {
    errors.support = 'Invalid option'
  }

  // ---- Return errors ----
  if (Object.keys(errors).length > 0) {
    return res.status(400).json({
      ok: false,
      error: 'VALIDATION_FAILED',
      fields: errors,
    })
  }

  // ---- Clean ----
  const clean = {
    name: b.name.trim(),
    email: b.email.trim().toLowerCase(),
    company: b.company.trim(),
    website: (b.website || '').trim(),
    brandType: b.brandType,
    location: (b.location || '').trim(),
    feel: b.feel,
    clarity: b.clarity,
    consistency: b.consistency,
    improve: b.improve,
    challenge: b.challenge,
    goals: b.goals,
    most: b.most.trim(),
    timeline: b.timeline,
    support: b.support,
  }

  // TODO (Phase 5): insert into SQLite
  // TODO (Phase 5): send email via Nodemailer
  console.log('[audit] received:', clean)

  const id = 'a_' + Math.random().toString(36).slice(2, 10)

  return res.json({
    ok: true,
    id,
    message: 'Your brand audit is on its way.',
  })
}