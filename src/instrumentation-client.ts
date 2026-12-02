import * as Sentry from "@sentry/nextjs";
import posthog from "posthog-js";
import { initPostHog } from "@/lib/posthog";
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

initPostHog(
  posthog,
  process.env.NEXT_PUBLIC_POSTHOG_KEY,
  process.env.NEXT_PUBLIC_POSTHOG_HOST,
);
