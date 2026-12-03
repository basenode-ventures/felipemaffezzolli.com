import { describe, expect, it } from "vitest";
import {
  SITE,
  aboutIntro,
  contactLinks,
  heroLine,
  manifestoPrinciples,
  navItems,
  roles,
  trajectory,
  projects,
  PORTRAIT,
} from "./site";
import { press } from "./press";
import { setup } from "./setup";
import { applyHref, mentoriaLead, mentoriaNote, mentoriaTiers } from "./mentoria";

const visitorCopy = JSON.stringify([
  SITE,
  navItems,
  roles,
  aboutIntro,
  heroLine,
  manifestoPrinciples,
  trajectory,
  projects,
]);

describe("site content", () => {
  it("exposes the canonical identity", () => {
    expect(SITE.name).toBe("Felipe Maffezzolli");
    expect(SITE.subtitle).toBe("Empreendedor global");
    expect(SITE.email).toBe("felipe@hubxp.com.br");
    expect(SITE.url).toBe("https://www.felipemaffezzolli.com");
    expect(SITE.locale).toBe("pt-BR");
    expect(SITE.description).not.toMatch(/fundador da Hub XP/i);
  });

  it("ships the Portuguese IA routes", () => {
    expect(navItems.map((item) => item.href)).toEqual([
      "/sobre",
      "/na-midia",
      "/mentoria",
      "/setup",
      "/contato",
    ]);
    expect(navItems.map((item) => item.label)).toEqual([
      "Sobre",
      "Na mídia",
      "Mentoria",
      "Setup",
      "Contato",
    ]);
  });

  it("only includes verified contact links", () => {
    expect(contactLinks.map((link) => link.label)).toEqual([
      "E-mail",
      "LinkedIn",
      "Instagram",
      "TikTok",
      "X",
      "GitHub",
      "Hub XP",
    ]);

    expect(contactLinks.find((l) => l.label === "LinkedIn")?.href).toBe(
      "https://www.linkedin.com/in/felipe-santana-maffezzolli/",
    );
    expect(contactLinks.find((l) => l.label === "Instagram")?.href).toBe(
      "https://www.instagram.com/felipemaffezzolli/",
    );
    expect(contactLinks.find((l) => l.label === "TikTok")?.href).toBe(
      "https://www.tiktok.com/@felipe.maffezzoll",
    );
    expect(contactLinks.find((l) => l.label === "GitHub")?.href).toBe(
      "https://github.com/FeMaffezzolli",
    );
    expect(contactLinks.find((l) => l.label === "E-mail")?.href).toBe(
      "mailto:felipe@hubxp.com.br",
    );
  });

  it("keeps verified roles without invented titles or locations", () => {
    expect(roles).toHaveLength(2);
    expect(roles[0]).toMatchObject({
      title: "Fundador",
      org: "Hub XP",
      period: "set 2021 a hoje",
    });
    expect(roles[0].location).toBeUndefined();
    expect(roles[1]).toMatchObject({
      title: "Criador de conteúdo",
      org: "Rocketseat Experts Club",
      period: "jun 2021 a mai 2024",
    });
  });

  it("keeps internal notes and banned claims out of visitor-facing copy", () => {
    expect(visitorCopy).not.toContain("—");
    expect(visitorCopy).not.toMatch(/TODO|sem métricas inventadas|verificad/i);
    expect(visitorCopy).not.toMatch(/software factory|Content Creator/i);
    expect(visitorCopy).not.toMatch(/\bformado\b|\bengenheiro\b/i);
    expect(visitorCopy).not.toMatch(/São Paulo/);
    expect(visitorCopy).not.toMatch(/Elon|SpaceX|Tesla|Musk/i);
  });

  it("shows instead of claims: no self-praise", () => {
    expect(visitorCopy).not.toMatch(
      /escala civilizacional|penso em escala|várias empresas|visionári|máquina de vendas|gente rica|prêmio/i,
    );
    // "Empreendedor global" may live in metadata only, never in rendered prose.
    expect(JSON.stringify([heroLine, aboutIntro, manifestoPrinciples])).not.toMatch(
      /empreendedor global/i,
    );
  });

  it("tells the path with only the allowed facts", () => {
    const intro = aboutIntro.join(" ");
    expect(intro).toMatch(/3 anos/);
    expect(intro).toMatch(/sem me formar/);
    expect(intro).toMatch(/matemática aplicada/);
    expect(intro).toMatch(/Hub XP, desde 2021/);
    expect(intro).toMatch(/basenode\.ventures/);
    expect(intro).not.toMatch(/Brasileiro/i);
    expect(heroLine.length).toBeLessThan(40);
  });

  it("ships a manifesto of 4 to 6 short ideas about the world", () => {
    expect(manifestoPrinciples.length).toBeGreaterThanOrEqual(4);
    expect(manifestoPrinciples.length).toBeLessThanOrEqual(6);
    for (const principle of manifestoPrinciples) {
      const sentences = principle.body.split(/[.!?](\s|$)/).filter((s) => s.trim());
      expect(sentences.length).toBeLessThanOrEqual(2);
      expect(principle.body).not.toMatch(/\b(eu|meu|minha|construo|busco)\b/i);
    }
    const all = JSON.stringify(manifestoPrinciples);
    for (const idea of [/fronteira/i, /abundante/i, /compartilhada/i, /progresso/i]) {
      expect(all).toMatch(idea);
    }
    expect(manifestoPrinciples.find((p) => p.formula)?.formula).toBe("S = 4πr²");
  });

  it("exposes the path with aerospace detail and no graduation claim", () => {
    expect(trajectory.map((step) => step.label)).toEqual([
      "Engenharia Aeroespacial",
      "Mercado Financeiro",
      "Tecnologia",
      "Empreendedorismo",
    ]);
    expect(trajectory[0].detail).toMatch(/3 anos/i);
    expect(trajectory[0].detail).toMatch(/sem se formar/i);
  });

  it("lists only the known companies, each with a logo", () => {
    expect(projects.map((p) => [p.name, p.href])).toEqual([
      ["Hub XP", "https://www.hubxp.com.br"],
      ["basenode.ventures", "https://basenode.ventures"],
      ["Élégant", "https://elegant.club"],
      ["7Group", "https://7group.com.br"],
    ]);
    for (const p of projects) expect(p.logo.src).toMatch(/^\/images\/logos\/.+-white\.svg$/);
  });

  it("keeps the portrait in one swappable entry", () => {
    expect(PORTRAIT.src).toMatch(/^\/images\/portrait\//);
    expect(PORTRAIT.alt).toBe(SITE.name);
  });
});

describe("na mídia", () => {
  it("lists the 10 publications newest first", () => {
    expect(press).toHaveLength(10);
    const dates = press.map((p) => p.date);
    expect(dates).toEqual([...dates].sort().reverse());
    expect(press[0].date).toBe("2026-10-19");
  });

  it("labels only the PressWorks items as brand content", () => {
    const sponsored = press.filter((p) => p.sponsored);
    expect(sponsored.map((p) => p.outlet)).toEqual([
      "Revista PEGN, PressWorks",
      "Valor Econômico, PressWorks",
    ]);
    for (const p of sponsored) expect(p.href).toMatch(/pressworks/);
  });
});

describe("setup", () => {
  it("has the six categories in order", () => {
    expect(setup.map((c) => c.title)).toEqual([
      "Mesa e trabalho",
      "Câmera e criação",
      "Áudio",
      "Software e IA",
      "Viagem e dia a dia",
      "Leitura",
    ]);
  });

  it("keeps notes short and names the Isaacson book only in Leitura", () => {
    const items = setup.flatMap((c) => c.items);
    for (const item of items) expect(item.note.length).toBeLessThan(90);
    const nonReading = JSON.stringify(setup.filter((c) => c.title !== "Leitura"));
    expect(nonReading).not.toMatch(/Elon|Musk|SpaceX|Tesla/i);
    expect(JSON.stringify(setup)).not.toMatch(/R\$|\d+%|afiliad/i);
  });
});

describe("mentoria", () => {
  it("offers three tiers with prices", () => {
    expect(mentoriaTiers.map((t) => [t.name, t.price])).toEqual([
      ["Sessão de Fronteira", "R$ 15.000"],
      ["Programa 90 dias", "R$ 120.000"],
      ["Advisory", "R$ 360.000 / 6 meses"],
    ]);
  });

  it("applies by e-mail with the tier in the subject", () => {
    expect(applyHref(mentoriaTiers[1])).toBe(
      `mailto:${SITE.email}?subject=${encodeURIComponent("Mentoria — Programa 90 dias")}`,
    );
  });

  it("stays quiet: no exclamations or urgency", () => {
    const copy = JSON.stringify([mentoriaTiers, mentoriaLead, mentoriaNote]);
    expect(copy).not.toMatch(/!|transforme|últimas|corra|agora mesmo/i);
  });
});
