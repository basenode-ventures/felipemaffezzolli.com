import { describe, expect, it, vi } from "vitest";
import {
  DEFAULT_POSTHOG_HOST,
  initPostHog,
  posthogInitOptions,
} from "./posthog";

const expectedOptions = {
  api_host: DEFAULT_POSTHOG_HOST,
  capture_pageview: "history_change",
  capture_pageleave: true,
  autocapture: false,
  disable_session_recording: true,
  person_profiles: "identified_only",
  persistence: "memory",
} as const;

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
    expect(initPostHog({ init }, undefined)).toBe(false);
    expect(initPostHog({ init }, "")).toBe(false);
    expect(initPostHog({ init }, "   ")).toBe(false);
    expect(init).not.toHaveBeenCalled();
  });

  it("initializes the client with the trimmed key and SPA pageview capture", () => {
    const init = vi.fn();
    expect(initPostHog({ init }, " phc_test ")).toBe(true);
    expect(init).toHaveBeenCalledTimes(1);
    expect(init).toHaveBeenCalledWith("phc_test", expectedOptions);
  });
});
