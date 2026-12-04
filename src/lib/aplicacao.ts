/** A Mentoria Aplicação: parsing and plain-text rendering. No I/O here. */

export const faixasFaturamento = [
  "Até R$ 1 mi",
  "R$ 1–5 mi",
  "R$ 5–20 mi",
  "R$ 20–100 mi",
  "Mais de R$ 100 mi",
] as const;

export type Aplicacao = {
  formato: string;
  nome: string;
  email: string;
  whatsapp: string;
  empresa: string;
  site: string;
  cargo: string;
  faturamento: string;
  objetivo: string;
  newsletter: boolean;
  origem: string;
};

export type Campo = "nome" | "email" | "empresa" | "site" | "cargo" | "faturamento" | "objetivo";

export type ParseResult =
  { ok: true; aplicacao: Aplicacao } | { ok: false; erros: Partial<Record<Campo, string>> };

export const FORMATO_DESCONHECIDO = "Não informado";

/** Name of the hidden field only bots fill. */
export const HONEYPOT = "website";

const text = (form: FormData, key: string, max = 200) =>
  String(form.get(key) ?? "")
    .trim()
    .slice(0, max);

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isSpam(form: FormData): boolean {
  return text(form, HONEYPOT) !== "";
}

/** "acme.com.br/x" or "https://www.acme.com.br" → "acme.com.br". Empty when it isn't a domain. */
export function domainOf(site: string): string {
  const withScheme = /^https?:\/\//i.test(site) ? site : `https://${site}`;
  try {
    const host = new URL(withScheme).hostname.replace(/^www\./, "");
    return host.includes(".") ? host : "";
  } catch {
    return "";
  }
}

export function parseAplicacao(form: FormData, formatos: readonly string[]): ParseResult {
  const aplicacao: Aplicacao = {
    formato: text(form, "formato"),
    nome: text(form, "nome"),
    email: text(form, "email", 1000).toLowerCase(),
    whatsapp: text(form, "whatsapp", 40),
    empresa: text(form, "empresa"),
    site: text(form, "site"),
    cargo: text(form, "cargo"),
    faturamento: text(form, "faturamento"),
    objetivo: text(form, "objetivo", 2000),
    newsletter: form.get("newsletter") === "on",
    origem: text(form, "origem", 500),
  };

  const erros: Partial<Record<Campo, string>> = {};
  if (aplicacao.nome.length < 2) erros.nome = "Diga seu nome.";
  if (aplicacao.email.length > 254 || !EMAIL.test(aplicacao.email))
    erros.email = "Use um e-mail válido.";
  if (!aplicacao.empresa) erros.empresa = "Diga o nome da empresa.";
  if (!domainOf(aplicacao.site)) erros.site = "Use o endereço do site, ex.: empresa.com.br.";
  if (!aplicacao.cargo) erros.cargo = "Diga seu cargo.";
  if (!faixasFaturamento.some((f) => f === aplicacao.faturamento))
    erros.faturamento = "Escolha uma faixa.";
  if (aplicacao.objetivo.length < 10) erros.objetivo = "Conte um pouco mais.";

  if (Object.keys(erros).length > 0) return { ok: false, erros };
  // An unknown Formato is not the applicant's fault; keep the Aplicação, but never echo the raw value.
  if (!formatos.includes(aplicacao.formato)) aplicacao.formato = FORMATO_DESCONHECIDO;
  return { ok: true, aplicacao };
}

/** The same text goes to the email, Slack and the Attio note. */
export function resumo(a: Aplicacao): string {
  return [
    `Formato: ${a.formato}`,
    `Nome: ${a.nome}`,
    `E-mail: ${a.email}`,
    `WhatsApp: ${a.whatsapp || "—"}`,
    `Empresa: ${a.empresa} (${a.site})`,
    `Cargo: ${a.cargo}`,
    `Faturamento anual: ${a.faturamento}`,
    `Newsletter: ${a.newsletter ? "sim" : "não"}`,
    `Origem: ${a.origem || "direto"}`,
    "",
    "O que quer resolver nos próximos 90 dias:",
    a.objetivo,
  ].join("\n");
}

/**
 * Applicant text goes in a plain_text block, which Slack never parses for mentions or links.
 * Code fences alone don't hold: a submitted ``` closes them.
 */
export function slackPayload(a: Aplicacao) {
  const title = "Nova aplicação para a Mentoria";
  const text = resumo(a);
  // A plain_text section holds at most 3000 characters; split instead of cutting the answer.
  const sections = [];
  for (let i = 0; i < text.length; i += 3000) {
    sections.push({ type: "section", text: { type: "plain_text", text: text.slice(i, i + 3000) } });
  }
  return {
    // The fallback is mrkdwn, so applicant text there is escaped per Slack's rules.
    text: `${title}: ${slackEscape(a.nome)}, ${slackEscape(a.empresa)}`,
    blocks: [{ type: "header", text: { type: "plain_text", text: title } }, ...sections],
  };
}

/** Slack only parses mentions and links inside <…>; escaping &, < and > disarms them. */
function slackEscape(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
