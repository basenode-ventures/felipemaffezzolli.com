import * as Sentry from "@sentry/nextjs";
import { initBotId } from "botid/client/core";
import posthog from "posthog-js";
import { rememberOrigem } from "@/lib/origem";
import { sampleRate } from "@/lib/sample-rate";

const dsn = process.env.NEXT_PUBLIC_SENTRY_DSN;
const isProduction = process.env.NODE_ENV === "production";
const replayEnabled = process.env.NEXT_PUBLIC_SENTRY_REPLAYS_ENABLED === "true";

Sentry.init({
  dsn,
  enabled: Boolean(dsn),
  environment:
    process.env.NEXT_PUBLIC_SENTRY_ENVIRONMENT ??
    process.env.NEXT_PUBLIC_VERCEL_ENV ??
    process.env.NODE_ENV,
  sendDefaultPii: false,
  tracesSampleRate: sampleRate(
    process.env.NEXT_PUBLIC_SENTRY_TRACES_SAMPLE_RATE,
    isProduction ? 0.2 : 1.0,
  ),
  integrations: replayEnabled
    ? [
        Sentry.replayIntegration({
          maskAllText: true,
          maskAllInputs: true,
          blockAllMedia: true,
        }),
      ]
    : [],
  replaysSessionSampleRate: replayEnabled
    ? sampleRate(process.env.NEXT_PUBLIC_SENTRY_REPLAYS_SESSION_SAMPLE_RATE, 0)
    : 0,
  replaysOnErrorSampleRate: replayEnabled
    ? sampleRate(process.env.NEXT_PUBLIC_SENTRY_REPLAYS_ON_ERROR_SAMPLE_RATE, 1.0)
    : 0,
});

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;

const posthogKey = process.env.NEXT_PUBLIC_POSTHOG_KEY;
if (posthogKey) {
  posthog.init(posthogKey, {
    api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "https://us.i.posthog.com",
    capture_pageview: false,
    capture_pageleave: true,
    autocapture: false,
    disable_session_recording: true,
    person_profiles: "identified_only",
    persistence: "memory",
  });
}

// The Mentoria Aplicação is a server action posted from /mentoria.
// BotID's script is served only on Vercel; elsewhere it breaks the request.
if (process.env.NEXT_PUBLIC_VERCEL_ENV) initBotId({ protect: [{ path: "/mentoria", method: "POST" }] });
rememberOrigem();
