"use server";

import * as Sentry from "@sentry/nextjs";
import { checkBotId } from "botid/server";
import { Resend } from "resend";
import {
  type Aplicacao,
  type Campo,
  domainOf,
  isSpam,
  parseAplicacao,
  primeiroNome,
  resumo,
} from "@/lib/aplicacao";
import { mentoriaTiers } from "@/lib/mentoria";
import { SITE } from "@/lib/site";

export type AplicacaoState =
  | { status: "idle" }
  | { status: "invalid"; erros: Partial<Record<Campo, string>> }
  | { status: "sent" }
  | { status: "failed" };

const FROM = "Felipe Maffezzolli <contato@mail.felipemaffezzolli.com>";
const ATTIO_LIST = "mentoria";
const ATTIO_STAGE = "Nova aplicação";
const TIMEOUT = 8000;

export async function aplicar(_prev: AplicacaoState, form: FormData): Promise<AplicacaoState> {
  // Bots get a quiet success so they learn nothing.
  if (isSpam(form)) return { status: "sent" };
  // BotID needs Vercel's request context; it can't run under `next start`.
  if (process.env.VERCEL && (await checkBotId()).isBot) return { status: "sent" };

  const parsed = parseAplicacao(
    form,
    mentoriaTiers.map((t) => t.name),
  );
  if (!parsed.ok) return { status: "invalid", erros: parsed.erros };
  const a = parsed.aplicacao;

  // Felipe hears about it through any one of these; the confirmation is a courtesy.
  const [email, slack, attio] = await Promise.allSettled([notifyByEmail(a), notifySlack(a), saveToAttio(a)]);
  const extras = await Promise.allSettled([confirmToApplicant(a), a.newsletter ? addContact(a) : null]);

  const results = { email, slack, attio, confirmation: extras[0], contact: extras[1] };
  for (const [channel, result] of Object.entries(results)) {
    if (result.status === "rejected") Sentry.captureException(result.reason, { tags: { aplicacao: channel } });
  }

  const reached = [email, slack, attio].some((r) => r.status === "fulfilled");
  return { status: reached ? "sent" : "failed" };
}

function env(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is not set`);
  return value;
}

const resend = () => new Resend(env("RESEND_API_KEY"));

async function sent<T>(promise: Promise<{ error: T | null }>) {
  const { error } = await promise;
  if (error) throw new Error(JSON.stringify(error));
}

async function notifyByEmail(a: Aplicacao) {
  return sent(
    resend().emails.send({
      from: FROM,
      to: SITE.email,
      replyTo: a.email,
      subject: `Aplicação: ${a.formato} · ${a.nome}, ${a.empresa}`,
      text: resumo(a),
    }),
  );
}

async function confirmToApplicant(a: Aplicacao) {
  return sent(
    resend().emails.send({
      from: FROM,
      to: a.email,
      replyTo: SITE.email,
      subject: "Recebi sua aplicação",
      text: [
        `Oi, ${primeiroNome(a.nome)}.`,
        "",
        `Recebi sua aplicação para ${a.formato}. Leio cada uma pessoalmente e respondo em até 2 dias úteis.`,
        "",
        "Se quiser acrescentar algo, é só responder este e-mail.",
        "",
        "Felipe Maffezzolli",
      ].join("\n"),
    }),
  );
}

async function addContact(a: Aplicacao) {
  const [firstName, ...rest] = a.nome.split(/\s+/);
  return sent(resend().contacts.create({ email: a.email, firstName, lastName: rest.join(" ") }));
}

async function notifySlack(a: Aplicacao) {
  const res = await fetch(env("SLACK_WEBHOOK_URL"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text: `*Nova aplicação para a Mentoria*\n\`\`\`${resumo(a)}\`\`\`` }),
    signal: AbortSignal.timeout(TIMEOUT),
  });
  if (!res.ok) throw new Error(`Slack ${res.status}: ${await res.text()}`);
}

async function attio(path: string, method: "PUT" | "POST", data: object): Promise<string> {
  const res = await fetch(`https://api.attio.com/v2/${path}`, {
    method,
    headers: { Authorization: `Bearer ${env("ATTIO_API_KEY")}`, "Content-Type": "application/json" },
    body: JSON.stringify({ data }),
    signal: AbortSignal.timeout(TIMEOUT),
  });
  if (!res.ok) throw new Error(`Attio ${method} ${path} ${res.status}: ${await res.text()}`);
  const body: { data?: { id?: { record_id?: string } } } = await res.json();
  return body.data?.id?.record_id ?? "";
}

/** Person by email, Company by domain, an entry in the Mentoria list, and a note with the answers. */
async function saveToAttio(a: Aplicacao) {
  const [first, ...rest] = a.nome.split(/\s+/);
  const companyId = await attio("objects/companies/records?matching_attribute=domains", "PUT", {
    values: { domains: [domainOf(a.site)], name: a.empresa },
  });
  const personId = await attio("objects/people/records?matching_attribute=email_addresses", "PUT", {
    values: {
      email_addresses: [a.email],
      name: [{ first_name: first, last_name: rest.join(" "), full_name: a.nome }],
      job_title: a.cargo,
      company: [{ target_object: "companies", target_record_id: companyId }],
    },
  });
  await Promise.all([
    attio(`lists/${ATTIO_LIST}/entries`, "POST", {
      parent_object: "people",
      parent_record_id: personId,
      entry_values: { stage: ATTIO_STAGE },
    }),
    attio("notes", "POST", {
      parent_object: "people",
      parent_record_id: personId,
      title: `Aplicação: ${a.formato}`,
      format: "plaintext",
      content: resumo(a),
    }),
  ]);
}
