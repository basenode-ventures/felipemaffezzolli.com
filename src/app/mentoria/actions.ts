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
  FORMATO_DESCONHECIDO,
  resumo,
  slackPayload,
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

  // Felipe hears about it through any one of these.
  const [email, slack, attio] = await Promise.allSettled([
    notifyByEmail(a),
    notifySlack(a),
    saveToAttio(a),
  ]);
  const reached = [email, slack, attio].some((r) => r.status === "fulfilled");
  // Confirm only what was actually delivered; otherwise the applicant would wait on a lost Aplicação.
  const [confirmation, contact] = reached
    ? await Promise.allSettled([confirmToApplicant(a), a.newsletter ? addContact(a) : null])
    : [];

  const results = { email, slack, attio, confirmation, contact };
  for (const [channel, result] of Object.entries(results)) {
    if (result?.status === "rejected")
      Sentry.captureException(result.reason, { tags: { aplicacao: channel } });
  }

  return { status: reached ? "sent" : "failed" };
}

function env(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is not set`);
  return value;
}

const resend = () => new Resend(env("RESEND_API_KEY"));
const deadline = () => ({ signal: AbortSignal.timeout(TIMEOUT) });

async function sent<T>(promise: Promise<{ error: T | null }>) {
  const { error } = await promise;
  if (error) throw new Error(JSON.stringify(error));
}

async function notifyByEmail(a: Aplicacao) {
  return sent(
    resend().emails.send(
      {
        from: FROM,
        // Public contact is SITE.email; Aplicação notices still go to the Hub XP inbox.
        to: "felipe@hubxp.com.br",
        replyTo: a.email,
        subject: `Aplicação: ${a.formato} · ${a.nome}, ${a.empresa}`,
        text: resumo(a),
      },
      deadline(),
    ),
  );
}

async function confirmToApplicant(a: Aplicacao) {
  return sent(
    resend().emails.send(
      {
        from: FROM,
        to: a.email,
        replyTo: SITE.email,
        subject: "Recebi sua aplicação",
        text: [
          // Only server-side text: the recipient is unverified, so nothing the applicant typed is echoed.
          "Olá.",
          "",
          `Recebi sua aplicação para ${a.formato === FORMATO_DESCONHECIDO ? "a Mentoria" : a.formato}. Leio cada uma pessoalmente e respondo em até 2 dias úteis.`,
          "",
          "Se quiser acrescentar algo, é só responder este e-mail.",
          "",
          "Felipe Maffezzolli",
        ].join("\n"),
      },
      deadline(),
    ),
  );
}

async function addContact(a: Aplicacao) {
  const [firstName, ...rest] = a.nome.split(/\s+/);
  return sent(
    resend().contacts.create({ email: a.email, firstName, lastName: rest.join(" ") }, deadline()),
  );
}

async function notifySlack(a: Aplicacao) {
  const res = await fetch(env("SLACK_WEBHOOK_URL"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(slackPayload(a)),
    signal: AbortSignal.timeout(TIMEOUT),
  });
  if (!res.ok) throw new Error(`Slack ${res.status}: ${await res.text()}`);
}

type AttioRecords = { data?: { id?: { record_id?: string } }[] };
type AttioRecord = { data?: { id?: { record_id?: string } } };

async function attio<T>(path: string, method: "POST", data: object): Promise<T> {
  const res = await fetch(`https://api.attio.com/v2/${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${env("ATTIO_API_KEY")}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
    signal: AbortSignal.timeout(TIMEOUT),
  });
  if (!res.ok) throw new Error(`Attio ${method} ${path} ${res.status}: ${await res.text()}`);
  return res.json();
}

/**
 * The applicant's email and domain are unverified, so they only find a record, never edit one:
 * an existing Person or Company stays as it is, and the answers live in the note.
 */
async function findOrCreate(object: string, filter: object, values: object): Promise<string> {
  const found = await attio<AttioRecords>(`objects/${object}/records/query`, "POST", {
    filter,
    limit: 1,
  });
  const existing = found.data?.[0]?.id?.record_id;
  if (existing) return existing;
  const created = await attio<AttioRecord>(`objects/${object}/records`, "POST", {
    data: { values },
  });
  const id = created.data?.id?.record_id;
  if (!id) throw new Error(`Attio created a ${object} record without an id`);
  return id;
}

/** Person by email, Company by domain, an entry in the Mentoria list, and a note with the answers. */
async function saveToAttio(a: Aplicacao) {
  const [first, ...rest] = a.nome.split(/\s+/);
  const domain = domainOf(a.site);
  const companyId = await findOrCreate(
    "companies",
    { domains: { domain: { $eq: domain } } },
    { domains: [domain], name: a.empresa },
  );
  const personId = await findOrCreate(
    "people",
    { email_addresses: { email_address: { $eq: a.email } } },
    {
      email_addresses: [a.email],
      name: [{ first_name: first, last_name: rest.join(" "), full_name: a.nome }],
      job_title: a.cargo,
      company: [{ target_object: "companies", target_record_id: companyId }],
    },
  );
  // The note carries the answers, so it alone counts as delivered; a missing list entry is only reported.
  const [entry, note] = await Promise.allSettled([
    attio(`lists/${ATTIO_LIST}/entries`, "POST", {
      data: {
        parent_object: "people",
        parent_record_id: personId,
        entry_values: { stage: ATTIO_STAGE },
      },
    }),
    attio("notes", "POST", {
      data: {
        parent_object: "people",
        parent_record_id: personId,
        title: `Aplicação: ${a.formato}`,
        format: "plaintext",
        content: resumo(a),
      },
    }),
  ]);
  if (note.status === "rejected") throw note.reason;
  if (entry.status === "rejected")
    Sentry.captureException(entry.reason, { tags: { aplicacao: "attio-entry" } });
}
