export const DEFAULT_POSTHOG_HOST = "https://us.i.posthog.com";
export const PRODUCTION_HOST = "www.felipemaffezzolli.com";
export const ANALYTICS_DEBUG_PARAM = "analytics_debug";

export type PostHogInitOptions = {
  api_host: string;
  capture_pageview: "history_change";
  capture_pageleave: true;
  autocapture: false;
  disable_session_recording: true;
  person_profiles: "identified_only";
  persistence: "localStorage";
};

/** `sendBeacon` survives the page unload that follows a download or outbound click. */
export type CaptureOptions = { transport?: "sendBeacon" | "fetch" };

export type PostHogClient = {
  __loaded?: boolean;
  init: (key: string, options: PostHogInitOptions) => unknown;
  capture: (event: string, properties?: Record<string, string>, options?: CaptureOptions) => unknown;
};

function present(value: string | undefined | null): string | undefined {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
}

type CaptureEnv = {
  vercelEnv?: string | null;
  hostname?: string | null;
  search?: string | null;
  log?: typeof console.info;
};

function resolveEnv(env?: CaptureEnv): {
  vercelEnv?: string;
  hostname?: string;
  search: string;
  log: typeof console.info;
} {
  if (env) {
    return {
      vercelEnv: present(env.vercelEnv),
      hostname: present(env.hostname),
      search: env.search ?? "",
      log: env.log ?? console.info,
    };
  }
  return {
    vercelEnv: present(process.env.NEXT_PUBLIC_VERCEL_ENV) ?? present(process.env.VERCEL_ENV),
    hostname: typeof window === "undefined" ? undefined : window.location.hostname,
    search: typeof window === "undefined" ? "" : window.location.search,
    log: console.info,
  };
}

/** Production Vercel env, or the canonical www host. Preview and localhost are off. */
export function shouldCapturePostHog(vercelEnv?: string | null, hostname?: string | null): boolean {
  return present(vercelEnv) === "production" || present(hostname) === PRODUCTION_HOST;
}

export function isAnalyticsDebug(search: string = ""): boolean {
  return new URLSearchParams(search).has(ANALYTICS_DEBUG_PARAM);
}

export function posthogInitOptions(host?: string | null): PostHogInitOptions {
  return {
    api_host: present(host) ?? DEFAULT_POSTHOG_HOST,
    // Pathname only (`history_change` → { path: true }). Query/UTM changes are not extra pageviews.
    capture_pageview: "history_change",
    capture_pageleave: true,
    autocapture: false,
    disable_session_recording: true,
    person_profiles: "identified_only",
    persistence: "localStorage",
  };
}

export function initPostHog(
  client: Pick<PostHogClient, "init">,
  key: string | undefined,
  host?: string | null,
  env?: CaptureEnv,
): boolean {
  const runtime = resolveEnv(env);
  if (!shouldCapturePostHog(runtime.vercelEnv, runtime.hostname)) {
    if (isAnalyticsDebug(runtime.search)) runtime.log("[analytics] init skipped: not production");
    return false;
  }

  const token = present(key);
  if (!token) return false;

  client.init(token, posthogInitOptions(host));
  return true;
}

/** No-op when PostHog is off. On preview/localhost, `?analytics_debug=1` logs instead of sending. */
export function captureEvent(
  client: Pick<PostHogClient, "__loaded" | "capture">,
  event: string,
  properties?: Record<string, string>,
  env?: CaptureEnv,
  options?: CaptureOptions,
): void {
  const runtime = resolveEnv(env);
  if (shouldCapturePostHog(runtime.vercelEnv, runtime.hostname)) {
    if (client.__loaded) client.capture(event, properties, options);
    return;
  }

  if (isAnalyticsDebug(runtime.search)) {
    runtime.log("[analytics]", event, properties ?? {});
  }
}
