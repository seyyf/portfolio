"use client"

import { useEffect, useRef, useState, type FormEvent } from "react"

import { profile } from "@/data/profile"
import { checkAll, checkField, CONTACT_FIELDS, HONEYPOT, MAX_MESSAGE, type ContactErrors, type ContactField, type ContactValues } from "@/lib/contact"

const EMPTY: ContactValues = { name: "", email: "", message: "" }
type Status = "idle" | "sending" | "sent" | "failed" | "unconfigured"

function mailto({ name, email, message }: ContactValues) {
  const body = `${message.trim()}\n\n${name.trim()}\n${email.trim()}`
  return `mailto:${profile.email}?subject=${encodeURIComponent(`Hello from ${name.trim()}`)}&body=${encodeURIComponent(body)}`
}

/** Posts to app/api/contact, which forwards to Formspree. What the visitor typed is never lost on failure. */
export function ContactForm() {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState<ContactErrors>({})
  const [status, setStatus] = useState<Status>("idle")
  const form = useRef<HTMLFormElement>(null)
  const thanks = useRef<HTMLHeadingElement>(null)
  const sending = status === "sending"
  const left = MAX_MESSAGE - values.message.trim().length

  // The form is replaced by the thank-you note, so move focus there.
  useEffect(() => {
    if (status === "sent") thanks.current?.focus({ preventScroll: true })
  }, [status])

  const showErrors = (next: ContactErrors) => {
    setErrors(next)
    const first = CONTACT_FIELDS.find((f) => next[f])
    if (first) form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
    return Boolean(first)
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (sending || showErrors(checkAll(values))) return
    const trap = new FormData(e.currentTarget).get(HONEYPOT)
    setStatus("sending")
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...values, [HONEYPOT]: trap }),
      })
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; errors?: ContactErrors }
      if (res.ok && data.ok) setStatus("sent")
      else if (res.status === 422 && data.errors) {
        setStatus("idle")
        showErrors(data.errors)
      } else setStatus(res.status === 503 ? "unconfigured" : "failed")
    } catch {
      setStatus("failed")
    }
  }

  if (status === "sent") {
    return (
      <div className="form sent">
        <svg viewBox="0 0 88 88" aria-hidden="true">
          <rect width="88" height="88" rx="24" fill="#79e2ac" />
          <path d="m24 46 14 14 27-31" fill="none" stroke="#0e2a20" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <h3 ref={thanks} tabIndex={-1}>
          Message sent
        </h3>
        <p>
          Thanks, {values.name.trim()}. I’ll reply to {values.email.trim()}.
        </p>
        <button
          className="key k-mint"
          type="button"
          onClick={() => {
            setValues((v) => ({ ...v, message: "" }))
            setStatus("idle")
          }}
        >
          Write another
        </button>
      </div>
    )
  }

  const field = (name: ContactField) => ({
    id: `contact-${name}`,
    name,
    value: values[name],
    readOnly: sending,
    required: true,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
    onChange: (e: { target: { value: string } }) => {
      const { value } = e.target
      setValues((v) => ({ ...v, [name]: value }))
      if (errors[name]) setErrors((v) => ({ ...v, [name]: checkField(name, value) }))
    },
    onBlur: () => {
      if (values[name].trim()) setErrors((v) => ({ ...v, [name]: checkField(name, values[name]) }))
    },
  })
  const error = (name: ContactField) =>
    errors[name] && (
      <p className="err" id={`contact-${name}-error`}>
        {errors[name]}
      </p>
    )

  return (
    <form ref={form} className="form" noValidate onSubmit={submit} aria-label="Send me a message">
      <div className="pairs">
        <div>
          <label htmlFor="contact-name">Your name</label>
          <input {...field("name")} autoComplete="name" />
          {error("name")}
        </div>
        <div>
          <label htmlFor="contact-email">Your email</label>
          <input {...field("email")} type="email" autoComplete="email" spellCheck={false} />
          {error("email")}
        </div>
      </div>
      <div>
        <label htmlFor="contact-message">Your message</label>
        <textarea {...field("message")} rows={6} />
        {error("message")}
      </div>
      <div className="trap" aria-hidden="true">
        <label htmlFor="contact-trap">Leave this empty</label>
        <input id="contact-trap" name={HONEYPOT} tabIndex={-1} autoComplete="off" />
      </div>
      {(status === "failed" || status === "unconfigured") && (
        <p className="alert" role="alert">
          {status === "failed" ? "Your message didn’t go through. Try again in a moment, or " : "The form isn’t connected right now. You can "}
          <a href={mailto(values)}>send it by email instead</a>.
        </p>
      )}
      <div className="send-row">
        <button className="key k-ink" type="submit" aria-disabled={sending}>
          {sending ? "Sending" : "Send message"}
        </button>
        <p>{left < 500 ? (left < 0 ? `${-left} characters over the limit` : `${left} characters left`) : "I’ll reply to the email address you enter."}</p>
      </div>
    </form>
  )
}
