# Felipe Maffezzolli

Personal site of Felipe Maffezzolli, empreendedor global: [www.felipemaffezzolli.com](https://www.felipemaffezzolli.com).

Portuguese UI with a cinematic home (manifesto, orbit, ventures), about and contact. Built with Next.js for Vercel. The canonical host is `www.felipemaffezzolli.com` (the apex redirects there).

## Deploy on Vercel

1. Import this repository in [Vercel](https://vercel.com/new).
2. Framework preset: **Next.js** (auto-detected). Leave build settings as default:
   - Build Command: `next build`
   - Output Directory: `.next`
   - Install Command: `npm install`
3. Optional public environment variables (see `.env.example`): `NEXT_PUBLIC_SENTRY_DSN`, `SENTRY_ORG`, `SENTRY_PROJECT`, `NEXT_PUBLIC_POSTHOG_KEY`, and `NEXT_PUBLIC_POSTHOG_HOST` (US ingest `https://us.i.posthog.com`, matching us.posthog.com). Leave them unset to disable Sentry and PostHog. Do not put private tokens in this project. PostHog captures only in production; preview and localhost never send. See [docs/analytics.md](docs/analytics.md).
4. Deploy.
5. In the project **Settings → Domains**, attach:
   - `felipemaffezzolli.com`
   - `www.felipemaffezzolli.com`
6. Point DNS at Vercel (A/CNAME as shown in the Domains UI). Prefer apex + `www`, with one redirecting to the other.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Local development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm test` | Unit tests (Vitest) |
| `npm run test:e2e` | End-to-end tests (Playwright; run `npm run build` first) |
| `npm run lint` | ESLint |

## Stack

- Next.js (App Router) + TypeScript
- Archivo (variable width) via `next/font`
- Vitest + Playwright
- Optional public env vars for Sentry and PostHog (see `.env.example`)

## Routes

| Path | Content |
| --- | --- |
| `/` | Home |
| `/sobre` | Bio + career timeline |
| `/contato` | Verified social links |
