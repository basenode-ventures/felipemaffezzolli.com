import { describe, expect, it } from "vitest";
import { domainOf, isSpam, parseAplicacao, resumo, slackPayload } from "./aplicacao";

const formatos = ["Sessão de Fronteira", "Programa 90 dias"];

const valid = {
  formato: "Programa 90 dias",
  nome: "Ana Souza",
  email: "Ana@Acme.com.br",
  whatsapp: "",
  empresa: "Acme",
  site: "https://www.acme.com.br/sobre",
  cargo: "CEO",
  faturamento: "R$ 5–20 mi",
  objetivo: "Montar o time de vendas e dobrar a receita.",
  origem: "utm_source=linkedin",
};

const form = (fields: Record<string, string>) => {
  const data = new FormData();
  for (const [key, value] of Object.entries(fields)) data.set(key, value);
  return data;
};

describe("parseAplicacao", () => {
  it("accepts a valid Aplicação and normalizes the email", () => {
    const result = parseAplicacao(form({ ...valid, newsletter: "on" }), formatos);
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.aplicacao.email).toBe("ana@acme.com.br");
    expect(result.aplicacao.newsletter).toBe(true);
    expect(result.aplicacao.formato).toBe("Programa 90 dias");
  });

  it("reports every invalid field at once", () => {
    const result = parseAplicacao(
      form({ ...valid, email: "ana", site: "acme", faturamento: "x" }),
      formatos,
    );
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(Object.keys(result.erros).sort()).toEqual(["email", "faturamento", "site"]);
  });

  it("keeps a long email whole and rejects one past 254 characters", () => {
    const long = `ana.s@${"a".repeat(63)}.${"b".repeat(63)}.${"c".repeat(63)}.com`;
    const kept = parseAplicacao(form({ ...valid, email: long }), formatos);
    expect(kept.ok && kept.aplicacao.email).toBe(long);
    const tooLong = parseAplicacao(form({ ...valid, email: `${"a".repeat(250)}@b.com` }), formatos);
    expect(tooLong.ok).toBe(false);
  });

  it("keeps an Aplicação with an unknown Formato, flagged", () => {
    const result = parseAplicacao(form({ ...valid, formato: "Outro" }), formatos);
    expect(result.ok && result.aplicacao.formato).toBe("Não informado");
  });
});

describe("domainOf", () => {
  it("extracts the bare domain", () => {
    expect(domainOf("www.acme.com.br/x")).toBe("acme.com.br");
    expect(domainOf("HTTPS://acme.io")).toBe("acme.io");
    expect(domainOf("acme")).toBe("");
  });
});

describe("isSpam", () => {
  it("flags a filled honeypot", () => {
    expect(isSpam(form({ website: "http://spam" }))).toBe(true);
    expect(isSpam(form({}))).toBe(false);
  });
});

describe("resumo", () => {
  it("includes the answer and the origin", () => {
    const result = parseAplicacao(form(valid), formatos);
    if (!result.ok) throw new Error("expected valid");
    expect(resumo(result.aplicacao)).toContain("dobrar a receita");
    expect(resumo(result.aplicacao)).toContain("utm_source=linkedin");
  });
});

describe("slackPayload", () => {
  it("keeps applicant text out of Slack markup", () => {
    const result = parseAplicacao(
      form({
        ...valid,
        nome: "<!channel> Ana",
        objetivo: "```\n<!channel> <https://evil.com|clique>",
      }),
      formatos,
    );
    if (!result.ok) throw new Error("expected valid");
    const payload = slackPayload(result.aplicacao);
    expect(payload.text).toBe("Nova aplicação para a Mentoria: Programa 90 dias");
    expect(payload.text).not.toContain("<!channel>");
    const body = payload.blocks[1];
    expect(body.text.type).toBe("plain_text");
    expect(body.text.text).toContain("<!channel>");
  });

  it("splits a long Aplicação across sections without losing text", () => {
    const long = {
      ...valid,
      nome: "a".repeat(200),
      empresa: "b".repeat(200),
      objetivo: "c".repeat(2000),
      origem: "d".repeat(500),
    };
    const result = parseAplicacao(form({ ...long, cargo: "e".repeat(200) }), formatos);
    if (!result.ok) throw new Error("expected valid");
    const sections = slackPayload(result.aplicacao).blocks.slice(1);
    expect(sections.length).toBeGreaterThan(1);
    expect(sections.every((b) => b.text.text.length <= 3000)).toBe(true);
    expect(sections.map((b) => b.text.text).join("")).toBe(resumo(result.aplicacao));
  });

  it("never splits an emoji between sections", () => {
    const filler = {
      ...valid,
      nome: "a".repeat(200),
      empresa: "b".repeat(200),
      cargo: "e".repeat(200),
      origem: "d".repeat(500),
    };
    const probe = parseAplicacao(form({ ...filler, objetivo: "MARCADOR-OBJETIVO" }), formatos);
    if (!probe.ok) throw new Error("expected valid");
    const before = Array.from(resumo(probe.aplicacao).split("MARCADOR-OBJETIVO")[0]).length;
    // Put an emoji exactly on the 3000-character boundary.
    const objetivo = "c".repeat(2999 - before) + "😀".repeat(300);
    const result = parseAplicacao(form({ ...filler, objetivo }), formatos);
    if (!result.ok) throw new Error("expected valid");
    const sections = slackPayload(result.aplicacao).blocks.slice(1);
    expect(sections.length).toBe(2);
    expect(sections[0].text.text.endsWith("😀")).toBe(true);
    expect(sections[1].text.text.startsWith("😀")).toBe(true);
  });
});
