# Analytics

PostHog (US cloud, `us.posthog.com` / ingest `https://us.i.posthog.com`). No Vercel Analytics or Speed Insights.

Nothing in this repo creates insights, funnels, or dashboards in PostHog.

## When events are sent

Events go to the production PostHog project only when **both** are true:

1. `NEXT_PUBLIC_POSTHOG_KEY` is set
2. The runtime is production: `NEXT_PUBLIC_VERCEL_ENV` or `VERCEL_ENV` is `production`, **or** the page host is `www.felipemaffezzolli.com`

Preview deployments, localhost, and builds without a key never call `posthog.init` and never send events.

Init options (production only): `capture_pageview: "history_change"` (first view and pathname changes; query-string-only changes are not recaptured — first-touch UTM/referrer lives in `origem`), `capture_pageleave: true`, autocapture off, no session replay, `persistence: "memory"`, `person_profiles: "identified_only"`.

## Verifying a preview (no events to production)

Add `?analytics_debug=1` to the URL (for example `/mentoria?analytics_debug=1`) and open the browser console.

- On load you should see `[analytics] init skipped: not production`
- Form actions log `[analytics] <event> {…}` and are **not** sent to PostHog

## Mentoria Aplicação events

Client-side only. No PII: never name, email, phone, company, site, revenue, or free text.

| Event | When | Properties |
| --- | --- | --- |
| `$pageview` | Visit `/mentoria` (SDK, pathname) | PostHog defaults |
| `mentoria_apply_opened` | Aplicação dialog opened | `formato` |
| `mentoria_apply_submitted` | `submit` event (native HTML validation passed) | `formato` |
| `mentoria_apply_succeeded` | Confirmation UI (`status: "sent"`) | `formato` |
| `mentoria_apply_failed` | Server validation error or every channel failed | `formato`, `reason` |

`formato` is a known Formato name (`Sessão de Fronteira`, `Programa 90 dias`, `Advisory`) or `Não informado`.

`reason` is only on failed events: `invalid` (server returned field errors) or `channel` (email, Slack, and Attio all failed).

`mentoria_apply_succeeded` is the confirmation the visitor sees. It is **not** a guarantee that a channel delivered. Honeypot and BotID also return `sent` so bots learn nothing; those discards look like success in the funnel. A delivery signal on the client would leak that filter.

Native `required` / `type="email"` / `minLength` can block `submit` before the handler runs. Those attempts do not fire `submitted` or `failed`; they count as drop-off before submit. `reason=invalid` is only for Aplicações that reached `aplicar`.

### Funnel

`/mentoria` `$pageview` → `mentoria_apply_opened` → `mentoria_apply_submitted` → `mentoria_apply_succeeded`

Build this funnel in the PostHog UI after merge. Do not create it from this repository.
