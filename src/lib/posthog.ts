export const DEFAULT_POSTHOG_HOST = "https://us.i.posthog.com";

export type PostHogInitOptions = {
  api_host: string;
  capture_pageview: "history_change";
  capture_pageleave: true;
  autocapture: false;
  disable_session_recording: true;
  person_profiles: "identified_only";
  persistence: "memory";
};

export type PostHogClient = {
  init: (key: string, options: PostHogInitOptions) => unknown;
};

function present(value: string | undefined | null): string | undefined {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
}

export function posthogInitOptions(
  host?: string | null,
): PostHogInitOptions {
  return {
    api_host: present(host) ?? DEFAULT_POSTHOG_HOST,
    capture_pageview: "history_change",
    capture_pageleave: true,
    autocapture: false,
    disable_session_recording: true,
    person_profiles: "identified_only",
    persistence: "memory",
  };
}

export function initPostHog(
  client: PostHogClient,
  key: string | undefined,
  host?: string | null,
): boolean {
  const token = present(key);
  if (!token) {
    return false;
  }

  client.init(token, posthogInitOptions(host));
  return true;
}
