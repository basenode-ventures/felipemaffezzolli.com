"use client";

import { startTransition, useActionState, useEffect, useId, useRef, useState } from "react";
import { type AplicacaoState, aplicar } from "@/app/mentoria/actions";
import { type Campo, faixasFaturamento, HONEYPOT } from "@/lib/aplicacao";
import {
  trackMentoriaApplyFailed,
  trackMentoriaApplyOpened,
  trackMentoriaApplySubmitted,
  trackMentoriaApplySucceeded,
} from "@/lib/mentoria-analytics";
import { TrackedLink } from "@/components/tracked-link";
import { readOrigem } from "@/lib/origem";
import { SITE } from "@/lib/site";
import styles from "./aplicacao-dialog.module.css";

const idle: AplicacaoState = { status: "idle" };

type AplicacaoDialogProps = {
  formato: string;
  formatos: string[];
  /** Visible button text, e.g. "Aplicar para a Sessão". */
  cta: string;
  /** Accessible name: starts with `cta` and names the full Formato. */
  ctaLabel: string;
}

export function AplicacaoDialog({ formato, formatos, cta, ctaLabel }: AplicacaoDialogProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const submittedFormato = useRef(formato);
  const [origem, setOrigem] = useState("");
  const [state, action, pending] = useActionState(aplicar, idle);
  const id = useId();
  const erros = state.status === "invalid" ? state.erros : {};

  const open = () => {
    setOrigem(readOrigem());
    trackMentoriaApplyOpened(formato);
    dialog.current?.showModal();
  };

  useEffect(() => {
    if (state.status === "idle") return;
    if (state.status === "sent") {
      trackMentoriaApplySucceeded(submittedFormato.current);
      return;
    }
    if (state.status === "invalid") {
      trackMentoriaApplyFailed(submittedFormato.current, "invalid");
      return;
    }
    if (state.status === "failed") {
      trackMentoriaApplyFailed(submittedFormato.current, "channel");
    }
  }, [state]);

  const field = (name: Campo, label: string, input: React.ReactNode) => (
    <div className={styles.field}>
      <label className="mono" htmlFor={`${id}-${name}`}>
        {label}
      </label>
      {input}
      {erros[name] && (
        <p className={styles.error} id={`${id}-${name}-erro`}>
          {erros[name]}
        </p>
      )}
    </div>
  );

  const aria = (name: Campo) => ({
    id: `${id}-${name}`,
    name,
    required: true,
    "aria-invalid": erros[name] ? true : undefined,
    "aria-describedby": erros[name] ? `${id}-${name}-erro` : undefined,
  });

  return (
    <>
      <button type="button" className={styles.trigger} onClick={open} aria-label={ctaLabel}>
        {cta}
      </button>
      <dialog ref={dialog} className={styles.dialog} aria-labelledby={`${id}-title`} closedby="any">
        <div className={styles.head}>
          <p className="mono">Aplicação</p>
          <button type="button" className={`mono ${styles.close}`} onClick={() => dialog.current?.close()}>
            Fechar
          </button>
        </div>
        <h2 id={`${id}-title`} className={styles.title}>
          {formato}
        </h2>

        {state.status === "sent" ? (
          <div className={styles.done} role="status">
            <p>Recebi sua aplicação.</p>
            <p className={styles.muted}>
              Leio cada uma pessoalmente e respondo em até 2 dias úteis. Se quiser acrescentar algo, é só responder o
              e-mail que acabei de te mandar.
            </p>
          </div>
        ) : (
          <form
            className={styles.form}
            onSubmit={(event) => {
              // Not `action={…}`: React resets the form after an action, wiping answers on a validation error.
              event.preventDefault();
              const data = new FormData(event.currentTarget);
              submittedFormato.current = String(data.get("formato") ?? formato);
              trackMentoriaApplySubmitted(submittedFormato.current);
              startTransition(() => action(data));
            }}
          >
            <input type="hidden" name="origem" value={origem} />
            <p className={`${styles.wide} ${styles.flush}`}>Eu leio tudo pessoalmente.</p>
            <div className={styles.field}>
              <label className="mono" htmlFor={`${id}-formato`}>
                Formato
              </label>
              <select id={`${id}-formato`} name="formato" defaultValue={formato}>
                {formatos.map((f) => (
                  <option key={f}>{f}</option>
                ))}
              </select>
            </div>
            {field("nome", "Nome", <input {...aria("nome")} autoComplete="name" />)}
            {field("email", "E-mail", <input {...aria("email")} type="email" autoComplete="email" />)}
            <div className={styles.field}>
              <label className="mono" htmlFor={`${id}-whatsapp`}>
                WhatsApp <span className={styles.muted}>(opcional)</span>
              </label>
              <input id={`${id}-whatsapp`} name="whatsapp" type="tel" autoComplete="tel" />
            </div>
            {field("empresa", "Empresa", <input {...aria("empresa")} autoComplete="organization" />)}
            {field("site", "Site da empresa", <input {...aria("site")} inputMode="url" placeholder="empresa.com.br" />)}
            {field("cargo", "Cargo", <input {...aria("cargo")} autoComplete="organization-title" />)}
            {field(
              "faturamento",
              "Faturamento anual",
              <select {...aria("faturamento")} defaultValue="">
                <option value="" disabled>
                  Escolha uma faixa
                </option>
                {faixasFaturamento.map((f) => (
                  <option key={f}>{f}</option>
                ))}
              </select>,
            )}
            <div className={styles.wide}>
              {field(
                "objetivo",
                "O que você quer resolver nos próximos 90 dias?",
                <textarea {...aria("objetivo")} rows={4} minLength={10} maxLength={2000} />,
              )}
            </div>

            {/* Humans never see this; bots fill it. */}
            <div className={styles.trap} aria-hidden="true">
              <label>
                Website
                <input name={HONEYPOT} tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            {/* Sits above the checkbox: the copy says "a caixa abaixo". */}
            <p className={`mono ${styles.wide} ${styles.muted} ${styles.flush}`}>
              Uso estes dados só para responder sua aplicação. Nada entra em lista sem você marcar a caixa abaixo.
            </p>
            <label className={`${styles.wide} ${styles.check}`}>
              <input type="checkbox" name="newsletter" />
              Quero receber textos novos por e-mail.
            </label>

            <div className={`${styles.wide} ${styles.foot}`}>
              <button type="submit" className={styles.submit} disabled={pending}>
                {pending ? "Enviando…" : "Enviar aplicação"}
              </button>
              {state.status === "failed" && (
                <p className={styles.error} role="alert">
                  Não consegui enviar agora. Escreva direto para{" "}
                  <TrackedLink
                    href={`mailto:${SITE.email}`}
                    event="contact_click"
                    properties={{ channel: "email", location: "mentoria_erro" }}
                  >
                    {SITE.email}
                  </TrackedLink>
                  .
                </p>
              )}
            </div>
          </form>
        )}
      </dialog>
    </>
  );
}
