/**
 * Course code parsing. Stolen from lxd-tools, cleaned up.
 *
 * UEU course codes: optional prefix + underscore + 4 letters + 3 digits
 * e.g. "DE_BIOL101", "ENGL205", "GR_MATH301"
 */

const COURSE_CODE_RE = /^(.+[^_])?_?(\w{4}\d{3})/i

export function parseCourseCode(raw: string): string | null {
  const m = COURSE_CODE_RE.exec(raw)
  if (!m) return null
  return m[1] ? `${m[1]}_${m[2]}` : m[2]
}

export function baseCourseCode(raw: string): string | null {
  const m = COURSE_CODE_RE.exec(raw)
  return m?.[2] ?? null
}

export function isCourseCode(raw: string): boolean {
  return COURSE_CODE_RE.test(raw)
}
