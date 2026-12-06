/**
 * Cloudflare Worker — contact-form email sender (Cloudflare Email Service)
 *
 * Receives JSON from the static contact page (contact/index.html → `data-endpoint`):
 *   { name, email, subject, message }  (+ `_gotcha` honeypot)
 * and sends an email via Cloudflare Email Service using the `EMAIL` binding
 * (env.EMAIL.send() — no API token in code; see wrangler.jsonc).
 *
 * Senior-level production notes:
 *  - Only valid POST requests are processed (OPTIONS preflight + CORS allowlist).
 *  - Strict input validation + sanitization; header-injection-safe fields.
 *  - Spam protection: honeypot + Cloudflare Rate Limiting binding (RATE_LIMITER)
 *    when configured, plus input bounds. No database. No captcha secret in code.
 *  - Success is returned ONLY after env.EMAIL.send() resolves. No fake success.
 *  - Visitor email is included in the body AND set as Reply-To when supported.
 *
 * CLOUDFLARE EMAIL SERVICE (verify against your pinned Wrangler + dashboard):
 *  - Unless on Workers Paid, you can send ONLY to *verified destination addresses*.
 *    `CONTACT_TO` (abhishekshjadhav13@gmail.com) must be verified in your account.
 *  - `CONTACT_FROM` must be on a sender domain verified for Email Sending
 *    (noreply@0xabhi13.bond on 0xabhi13.bond).
 *  - Binding name `EMAIL`; no API token required for the binding.
 */

// ----------------------------------------------------------------------------
// Types
// ----------------------------------------------------------------------------

/** Cloudflare Email Sending binding shape used here. */
export interface EmailBinding {
  send(message: EmailMessage): Promise<{ messageId: string }>;
}

export interface EmailMessage {
  to: string;
  from: string;
  subject: string;
  text?: string;
  html?: string;
  /** Reply-To; included only when supported by your Cloudflare Email Service. */
  replyTo?: string;
}

/** Cloudflare Rate Limiting API binding (optional; https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/). */
export interface RateLimitBinding {
  limit(options: { key: string }): Promise<{ success: boolean }>;
}

export interface Env {
  /** Cloudflare Email Sending binding (wrangler `send_email` name `EMAIL`). */
  EMAIL: EmailBinding;
  /** Delivery inbox. MUST be a verified destination address (or Workers Paid). */
  CONTACT_TO?: string;
  /** Verified sender address on a domain verified for Email Sending. */
  CONTACT_FROM?: string;
  /** Comma-separated allowed origins for CORS. "*" disables restriction. */
  ALLOWED_ORIGINS?: string;
  /** Optional Cloudflare Rate Limiting binding. */
  RATE_LIMITER?: RateLimitBinding;
  /** Max requests per `RATE_LIMIT_PERIOD_SECONDS` per IP when using fallback. */
  RATE_LIMIT_MAX?: string;
}

// ----------------------------------------------------------------------------
// Constants
// ----------------------------------------------------------------------------

const DEFAULT_TO = "abhishekshjadhav13@gmail.com";   // verified destination Gmail
const DEFAULT_FROM = "noreply@0xabhi13.bond";        // verified sender domain 0xabhi13.bond
const DEFAULT_ORIGIN = "https://contact.0xabhi13.bond";

const MAX = { name: 80, email: 120, subject: 120, message: 2000 };

// Single-line header fields must not allow CR/LF (email header injection).
const HEADER_SAFE_RE = /[\r\n]/g;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// ----------------------------------------------------------------------------
// Helpers
// ----------------------------------------------------------------------------

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Strip CR/LF + trim — for values placed in email headers. */
function headerSafe(s: string): string {
  return s.replace(HEADER_SAFE_RE, " ").trim();
}

function corsHeaders(origin: string | null, env: Env): Record<string, string> {
  const allowed = (env.ALLOWED_ORIGINS || DEFAULT_ORIGIN).trim();
  let allowOrigin = DEFAULT_ORIGIN;
  if (allowed === "*") {
    allowOrigin = "*";
  } else {
    const list = allowed.split(",").map((o) => o.trim()).filter(Boolean);
    // Reflect origin only if explicitly allowed; never echo arbitrary origins.
    allowOrigin = origin && list.includes(origin) ? origin : (list[0] || DEFAULT_ORIGIN);
  }
  return {
    "Access-Control-Allow-Origin": allowOrigin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}

function json(body: unknown, status: number, headers: Record<string, string>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", ...headers },
  });
}

// ----------------------------------------------------------------------------
// Rate limiting
// ----------------------------------------------------------------------------

// Lightweight in-isolate fallback (NOT a substitute for Cloudflare Rate Limiting
// across instances; used only when no RATE_LIMITER binding is configured).
const memoryBuckets = new Map<string, { count: number; resetAt: number }>();

