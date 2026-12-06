// Contact wiring — homepage <-> separate contact page + Cloudflare contact-worker.
// Homepage and contact page are distinct (and in production, separate domains).
export const HOMEPAGE_URL = import.meta.env.VITE_HOMEPAGE_URL || 'https://0xabhi13.bond/'
// Separate contact page. In this app it's the /contact route; in production it's https://contact.0xabhi13.bond/
export const CONTACT_URL = import.meta.env.VITE_CONTACT_URL || 'https://contact.0xabhi13.bond/'
// Local route inside this app (used when you want same-origin /contact):
export const CONTACT_ROUTE = '/contact'
// Cloudflare contact-worker (Cloudflare Email Service `env.EMAIL.send()`); not a secret.
export const CONTACT_ENDPOINT =
  import.meta.env.VITE_CONTACT_ENDPOINT || 'https://contact-form-worker.abhishekshjadhav13.workers.dev'
// Public contact address (profile.email overrides in-app; this is the mailto fallback).
export const CONTACT_EMAIL = import.meta.env.VITE_CONTACT_EMAIL || 'contact@0xabhi13.bond'
