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
  ventures,
} from "./site";

const visitorCopy = JSON.stringify([
  SITE,
  navItems,
  roles,
  aboutIntro,
  heroLine,
  manifestoPrinciples,
  trajectory,
  ventures,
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
    expect(navItems.map((item) => item.href)).toEqual(["/sobre", "/contato"]);
    expect(navItems.map((item) => item.label)).toEqual(["Sobre", "Contato"]);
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

  it("lists only the known ventures", () => {
    expect(ventures.map((venture) => [venture.name, venture.href])).toEqual([
      ["Hub XP", "https://www.hubxp.com.br"],
      ["basenode.ventures", "https://basenode.ventures"],
    ]);
  });
});
