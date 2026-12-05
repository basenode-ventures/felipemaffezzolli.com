import posthog from "posthog-js";
import { FORMATO_DESCONHECIDO } from "./aplicacao";
import { mentoriaTiers } from "./mentoria";
import { captureEvent } from "./posthog";

const FORMATOS = new Set(mentoriaTiers.map((t) => t.name));

export type MentoriaApplyFailReason = "invalid" | "channel";

/** Known Formato names only — never free text. */
export function mentoriaFormato(formato: string): string {
  return FORMATOS.has(formato) ? formato : FORMATO_DESCONHECIDO;
}

export function trackMentoriaApplyOpened(formato: string) {
  captureEvent(posthog, "mentoria_apply_opened", { formato: mentoriaFormato(formato) });
}

export function trackMentoriaApplySubmitted(formato: string) {
  captureEvent(posthog, "mentoria_apply_submitted", { formato: mentoriaFormato(formato) });
}

export function trackMentoriaApplySucceeded(formato: string) {
  captureEvent(posthog, "mentoria_apply_succeeded", { formato: mentoriaFormato(formato) });
}

export function trackMentoriaApplyFailed(formato: string, reason: MentoriaApplyFailReason) {
  captureEvent(posthog, "mentoria_apply_failed", { formato: mentoriaFormato(formato), reason });
}
