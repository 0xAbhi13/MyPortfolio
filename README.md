# Portfolio (React + Vite) — exact clone, **your data**, fully local

A clean **React + Vite** reconstruction of `https://portfolio-2-8t8i.onrender.com/`
(same original CSS + class names + structure + behaviors) — now running on **your
own data with no backend**.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # -> dist/
npm run preview
```

## Your data — fully local static JSON (no backend)

Nothing is hardcoded. The app reads local JSON served from `public/`:

- `public/data/profile.json` → `GET /data/profile.json` → `{ "success": true, "data": { ... } }`
- `public/data/projects.json` → `GET /data/projects.json` → `{ "success": true, "data": [ ... ] }`
- `/project/:id` is resolved locally from `projects.json` by `_id` (or `id`).

**Edit `public/data/profile.json` / `public/data/projects.json` to change anything.**
Your images/files are served from `public/user-assets/...` (profile pic, resume,
certifications, project screenshots). Referenced via `/user-assets/...`.

### Where this data came from

Extracted from your own static portfolio at
`C:\Users\EDIUS X.30\Desktop\PROJECTS\HTML\PortFolio\js\data.js` (`profile`,
`projects`, `skills`, `certifications`, `education`, `experience`) and its
`assets/`. Copied `assets/profile`, `assets/resume`, `assets/certifications`,
`assets/projects` → `public/user-assets/...`. No data was invented; a raw copy
is kept at `public/data/original-data.json`, and unmapped fields are preserved.

Profile shown: **Abhishek Jadhav** ("Web Developer", `headline` = "Web Developer |
AWS & Cloudflare", BCA Baramati 2026, `contact@0xabhi13.bond`, GitHub
`@0xAbhi13`, LinkedIn `0xAbhi13`, resume `Abhishek_Jadhav_Resume.pdf`).
37 projects (7 main + 30 VEDA internship), 11 certifications, 5 skill categories.
`role` = "Web Developer"; empty `database` skills left empty; no
instagram/youtube/twitter added. See `src/api.js` `mapProfile`/`mapProject`
for the exact field mapping. Your original `skills` array is preserved as
`profile.skillsRaw`.

### Serving

`public/` is served at site root. `npm run dev` / `npm run preview` work. For a
static host, serve `dist/` with **SPA fallback** (`/project/:id` → `index.html`).

## What's reused vs reconstructed

- **Reused verbatim:** original `index-DzhaUNTu.css`, `_ext` fonts + devicons,
  original images, class names, content strings, data mapping, routes, behaviors
  (scroll reset, Lenis, scroll progress, marquees, rotating about box, cert
  modal, gallery, More Projects, …).
- **Reconstructed** readable React source in `src/` (reference ships minified
  build only). Faithful recreation, **not guaranteed byte-for-byte identical**.
- **Fixed known issues:** 3 `@font-face` → `/src/assets/Fonts/*` (404) removed,
  mirrored font CSS `.html`→`.css`, favicon type, missing assets restored.
- Original **hardcoded ANAGH** fallbacks (name/email/socials/instagram/youtube)
  were removed so your data isn't overridden.
- `devicon@latest` unpinned (as in original); pin for production.
- 3 **minor simplifications:** per-tech **skill icons render `</>`**, project-detail
  **tech pills omit per-tech icons**, navbar **logo** uses your favicon.
  Your **5-category** `skillsRaw` structure is preserved in JSON; the cloned UI
  renders the mapped 5-key `skills` object.

## Stack

React 19, react-router v7, framer-motion, Lenis, lucide-react, Vite.
(No backend; `axios` remains as an unused dependency.)


## Separate contact page + contact-worker (Cloudflare Email)

A **separate contact form** lives on its own page.

- **Frontend page:** `src/pages/ContactPage.jsx` (`/contact` locally; production `https://contact.0xabhi13.bond/`) + `src/components/ContactForm.jsx`.
- **Backend:** `contact-worker/` — Cloudflare Worker copied from `C:\Users\EDIUS X.30\Desktop\PROJECTS\HTML\portflio contact\contact-worker`. Cloudflare Email Service `env.EMAIL.send()`, `EMAIL` binding, `CONTACT_TO` `abhishekshjadhav13@gmail.com`, `CONTACT_FROM` `noreply@0xabhi13.bond`.
- **POST** `{name,email,subject,message,_gotcha}` JSON to `CONTACT_ENDPOINT` (`VITE_CONTACT_ENDPOINT`, default `https://contact-form-worker.abhishekshjadhav13.workers.dev`); success **only** HTTP 2xx + `{ok:true}`; `mailto` fallback + no-endpoint fallback; honeypot `_gotcha`; rate-limit; CORS.
- **Connected homepage <-> contact page:** `HOMEPAGE_URL` `https://0xabhi13.bond/`, `CONTACT_URL` `https://contact.0xabhi13.bond/` (`src/contactConfig.js`, `VITE_HOMEPAGE_URL`/`VITE_CONTACT_URL`). Homepage `#contact` `Send Direct Message` -> contact page; contact page back-links -> homepage; package.json `homepage`.
- `package.json homepage` `https://0xabhi13.bond`, `contact` `https://contact.0xabhi13.bond`.

### Deploy contact-worker
```cmd
cd contact-worker
npm install
npx wrangler login
npx wrangler deploy
```
`wrangler.jsonc` `ALLOWED_ORIGINS` = `https://0xabhi13.bond,https://contact.0xabhi13.bond`. Verify `EMAIL` binding + sender domain `0xabhi13.bond` + destination `abhishekshjadhav13@gmail.com`. Point `VITE_CONTACT_ENDPOINT` at your Worker URL. Production contact page `https://contact.0xabhi13.bond/` back-links homepage `https://0xabhi13.bond/`.

No real delivery is claimed until `npx wrangler deploy` + a real test.
