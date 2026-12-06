import { useState } from 'react'
import { Send, RotateCcw, CheckCircle, AlertCircle } from 'lucide-react'
import { CONTACT_ENDPOINT, CONTACT_EMAIL } from '../contactConfig'

const SUBJECTS = [
  'General enquiry',
  'Internship / Job opportunity',
  'Collaboration / Project',
  'Freelance work',
  'Feedback on portfolio',
  'Other',
]

const MAX = { name: 80, email: 120, subject: 120, message: 2000 }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Separate contact form. POSTs JSON {name,email,subject,message,_gotcha} to the
// Cloudflare contact-worker; success ONLY on HTTP 2xx + { ok: true }.
export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', subject: SUBJECTS[0], message: '', _gotcha: '' })
  const [submitting, setSubmitting] = useState(false)
  const [status, setStatus] = useState(null) // { type: 'ok'|'err', text }
  const [errors, setErrors] = useState({})

  const mailtoFallback = `mailto:${CONTACT_EMAIL}`

  function validate(f) {
    const e = {}
    if (!f.name || f.name.trim().length < 2) e.name = 'Name is required (min 2 characters).'
    else if (f.name.length > MAX.name) e.name = `Name too long (max ${MAX.name}).`
    if (!f.email || !EMAIL_RE.test(f.email.trim())) e.email = 'A valid email is required.'
    else if (f.email.length > MAX.email) e.email = `Email too long (max ${MAX.email}).`
    if (!f.subject || !f.subject.trim()) e.subject = 'Subject is required.'
    else if (f.subject.length > MAX.subject) e.subject = `Subject too long (max ${MAX.subject}).`
    if (!f.message || f.message.trim().length < 1) e.message = 'Message is required.'
    else if (f.message.length > MAX.message) e.message = `Message too long (max ${MAX.message}).`
    return e
  }

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  async function onSubmit(e) {
    e.preventDefault()
    if (submitting) return

    const errs = validate(form)
    setErrors(errs)
    if (Object.keys(errs).length > 0) {
      setStatus({ type: 'err', text: 'Please fix the highlighted fields and try again.' })
      return
    }

    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
      _gotcha: form._gotcha || '',
    }

    // No endpoint -> native mailto fallback.
    if (!CONTACT_ENDPOINT) {
      window.location.href = `${mailtoFallback}?subject=${encodeURIComponent(payload.subject)}&body=${encodeURIComponent(payload.message)}`
      return
    }

    setSubmitting(true)
    setStatus(null)
    try {
      const res = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        credentials: 'omit',
        body: JSON.stringify(payload),
      })
      let body = null
      try { body = await res.json() } catch { body = null }

      if (res.ok && body && body.ok === true) {
        setStatus({ type: 'ok', text: "✓ Message sent. Thanks — I'll get back to you!" })
        setForm({ name: '', email: '', subject: SUBJECTS[0], message: '', _gotcha: '' })
      } else {
        const msg = (body && (body.error || body.message)) || `Request failed (${res.status}).`
        setStatus({ type: 'err', text: `${msg} You can email ${CONTACT_EMAIL} directly.` })
      }
    } catch {
      setStatus({ type: 'err', text: `Network error — your message wasn't sent. You can email ${CONTACT_EMAIL} directly.` })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form
      className="contact-form contact-worker-form"
      onSubmit={onSubmit}
      noValidate
      data-endpoint={CONTACT_ENDPOINT}
      action={mailtoFallback}
      method="POST"
      encType="text/plain"
      aria-describedby="formStatus"
    >
      {/* honeypot */}
      <div className="hp" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0, pointerEvents: 'none' }}>
        <label>Leave this field empty<input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" value={form._gotcha} onChange={(e) => update('_gotcha', e.target.value)} /></label>
      </div>

      <div className="contact-form-grid">
        <div className="contact-field">
          <label htmlFor="cf-name">Name <span aria-hidden="true">*</span></label>
          <input id="cf-name" name="name" type="text" placeholder="Your name" required minLength={2} maxLength={MAX.name} autoComplete="name" aria-invalid={!!errors.name} value={form.name} onChange={(e) => update('name', e.target.value)} />
          {errors.name && <p className="field-error" role="alert">{errors.name}</p>}
        </div>
        <div className="contact-field">
          <label htmlFor="cf-email">Email <span aria-hidden="true">*</span></label>
          <input id="cf-email" name="email" type="email" placeholder="you@example.com" required maxLength={MAX.email} autoComplete="email" aria-invalid={!!errors.email} value={form.email} onChange={(e) => update('email', e.target.value)} />
          {errors.email && <p className="field-error" role="alert">{errors.email}</p>}
        </div>
      </div>

      <div className="contact-field">
        <label htmlFor="cf-subject">Subject</label>
        <select id="cf-subject" name="subject" value={form.subject} onChange={(e) => update('subject', e.target.value)}>
          {SUBJECTS.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <div className="contact-field">
        <div className="contact-field-head">
          <label htmlFor="cf-message">Message <span aria-hidden="true">*</span></label>
          <span className="char-count" aria-live="polite">{form.message.length} / {MAX.message}</span>
        </div>
        <textarea id="cf-message" name="message" placeholder="Tell me about your project, role, or just say hello…" required maxLength={MAX.message} aria-invalid={!!errors.message} value={form.message} onChange={(e) => update('message', e.target.value)} />
        {errors.message && <p className="field-error" role="alert">{errors.message}</p>}
      </div>

      <div id="formStatus" className={`form-status ${status ? `show ${status.type}` : ''}`} role="status" aria-live="polite">
        {status && <span>{status.type === 'ok' ? <CheckCircle size={15} /> : <AlertCircle size={15} />} {status.text}</span>}
      </div>

      <div className="contact-form-actions">
        <button type="submit" className="btn contact-primary-cta" disabled={submitting}>
          <Send size={15} /><span>{submitting ? 'Sending…' : 'Send message'}</span>
        </button>
        <button type="reset" className="btn contact-form-reset" onClick={() => { setForm({ name: '', email: '', subject: SUBJECTS[0], message: '', _gotcha: '' }); setErrors({}); setStatus(null) }}>
          <RotateCcw size={14} /> Reset
        </button>
      </div>

      <noscript><p className="field-error">JavaScript is off — the form will still open your email app. Or email {CONTACT_EMAIL} directly.</p></noscript>
    </form>
  )
}
