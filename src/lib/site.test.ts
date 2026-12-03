import { describe, expect, it } from "vitest";
import {
  SITE,
  aboutIntro,
  contactLinks,
  manifestoPrinciples,
  navItems,
  roles,
  trajectory,
} from "./site";

describe("site content", () => {
  it("exposes the canonical identity", () => {
    expect(SITE.name).toBe("Felipe Maffezzolli");
    expect(SITE.subtitle).toBe("Empreendedor global");
    expect(SITE.email).toBe("felipe@hubxp.com.br");
    expect(SITE.url).toBe("https://www.felipemaffezzolli.com");
    expect(SITE.locale).toBe("pt-BR");
    expect(SITE.description).toMatch(/empreendedor global/i);
    expect(SITE.description).not.toMatch(/fundador da Hub XP/i);
    expect(SITE.description).not.toMatch(/São Paulo/);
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

  it("keeps verified roles without invented titles or São Paulo", () => {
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

  it("keeps internal notes and em dashes out of visitor-facing copy", () => {
    const copy = JSON.stringify([
      SITE,
      navItems,
      roles,
      aboutIntro,
      manifestoPrinciples,
      trajectory,
    ]);
    expect(copy).not.toContain("—");
    expect(copy).not.toMatch(/sem métricas inventadas|verificad/i);
    expect(copy).not.toMatch(/software factory|Content Creator/i);
    expect(copy).not.toMatch(/\bformado\b|\bengenheiro\b/i);
    expect(copy).not.toMatch(/São Paulo/);
  });

  it("has a short Portuguese about intro without local anchoring", () => {
    expect(aboutIntro.length).toBeGreaterThan(0);
    expect(aboutIntro[0]).toMatch(/empreendedor global/i);
    expect(aboutIntro.join(" ")).not.toMatch(/fundador da Hub XP/i);
    expect(aboutIntro.join(" ")).not.toMatch(/São Paulo/);
    for (const paragraph of aboutIntro) {
      expect(paragraph.length).toBeGreaterThan(20);
    }
  });

  it("ships a first-person manifesto with 5 to 7 principles", () => {
    expect(manifestoPrinciples.length).toBeGreaterThanOrEqual(5);
    expect(manifestoPrinciples.length).toBeLessThanOrEqual(7);
    expect(manifestoPrinciples.map((p) => p.title)).toEqual([
      "O agora",
      "A fronteira",
      "Abundância",
      "Espalhar",
      "Progresso",
      "A máquina",
      "O prêmio",
    ]);
    for (const principle of manifestoPrinciples) {
      expect(principle.body.length).toBeGreaterThan(20);
      expect(principle.body).not.toContain("—");
    }
  });

  it("exposes the career orbit without claiming graduation", () => {
    expect(trajectory.map((step) => step.label)).toEqual([
      "Engenharia Aeroespacial",
      "Mercado Financeiro",
      "Tecnologia",
      "Empreendedorismo",
    ]);
  });
});
