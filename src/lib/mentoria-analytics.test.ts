import { beforeEach, describe, expect, it, vi } from "vitest";
import { FORMATO_DESCONHECIDO } from "./aplicacao";

const captureEvent = vi.hoisted(() => vi.fn());

vi.mock("./posthog", () => ({ captureEvent }));
vi.mock("posthog-js", () => ({ default: { __loaded: false, capture: vi.fn() } }));

import {
  mentoriaFormato,
  trackMentoriaApplyFailed,
  trackMentoriaApplyOpened,
  trackMentoriaApplySubmitted,
  trackMentoriaApplySucceeded,
} from "./mentoria-analytics";

const keysOf = (properties: Record<string, string>) => Object.keys(properties).sort();

describe("mentoriaFormato", () => {
  it("keeps known Formato names and drops anything else", () => {
    expect(mentoriaFormato("Sessão de Fronteira")).toBe("Sessão de Fronteira");
    expect(mentoriaFormato("Programa 90 dias")).toBe("Programa 90 dias");
    expect(mentoriaFormato("Advisory")).toBe("Advisory");
    expect(mentoriaFormato("Ana Souza")).toBe(FORMATO_DESCONHECIDO);
    expect(mentoriaFormato("ana@acme.com.br")).toBe(FORMATO_DESCONHECIDO);
  });
});

describe("trackMentoriaApply*", () => {
  beforeEach(() => captureEvent.mockClear());

  it("opens, submits and succeeds with only formato", () => {
    trackMentoriaApplyOpened("Programa 90 dias");
    trackMentoriaApplySubmitted("Programa 90 dias");
    trackMentoriaApplySucceeded("Programa 90 dias");

    expect(captureEvent.mock.calls.map((call) => call.slice(1))).toEqual([
      ["mentoria_apply_opened", { formato: "Programa 90 dias" }],
      ["mentoria_apply_submitted", { formato: "Programa 90 dias" }],
      ["mentoria_apply_succeeded", { formato: "Programa 90 dias" }],
    ]);
    for (const [, , properties] of captureEvent.mock.calls) {
      expect(keysOf(properties)).toEqual(["formato"]);
    }
  });

  it("fails with a short reason enum and still only allowed properties", () => {
    trackMentoriaApplyFailed("Advisory", "invalid");
    trackMentoriaApplyFailed("Advisory", "channel");

    expect(captureEvent.mock.calls.map((call) => call.slice(1))).toEqual([
      ["mentoria_apply_failed", { formato: "Advisory", reason: "invalid" }],
      ["mentoria_apply_failed", { formato: "Advisory", reason: "channel" }],
    ]);
    for (const [, , properties] of captureEvent.mock.calls) {
      expect(keysOf(properties)).toEqual(["formato", "reason"]);
      expect(["invalid", "channel"]).toContain(properties.reason);
    }
  });

  it("never forwards free text, email, phone, company, site or revenue as formato", () => {
    trackMentoriaApplyOpened("Ana Souza");
    trackMentoriaApplySubmitted("ana@acme.com.br");
    trackMentoriaApplySucceeded("+55 11 99999-0000");
    trackMentoriaApplyFailed("Acme · acme.com.br · R$ 5–20 mi", "invalid");

    for (const [, , properties] of captureEvent.mock.calls) {
      expect(properties.formato).toBe(FORMATO_DESCONHECIDO);
      expect(JSON.stringify(properties)).not.toMatch(/Ana|ana@|99999|Acme|acme\.com|R\$/);
    }
  });
});
