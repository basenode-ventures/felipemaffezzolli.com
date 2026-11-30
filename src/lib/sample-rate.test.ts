import { describe, expect, it } from "vitest";
import { sampleRate } from "./sample-rate";

describe("sampleRate", () => {
  it("returns the fallback when the value is missing or not numeric", () => {
    expect(sampleRate(undefined, 0.2)).toBe(0.2);
    expect(sampleRate("", 1)).toBe(1);
    expect(sampleRate("   ", 0.2)).toBe(0.2);
    expect(sampleRate("nope", 0.5)).toBe(0.5);
  });

  it("clamps parsed values to the 0–1 range", () => {
    expect(sampleRate("0.2", 1)).toBe(0.2);
    expect(sampleRate("0", 1)).toBe(0);
    expect(sampleRate("1", 0.2)).toBe(1);
    expect(sampleRate("-1", 0.2)).toBe(0);
    expect(sampleRate("2", 0.2)).toBe(1);
  });
});
