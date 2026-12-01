# krisenigma.com

Personal site of **Kris Escobar / KrisEnigma**: one landing that forks into a
creator side (`/creator/`) and a professional side (`/pro/`), in Spanish (default)
and English (`/en/…`).

Static [Astro](https://astro.build) + Tailwind, served by **Cloudflare Workers
static assets** (`wrangler.jsonc`). The contact form posts to a separate Worker
mailer (`functions/contact-resend.js`) that sends through Resend.

## Scripts

| Command | What it does |
| --- | --- |
| `pnpm dev` | Dev server on <http://localhost:4500> (also on the LAN, e.g. `pc.lan`) |
| `pnpm build` | `astro check` + production build into `dist/` |
| `pnpm preview` | Serve `dist/` locally |
| `pnpm test` | Mailer unit tests (`node:test`) + Playwright browser tests |
| `pnpm og` | Regenerate social cards (`public/og/*.jpg`) and app icons (`public/icons/`) |

First time with the browser tests: `pnpm exec playwright install chromium`.

## Layout

```
src/
  data/person.ts        identity, email, social links (single source of truth)
  i18n/ui.ts            every UI string, es + en
  i18n/utils.ts         locale helpers (paths always end in "/")
  layouts/Layout.astro  <head>, language preference, atmosphere, header
  components/pages/     one component per page, rendered by src/pages/{,en/}*.astro
  components/Signal.astro  console greeting + Konami code easter egg
public/
  _headers, _redirects  security headers, cache rules, redirects (Cloudflare)
  contact.js            contact form behaviour
  .well-known/security.txt, humans.txt, robots.txt, site.webmanifest
functions/contact-resend.js   mailer Worker (deployed on its own)
scripts/generate-og.mjs       social card / icon generator
tests/                        *.test.mjs = unit, *.spec.ts = Playwright
```

## Language handling

- Spanish lives at `/`, English at `/en/`. Each page declares both via `hreflang`.
- The ES/EN toggle stores an explicit preference (`ke-lang-pref`) that later visits honour.
- Without a preference, only a first visit to `/` from a non-Spanish browser moves to `/en/`.
  Shared deep links always open in their own language, and crawlers are never redirected.

## Mailer Worker

`functions/contact-resend.js` is deployed separately as `mailer.krisenigma.workers.dev`.

- Secret: `RESEND_API_KEY` (`wrangler secret put RESEND_API_KEY`).
- Optional var `CONTACT_TO` (defaults to `kris@krisenigma.com`).
- Optional rate-limit binding `CONTACT_RATE_LIMIT` (Workers Rate Limiting API).
- Only `krisenigma.com` (and localhost / `*.lan` for development) may post to it.

It answers with a machine-readable `code` (`required`, `invalid_email`, `too_fast`,
`rate_limited`, `server`), and the page shows its own localized message for it.

## Deploy

Cloudflare builds on every push to `main` (`pnpm build`, output `dist/`).
GitHub Actions (`.github/workflows/deploy.yml`) runs the checks and tests as CI.
