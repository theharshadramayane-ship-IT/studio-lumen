// Simple validators — no external library yet

export function isString(v, min = 1, max = 10000) {
  return typeof v === 'string' && v.trim().length >= min && v.trim().length <= max
}

export function isEmail(v) {
  if (typeof v !== 'string') return false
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

// Array of strings, each must be in `list`, and length between min..max
export function isArrayOfList(v, list, min = 1, max = 20) {
  if (!Array.isArray(v)) return false
  if (v.length < min || v.length > max) return false
  return v.every(x => list.includes(x))
}

export function isIntInRange(v, min, max) {
  return Number.isInteger(v) && v >= min && v <= max
}