"use client";

import posthog from "posthog-js";
import type { ComponentProps } from "react";
import { captureEvent } from "@/lib/posthog";

type TrackedLinkProps = ComponentProps<"a"> & {
  event: string;
  properties: Record<string, string>;
};

/** A plain `<a>` that captures before the browser leaves, so server pages stay server components. */
export function TrackedLink({ event, properties, ...props }: TrackedLinkProps) {
  return (
    <a {...props} onClick={() => captureEvent(posthog, event, properties, undefined, { transport: "sendBeacon" })} />
  );
}
