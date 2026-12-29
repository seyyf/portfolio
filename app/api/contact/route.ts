import { checkAll, HONEYPOT, type ContactValues } from "@/lib/contact"

/*
 * POST /api/contact: the contact form on the home page.
 *
 * How to configure (Formspree):
 * 1. Create a free account at https://formspree.io and a new form; set its email to mejri.seyf@gmail.com.
 * 2. Copy the form endpoint (https://formspree.io/f/xxxxxxx) or just its ID (xxxxxxx).
 * 3. Put it in .env.local as FORMSPREE_ENDPOINT=... (see .env.example) and in your host's environment
 *    variables when deploying, then restart the server.
 * 4. In the form's Settings, turn reCAPTCHA off: messages are sent from this server, not a browser
 *    form, so Formspree can't show a captcha and would reject them (403).
 * Messages arrive by email with Reply-To set to the visitor, so you can answer directly.
 *
 * Without configuration the route answers 503 and the form offers a prefilled email instead. The
 * message body is never logged.
 */

const MAX_BODY_BYTES = 20_000

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "")

/**
 * Reads the request body as text, stopping as soon as it exceeds `max` bytes (returns null then).
 * Counting bytes while streaming means an oversized body is never fully buffered in memory.
 */
async function readCapped(request: Request, max: number): Promise<string | null> {
  if (!request.body) return ""
  const reader = request.body.getReader()
  const chunks: Uint8Array[] = []
  let total = 0
  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    total += value.byteLength
    if (total > max) {
      await reader.cancel().catch(() => {})
      return null
    }
    chunks.push(value)
  }
  const bytes = new Uint8Array(total)
  let offset = 0
  for (const c of chunks) {
    bytes.set(c, offset)
    offset += c.byteLength
  }
  return new TextDecoder().decode(bytes)
}

/** Accepts the full Formspree URL or just the form ID. */
function formspreeUrl(value: string) {
  const v = value.trim()
  return /^https?:\/\//.test(v) ? v : `https://formspree.io/f/${v}`
}

async function forward(endpoint: string, { name, email, message }: ContactValues) {
  return fetch(formspreeUrl(endpoint), {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      name,
      email,
      _replyto: email,
      _subject: `New message from ${name} (portfolio)`,
      message,
    }),
    signal: AbortSignal.timeout(10_000),
  })
}

export async function POST(request: Request) {
  // Fast reject when the client declares a large body; the real cap is enforced while reading below
  // (Content-Length can be missing, e.g. chunked uploads, or simply wrong).
  const length = Number(request.headers.get("content-length") ?? 0)
  if (length > MAX_BODY_BYTES) {
    return Response.json({ ok: false, error: "too_large" }, { status: 413 })
  }

  const raw = await readCapped(request, MAX_BODY_BYTES)
  if (raw === null) {
    return Response.json({ ok: false, error: "too_large" }, { status: 413 })
  }

  let input: unknown
  try {
    input = JSON.parse(raw)
  } catch {
    return Response.json({ ok: false, error: "invalid_json" }, { status: 400 })
  }
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return Response.json({ ok: false, error: "invalid_json" }, { status: 400 })
  }

  const body = input as Record<string, unknown>

  // Honeypot: real visitors never see this field. Pretend it worked so bots move on.
  if (str(body[HONEYPOT])) {
    return Response.json({ ok: true })
  }

  const data: ContactValues = { name: str(body.name), email: str(body.email), message: str(body.message) }
  const errors = checkAll(data)
  if (Object.keys(errors).length > 0) {
    return Response.json({ ok: false, error: "invalid", errors }, { status: 422 })
  }

  const endpoint = process.env.FORMSPREE_ENDPOINT
  if (!endpoint) {
    return Response.json({ ok: false, configured: false }, { status: 503 })
  }

  try {
    const res = await forward(endpoint, data)
    if (!res.ok) {
      // Log why Formspree refused (status and its error codes only, never the message or address).
      let detail = ""
      try {
        const j = (await res.json()) as { errors?: { code?: string; message?: string }[] }
        detail = (j.errors ?? []).map((e) => e.code ?? e.message).join(", ")
      } catch {
        // Non-JSON error page.
      }
      const hint = res.status === 403 ? " (turn reCAPTCHA off in the form settings)" : res.status === 404 ? " (check FORMSPREE_ENDPOINT)" : ""
      console.error(`contact: Formspree answered ${res.status}${detail ? ` [${detail}]` : ""}${hint}`)
    }
    return Response.json({ ok: res.ok }, { status: res.ok ? 200 : 502 })
  } catch (err) {
    // Log only the failure type, never the visitor's message or address.
    console.error("contact: forwarding failed", err instanceof Error ? err.name : "unknown error")
    return Response.json({ ok: false, error: "upstream" }, { status: 502 })
  }
}
