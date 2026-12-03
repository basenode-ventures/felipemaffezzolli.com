import { describe, expect, it } from "vitest";
import {
  SITE,
  aboutIntro,
  ambitionScale,
  contactLinks,
  heroLine,
  manifestoPrinciples,
  navItems,
  roles,
  scaleStats,
  trajectory,
  ventures,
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

  it("keeps internal notes and banned claims out of visitor-facing copy", () => {
    const copy = JSON.stringify([
      SITE,
      navItems,
      roles,
      aboutIntro,
      heroLine,
      manifestoPrinciples,
      trajectory,
      scaleStats,
      ambitionScale,
      ventures.filter((v) => !v.todo),
    ]);
    expect(copy).not.toContain("—");
    expect(copy).not.toMatch(/sem métricas inventadas|verificad/i);
    expect(copy).not.toMatch(/software factory|Content Creator/i);
    expect(copy).not.toMatch(/\bformado\b|\bengenheiro\b/i);
    expect(copy).not.toMatch(/São Paulo/);
    expect(copy).not.toMatch(/Elon|SpaceX|Tesla|Musk/i);
  });

  it("frames Felipe as a frontier builder without local anchoring", () => {
    expect(aboutIntro[0]).toMatch(/empreendedor global/i);
    expect(aboutIntro[0]).toMatch(/Brasileiro/i);
    expect(aboutIntro[0]).toMatch(/várias empresas/i);
    expect(aboutIntro.join(" ")).toMatch(/3 anos/i);
    expect(aboutIntro.join(" ")).toMatch(/matemática aplicada/i);
    expect(aboutIntro.join(" ")).toMatch(/sem me formar/i);
    expect(aboutIntro.join(" ")).not.toMatch(/fundador da Hub XP/i);
    expect(aboutIntro.join(" ")).not.toMatch(/São Paulo/);
    expect(heroLine.lead).toMatch(/fronteira/i);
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

  it("exposes the career orbit with aerospace detail and no graduation claim", () => {
    expect(trajectory.map((step) => step.label)).toEqual([
      "Engenharia Aeroespacial",
      "Mercado Financeiro",
      "Tecnologia",
      "Empreendedorismo",
    ]);
    expect(trajectory[0].detail).toMatch(/3 anos/i);
    expect(trajectory[0].detail).toMatch(/sem se formar/i);
  });

  it("only exposes verifiable scale numbers", () => {
    expect(scaleStats).toEqual([
      {
        value: "03",
        label: "anos de engenharia aeroespacial",
        note: "sem se formar",
      },
      {
        value: "04",
        label: "estágios da órbita",
      },
      {
        value: "07",
        label: "princípios do manifesto",
      },
    ]);
  });

  it("keeps ambition framing sparse and first-person adjacent", () => {
    expect(ambitionScale).toHaveLength(3);
    expect(ambitionScale.map((level) => level.roman)).toEqual(["I", "II", "III"]);
  });

  it("lists only known ventures publicly and keeps TODOs marked", () => {
    const live = ventures.filter((venture) => !venture.todo);
    expect(live.map((venture) => venture.name)).toEqual([
      "Hub XP",
      "basenode.ventures",
    ]);
    expect(ventures.some((venture) => venture.todo)).toBe(true);
  });
});
