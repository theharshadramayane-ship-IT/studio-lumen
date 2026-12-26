// Simple validators — no external library yet

export function isString(v, min = 1, max = 10000) {
  return typeof v === 'string' && v.trim().length >= min && v.trim().length <= max
}

export function isEmail(v) {
  if (typeof v !== 'string') return false
  // Basic email shape — good enough for forms (not RFC-perfect)
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())
}

export function isUrl(v) {
  if (typeof v !== 'string') return false
  if (v.trim() === '') return true // optional — empty is allowed
  try {
    new URL(v.trim())
    return true
  } catch {
    return false
  }
}

export function isInList(v, list) {
  return list.includes(v)
}

export function isInListOrArray(v, list) {
  if (Array.isArray(v)) return v.length > 0 && v.every(x => list.includes(x))
  return list.includes(v)
}

export function isIntInRange(v, min, max) {
  return Number.isInteger(v) && v >= min && v <= max
}