import * as Sentry from "@sentry/nextjs";
import { sampleRate } from "./src/lib/sample-rate";

const dsn = process.env.SENTRY_DSN ?? process.env.NEXT_PUBLIC_SENTRY_DSN;
const isProduction = process.env.NODE_ENV === "production";

Sentry.init({
  dsn,
  enabled: Boolean(dsn),
  environment:
    process.env.SENTRY_ENVIRONMENT ??
    process.env.VERCEL_ENV ??
    process.env.NODE_ENV,
  sendDefaultPii: false,
  tracesSampleRate: sampleRate(
    process.env.SENTRY_TRACES_SAMPLE_RATE,
    isProduction ? 0.2 : 1.0,
  ),
});
