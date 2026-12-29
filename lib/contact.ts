// The contact form's rules, shared by the form (instant feedback) and app/api/contact (the real check).

export type ContactField = "name" | "email" | "message"
export type ContactValues = Record<ContactField, string>
export type ContactErrors = Partial<Record<ContactField, string>>

export const CONTACT_FIELDS: ContactField[] = ["name", "email", "message"]
export const MAX_MESSAGE = 5000

/** Hidden field that only bots fill in. The odd name keeps browser autofill away from it. */
export const HONEYPOT = "_gotcha"

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function checkField(field: ContactField, raw: string): string | undefined {
  const v = raw.trim()
  if (field === "name") {
    if (!v) return "Add your name."
    if (v.length > 120) return "Keep the name under 120 characters."
  } else if (field === "email") {
    if (!EMAIL_RE.test(v) || v.length > 254) return "Use a valid email address, like name@example.com."
  } else {
    if (v.length < 10) return "Write at least 10 characters."
    if (v.length > MAX_MESSAGE) return `Keep the message under ${MAX_MESSAGE} characters.`
  }
  return undefined
}

export function checkAll(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {}
  for (const f of CONTACT_FIELDS) {
    const e = checkField(f, values[f])
    if (e) errors[f] = e
  }
  return errors
}
