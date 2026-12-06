# contact-worker — Cloudflare Email Service backend for the contact form

Turns the **static** contact page (`../contact/index.html`) into a **real sender**.
The contact page POSTs JSON; this Cloudflare Worker validates + sanitizes it and
sends an email with **Cloudflare Email Service** via `env.EMAIL.send()`
(**no API token in code**). Returns success **only** after `env.EMAIL.send()`
resolves — no fake delivery, no database.

## Wire-up
```
contact/index.html  ──POST JSON {name,email,subject,message}──▶  contact-worker (env.EMAIL.send)  ──▶  abhishekshjadhav13@gmail.com
```

## Configuration (this task)
| Setting | Value |
|---|---|
| Domain | `0xabhi13.bond` |
| Contact page origin | `https://contact.0xabhi13.bond` |
| `CONTACT_TO` | `abhishekshjadhav13@gmail.com` (verified destination Gmail) |
| `CONTACT_FROM` | `noreply@0xabhi13.bond` (verified sender on `0xabhi13.bond`) |
| Binding | `EMAIL` |
| `ALLOWED_ORIGINS` | `https://contact.0xabhi13.bond` |
| Recipient env var | `CONTACT_TO` · Sender env var | `CONTACT_FROM` |

## Run (Windows CMD)
```cmd
cd contact-worker
npm install
npm run types
npm run dev
```
Deploy:
```cmd
npm run deploy
```
> **Can't run these here.** This environment has no Node.js / npm / Wrangler and no
> Cloudflare auth. You must run them where Node + Wrangler are installed and a
> Cloudflare account is connected.

## Cloudflare Dashboard steps (manual)
1. **Workers & Pages → Create → Worker.** Deploy, then note your Worker URL
   (`https://contact-form-worker.<YOUR-ACCOUNT-SUBDOMAIN>.workers.dev`).
2. **Connect to Email Service / Email Sending.** Add an `EMAIL` binding named
   `EMAIL` (matches `wrangler.jsonc` + code).
3. **Verify sender domain `0xabhi13.bond`** for Email Sending; confirm
   `noreply@0xabhi13.bond` can send.
4. **Verify destination** `abhishekshjadhav13@gmail.com` (send + click verification).
   On a **non-paid** plan you can only send to *verified destination addresses*;
   **Workers Paid** removes that limit.
5. Confirm `send_email` key for your Wrangler version; `npm run types`; `npm run dev`.
6. Set `CONTACT_TO`, `CONTACT_FROM`, `ALLOWED_ORIGINS` (vars; no secrets in code;
   `npx wrangler secret put NAME` for secrets). Keep `ALLOWED_ORIGINS` =
   `https://contact.0xabhi13.bond`.
7. Point the form `data-endpoint` at the deployed Worker URL (below).
8. (Optional spam) Enable **Cloudflare Rate Limiting** binding `RATE_LIMITER`
   (`ratelimits` in `wrangler.jsonc`); Worker falls back to honeypot + in-memory limit.

## Point the contact form at it
In `../contact/index.html`, set on `<form id="contactForm">`:
```html
data-endpoint="https://contact-form-worker.<YOUR-ACCOUNT-SUBDOMAIN>.workers.dev"
```
(or `window.CONTACT_ENDPOINT`). **Replace `<YOUR-ACCOUNT-SUBDOMAIN>` with your real
account subdomain** — it's not knowable until `npm run deploy`. The page `POST`s
JSON `{name,email,subject,message}`, shows success **only on HTTP 2xx + `{ok:true}`**,
and otherwise shows an error + `mailto` fallback. No endpoint → `mailto` fallback.

## Backend guarantees
- Only `POST` processed; `OPTIONS` CORS preflight; CORS allowlist (no wildcard prod).
- Strict validation + sanitization; header-injection-safe; no `__proto__` merging.
- Honeypot `_gotcha` dropped; rate limiting (Cloudflare `RATE_LIMITER` + fallback) → `429`.
- `env.EMAIL.send()`; success only after send; `502` on failure; `400` invalid; `405`.
- Visitor email in body + **Reply-To** when supported; nothing stored; no DB; no secrets.

## Request / response
- `POST {name,email,subject,message}` (+`_gotcha`).
- `200 {ok:true,messageId}`; honeypot `200 {ok:true,dropped:true}`; `400`; `429`; `405`; `502`.

## Honesty
No claim of real delivery until you run `npm run deploy` **and** send a real test.
Cloudflare `send_email` schema, `replyTo` support, and Rate Limiting wrangler key
must be verified against your pinned Wrangler + dashboard.
