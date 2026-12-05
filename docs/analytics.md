# Analytics

PostHog (US cloud, `us.posthog.com` / ingest `https://us.i.posthog.com`). No Vercel Analytics or Speed Insights.

Nothing in this repo creates insights, funnels, or dashboards in PostHog.

## When events are sent

Events go to the production PostHog project only when **both** are true:

1. `NEXT_PUBLIC_POSTHOG_KEY` is set
2. The runtime is production: `NEXT_PUBLIC_VERCEL_ENV` or `VERCEL_ENV` is `production`, **or** the page host is `www.felipemaffezzolli.com`

Preview deployments, localhost, and builds without a key never call `posthog.init` and never send events.

Init options (production only): `capture_pageview: "history_change"` (first view and App Router navigations), `capture_pageleave: true`, autocapture off, no session replay, `persistence: "memory"`, `person_profiles: "identified_only"`.

## Verifying a preview (no events to production)

Add `?analytics_debug=1` to the URL (for example `/mentoria?analytics_debug=1`) and open the browser console.

- On load you should see `[analytics] init skipped: not production`
- Form actions log `[analytics] <event> {…}` and are **not** sent to PostHog

## Mentoria Aplicação events

Client-side only. No PII: never name, email, phone, company, site, revenue, or free text.

| Event | When | Properties |
| --- | --- | --- |
| `$pageview` | Visit `/mentoria` (SDK) | PostHog defaults |
| `mentoria_apply_opened` | Aplicação dialog opened | `formato` |
| `mentoria_apply_submitted` | Submit clicked | `formato` |
| `mentoria_apply_succeeded` | Server accepted and a channel delivered | `formato` |
| `mentoria_apply_failed` | Validation error or every channel failed | `formato`, `reason` |

`formato` is a known Formato name (`Sessão de Fronteira`, `Programa 90 dias`, `Advisory`) or `Não informado`.

`reason` is only on failed events: `invalid` (client saw validation errors) or `channel` (email, Slack, and Attio all failed).

### Funnel

`/mentoria` `$pageview` → `mentoria_apply_opened` → `mentoria_apply_submitted` → `mentoria_apply_succeeded`

Build this funnel in the PostHog UI after merge. Do not create it from this repository.
