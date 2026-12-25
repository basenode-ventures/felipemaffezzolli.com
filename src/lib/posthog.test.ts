import { describe, expect, it, vi } from "vitest";
import {
  DEFAULT_POSTHOG_HOST,
  captureEvent,
  initPostHog,
  isAnalyticsDebug,
  posthogInitOptions,
  shouldCapturePostHog,
} from "./posthog";

const expectedOptions = {
  api_host: DEFAULT_POSTHOG_HOST,
  capture_pageview: "history_change",
  capture_pageleave: true,
  autocapture: false,
  disable_session_recording: true,
  person_profiles: "identified_only",
  persistence: "localStorage",
} as const;

const production = { vercelEnv: "production" as const };

describe("shouldCapturePostHog", () => {
  it("captures on the production Vercel env even off the canonical host", () => {
    expect(shouldCapturePostHog("production", "felipemaffezzollicom-git-preview.vercel.app")).toBe(true);
  });

  it("captures on the canonical host even without a production env", () => {
    expect(shouldCapturePostHog("preview", "www.felipemaffezzolli.com")).toBe(true);
    expect(shouldCapturePostHog(undefined, "www.felipemaffezzolli.com")).toBe(true);
  });

  it("does not capture on preview, localhost, or an empty env", () => {
    expect(shouldCapturePostHog("preview", "felipemaffezzollicom-git-preview.vercel.app")).toBe(false);
    expect(shouldCapturePostHog("development", "localhost")).toBe(false);
    expect(shouldCapturePostHog(undefined, "127.0.0.1")).toBe(false);
    expect(shouldCapturePostHog("  ", "localhost")).toBe(false);
  });
});

describe("isAnalyticsDebug", () => {
  it("is on when the query param is present", () => {
    expect(isAnalyticsDebug("?analytics_debug=1")).toBe(true);
    expect(isAnalyticsDebug("?utm_source=x&analytics_debug")).toBe(true);
    expect(isAnalyticsDebug("")).toBe(false);
    expect(isAnalyticsDebug("?utm_source=x")).toBe(false);
  });
});

describe("posthogInitOptions", () => {
  it("keeps cookieless, identified-only, no-autocapture settings and captures SPA pageviews", () => {
    expect(posthogInitOptions()).toEqual(expectedOptions);
    expect(posthogInitOptions("")).toEqual(expectedOptions);
    expect(posthogInitOptions("   ")).toEqual(expectedOptions);
  });

  it("uses a custom host when one is provided", () => {
    expect(posthogInitOptions("https://eu.i.posthog.com")).toEqual({
      ...expectedOptions,
      api_host: "https://eu.i.posthog.com",
    });
  });
});

describe("initPostHog", () => {
  it("does nothing when the key is missing or only whitespace", () => {
    const init = vi.fn();
    expect(initPostHog({ init }, undefined, undefined, production)).toBe(false);
    expect(initPostHog({ init }, "", undefined, production)).toBe(false);
    expect(initPostHog({ init }, "   ", undefined, production)).toBe(false);
    expect(init).not.toHaveBeenCalled();
  });

  it("does not initialize on preview or localhost even with a key", () => {
    const init = vi.fn();
    expect(initPostHog({ init }, "phc_test", undefined, { vercelEnv: "preview", hostname: "x.vercel.app" })).toBe(
      false,
    );
    expect(initPostHog({ init }, "phc_test", undefined, { hostname: "localhost" })).toBe(false);
    expect(init).not.toHaveBeenCalled();
  });

  it("logs a skip on preview when analytics_debug is set, without initializing", () => {
    const init = vi.fn();
    const log = vi.fn();
    expect(
      initPostHog({ init }, "phc_test", undefined, {
        vercelEnv: "preview",
        hostname: "x.vercel.app",
        search: "?analytics_debug=1",
        log,
      }),
    ).toBe(false);
    expect(init).not.toHaveBeenCalled();
    expect(log).toHaveBeenCalledWith("[analytics] init skipped: not production");
  });

  it("initializes the client with the trimmed key and SPA pageview capture", () => {
    const init = vi.fn();
    expect(initPostHog({ init }, " phc_test ", undefined, production)).toBe(true);
    expect(init).toHaveBeenCalledTimes(1);
    expect(init).toHaveBeenCalledWith("phc_test", expectedOptions);
  });
});

describe("captureEvent", () => {
  it("is a no-op when PostHog is off and debug is off", () => {
    const capture = vi.fn();
    const log = vi.fn();
    captureEvent({ __loaded: true, capture }, "mentoria_apply_opened", { formato: "Advisory" }, { log });
    expect(capture).not.toHaveBeenCalled();
    expect(log).not.toHaveBeenCalled();
  });

  it("does not send on preview even if the client is loaded", () => {
    const capture = vi.fn();
    captureEvent(
      { __loaded: true, capture },
      "mentoria_apply_opened",
      { formato: "Advisory" },
      { vercelEnv: "preview", hostname: "x.vercel.app" },
    );
    expect(capture).not.toHaveBeenCalled();
  });

  it("logs on preview when analytics_debug is set, without sending", () => {
    const capture = vi.fn();
    const log = vi.fn();
    captureEvent(
      { __loaded: true, capture },
      "mentoria_apply_opened",
      { formato: "Advisory" },
      { vercelEnv: "preview", hostname: "x.vercel.app", search: "?analytics_debug=1", log },
    );
    expect(capture).not.toHaveBeenCalled();
    expect(log).toHaveBeenCalledWith("[analytics]", "mentoria_apply_opened", { formato: "Advisory" });
  });

  it("sends when capture is enabled and the client is loaded", () => {
    const capture = vi.fn();
    captureEvent(
      { __loaded: true, capture },
      "mentoria_apply_opened",
      { formato: "Advisory" },
      production,
    );
    expect(capture).toHaveBeenCalledWith("mentoria_apply_opened", { formato: "Advisory" }, undefined);
  });

  it("passes the transport through so outbound clicks survive unload", () => {
    const capture = vi.fn();
    captureEvent({ __loaded: true, capture }, "book_buy_click", { title: "Sapiens" }, production, {
      transport: "sendBeacon",
    });
    expect(capture).toHaveBeenCalledWith("book_buy_click", { title: "Sapiens" }, { transport: "sendBeacon" });
  });

  it("does not send when capture is enabled but the client is not loaded", () => {
    const capture = vi.fn();
    captureEvent({ __loaded: false, capture }, "mentoria_apply_opened", { formato: "Advisory" }, production);
    expect(capture).not.toHaveBeenCalled();
  });
});