async function rateLimited(request: Request, env: Env): Promise<boolean> {
  const ip =
    request.headers.get("CF-Connecting-IP") ||
    request.headers.get("X-Forwarded-For")?.split(",")[0]?.trim() ||
    "unknown";

  // Preferred: Cloudflare Rate Limiting API binding.
  if (env.RATE_LIMITER) {
    try {
      const { success } = await env.RATE_LIMITER.limit({ key: ip });
      return success;
    } catch {
      // If the limiter errors, fall through to in-memory check (fail-open on infra, not on spam).
    }
  }

  // Fallback in-memory limiter (per isolate). Conservative default.
  const max = Number(env.RATE_LIMIT_MAX ?? "5");
  const periodMs = 60_000; // 1 minute window
  const now = Date.now();
  const key = ip;
  const bucket = memoryBuckets.get(key);
  if (!bucket || now >= bucket.resetAt) {
    memoryBuckets.set(key, { count: 1, resetAt: now + periodMs });
    return true;
  }
  if (bucket.count >= max) return false;
  bucket.count += 1;
  return true;
}

// ----------------------------------------------------------------------------
// Validation
// ----------------------------------------------------------------------------

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

// ----------------------------------------------------------------------------
// Email sending
// ----------------------------------------------------------------------------

async function sendEmail(env: Env, base: Omit<EmailMessage, "replyTo">, replyTo: string): Promise<{ messageId: string }> {
  // Try with Reply-To if supported; if the provider rejects unknown `replyTo`,
  // retry once without it. Visitor email is ALWAYS present in the body anyway.
  try {
    return await env.EMAIL.send({ ...base, replyTo });
  } catch (errWithReplyTo) {
    try {
      return await env.EMAIL.send(base);
    } catch {
      // Re-throw original failure if retry also fails.
      throw errWithReplyTo;
    }
  }
}

// ----------------------------------------------------------------------------
// Worker
// ----------------------------------------------------------------------------

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const origin = request.headers.get("Origin");
    const cors = corsHeaders(origin, env);

    // CORS preflight
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: cors });
    }

    // Only POST is processed
    if (request.method !== "POST") {
      return json({ ok: false, error: "Method not allowed. Use POST." }, 405, { ...cors, Allow: "POST, OPTIONS" });
    }

    // Rate limiting / spam protection
    if (!(await rateLimited(request, env))) {
      return json({ ok: false, error: "Too many requests. Please try again later." }, 429, { ...cors, "Retry-After": "60" });
    }

    // Parse + validate body is a JSON object
    let raw: unknown;
    try {
      raw = await request.json();
    } catch {
      return json({ ok: false, error: "Invalid JSON body." }, 400, cors);
    }
    if (!isPlainObject(raw)) {
      return json({ ok: false, error: "Invalid JSON body." }, 400, cors);
    }
    const data = raw;

    // Honeypot — silently accept + drop bot submissions (no email sent)
    if (typeof data._gotcha === "string" && data._gotcha.trim() !== "") {
      return json({ ok: true, dropped: true }, 200, cors);
    }

    // Safe string extraction + normalization
    const name = headerSafe(String(data.name ?? ""));
    const email = headerSafe(String(data.email ?? ""));
    const subject = headerSafe(String(data.subject ?? "General enquiry")) || "General enquiry";
    const message = String(data.message ?? "").replace(/\r\n/g, "\n").trim();

    // Validation (no prototype pollution concerns — we never merge user keys)
    if (name.length < 2 || name.length > MAX.name) {
      return json({ ok: false, error: "Invalid name." }, 400, cors);
    }
    if (!email || email.length > MAX.email || !EMAIL_RE.test(email)) {
      return json({ ok: false, error: "Invalid email." }, 400, cors);
    }
    if (subject.length > MAX.subject) {
      return json({ ok: false, error: "Invalid subject." }, 400, cors);
    }
    if (message.length < 10 || message.length > MAX.message) {
      return json({ ok: false, error: "Invalid message length." }, 400, cors);
    }

    // Destination + sender (server-side only; never trust client for these)
    const to = headerSafe(env.CONTACT_TO || DEFAULT_TO);
    const from = headerSafe(env.CONTACT_FROM || DEFAULT_FROM);

    const fullSubject = headerSafe(`Contact form: ${subject} — ${name}`);
    const text =
      `New message from your portfolio contact form\n\n` +
      `Name: ${name}\n` +
      `Email: ${email}\n` +
      `Subject: ${subject}\n\n` +
      `${message}\n` +
      `\n---\nReply-To: ${email}\n`;
    const html =
      `<h2>New message from your portfolio contact form</h2>` +
      `<p><b>Name:</b> ${esc(name)}</p>` +
      `<p><b>Email:</b> <a href="mailto:${esc(email)}">${esc(email)}</a></p>` +
      `<p><b>Subject:</b> ${esc(subject)}</p>` +
      `<hr><p style="white-space:pre-wrap">${esc(message)}</p>` +
      `<hr><p style="color:#666;font-size:12px">Reply-To: ${esc(email)}</p>`;

    const base: Omit<EmailMessage, "replyTo"> = { to, from, subject: fullSubject, text, html };

    // Send via Cloudflare Email Service; success ONLY after send resolves.
    try {
      const response = await sendEmail(env, base, email);
      return json({ ok: true, messageId: response.messageId }, 200, cors);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Unknown error";
      // Do NOT claim success. Surface clear failure; nothing else is sent.
      return json({ ok: false, error: `Email send failed: ${msg}` }, 502, cors);
    }
  },
};
