import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  SITE,
  aboutIntro,
  contactLinks,
  heroLine,
  manifestoPrinciples,
  navItems,
  trajectory,
  projects,
} from "./site";
import { homePress, press } from "./press";
import { books } from "./books";
import { setup } from "./setup";
import * as mentoria from "./mentoria";
import { mentoriaTiers } from "./mentoria";

const visitorCopy = JSON.stringify([
  SITE,
  navItems,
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
    expect(SITE.email).toBe("contato@felipemaffezzolli.com");
    expect(SITE.url).toBe("https://www.felipemaffezzolli.com");
    expect(SITE.locale).toBe("pt-BR");
    expect(SITE.description).not.toMatch(/fundador da Hub XP/i);
  });

  it("ships the Portuguese IA routes", () => {
    expect(navItems.map((item) => item.href)).toEqual([
      "/sobre",
      "/blog",
      "/livros",
      "/mentoria",
      "/na-midia",
      "/setup",
    ]);
    expect(navItems.map((item) => item.label)).toEqual([
      "Sobre",
      "Blog",
      "Livros",
      "Mentoria",
      "Mídia",
      "Setup",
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
      "https://www.tiktok.com/@felipe.maffezzolli",
    );
    expect(contactLinks.find((l) => l.label === "GitHub")?.href).toBe(
      "https://github.com/FeMaffezzolli",
    );
    expect(contactLinks.find((l) => l.label === "E-mail")?.href).toBe("mailto:contato@felipemaffezzolli.com");
  });

  it("keeps internal notes and banned claims out of visitor-facing copy", () => {
    expect(visitorCopy).not.toContain("—");
    expect(visitorCopy).not.toMatch(/TODO|sem métricas inventadas|verificad/i);
    expect(visitorCopy).not.toMatch(/software factory|Content Creator/i);
    expect(visitorCopy).not.toMatch(/\bformado\b|\bengenheiro\b/i);
    expect(visitorCopy).not.toMatch(/São Paulo/);
    expect(visitorCopy).not.toMatch(/matemática aplicada/i);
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
    expect(intro).toMatch(/Formação parcial em engenharia aeroespacial/);
    expect(intro).toMatch(/graduação em Administração de Empresas pela FGV/);
    expect(intro).not.toMatch(/matemática aplicada/i);
    expect(intro).toMatch(/Hub XP, desde 2021/);
    expect(intro).toMatch(/basenode\.ventures/);
    expect(intro).not.toMatch(/3 anos|sem me formar|sem se formar/);
    expect(intro).not.toMatch(/Brasileiro/i);
    expect(heroLine).toBe("Construo empresas de tecnologia. E\u00a0posso ajudar a sua.");
  });

  it("ships a manifesto of 4 to 6 short ideas about the world", () => {
    expect(manifestoPrinciples.length).toBeGreaterThanOrEqual(4);
    expect(manifestoPrinciples.length).toBeLessThanOrEqual(6);
    for (const principle of manifestoPrinciples) {
      const sentences = principle.body.split(/[.!?](\s|$)/).filter((s) => s.trim());
      expect(sentences.length).toBeLessThanOrEqual(principle.formula ? 3 : 2);
      expect(principle.body).not.toMatch(/\b(eu|meu|minha|construo|busco)\b/i);
    }
    const all = JSON.stringify(manifestoPrinciples);
    for (const idea of [/fronteira/i, /abundante/i, /compartilhada/i, /progresso/i]) {
      expect(all).toMatch(idea);
    }
    const sphere = manifestoPrinciples.find((p) => p.formula);
    expect(sphere?.formula).toBe("S = 4πr²");
    expect(sphere?.body).toMatch(/ Precisamos de mais gente na fronteira do conhecimento\.$/);
  });

  it("exposes the path with partial aerospace study and FGV", () => {
    expect(trajectory.map((step) => step.label)).toEqual([
      "Engenharia Aeroespacial",
      "Administração de Empresas",
      "Mercado Financeiro",
      "Tecnologia",
      "Empreendedorismo",
    ]);
    expect(trajectory[0].detail).toBe("Formação parcial");
    expect(trajectory[1].detail).toBe("FGV");
    expect(trajectory.find((s) => s.label === "Tecnologia")?.detail).toBeUndefined();
  });

  it("lists only the known companies, each with a logo", () => {
    expect(projects.map((p) => [p.name, p.href])).toEqual([
      ["Hub XP", "https://www.hubxp.com.br"],
      ["basenode.ventures", "https://basenode.ventures"],
      ["Élégant", "https://elegant.club"],
      ["7Group", "https://7group.com.br"],
      ["Prontu", "https://useprontu.com.br"],
      ["CDILSON", "https://cdilson.com.br"],
      ["Skinshot", "https://skinshot.care"],
      ["Toki", "https://www.apptoki.com.br"],
    ]);
    for (const p of projects) expect(p.logo.src).toMatch(/^\/images\/logos\/.+-white\.svg$/);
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

  it("curates three prestige outlets for the home, in that order", () => {
    expect(homePress.map((item) => item.outlet)).toEqual([
      "Você RH (Abril)",
      "Valor Econômico, PressWorks",
      "Revista PEGN, PressWorks",
    ]);
    expect(homePress.map((item) => item.date)).toEqual(["2026-08-21", "2026-09-30", "2026-10-01"]);
    expect(homePress.map((item) => item.href)).toEqual([
      "https://vocerh.abril.com.br/futurodotrabalho/ia-pode-criar-uma-geracao-de-profissionais-que-sabe-pedir-mas-nao-sabe-pensar/",
      "https://valor.globo.com/patrocinado/pressworks/noticia/2026/09/30/ia-ganha-autonomia-e-obriga-rh-a-criar-novas-regras-de-supervisao-nas-empresas-1.ghtml",
      "https://revistapegn.globo.com/conteudo-de-marca/pressworks/noticia/2026/10/o-novo-luxo-e-o-acesso-experiencias-exclusivas-ganham-espaco-na-estrategia-das-marcas-de-alta-renda-1.ghtml",
    ]);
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
      "Saúde",
    ]);
  });

  it("lists the eight Saúde items, each with an image on disk", () => {
    const saude = setup.find((c) => c.title === "Saúde")!.items;
    expect(saude.map((i) => i.name)).toEqual([
      "APX AirFlux",
      "APX CloudTape",
      "LIQUIDZ",
      "WHOOP Life",
      "SmartGym",
      "MyFitnessPal",
      "HidrateSpark PRO 2",
      "Dreamlight 4S Pro",
    ]);
    for (const item of saude) expect(item.image).toBeDefined();
    const tumi = setup.flatMap((c) => c.items).find((i) => i.name === "Mochila Tumi Hamden Roll Top");
    expect(tumi?.image?.src).toBe("/images/setup/tumi-hamden-roll-top.webp");
    for (const item of setup.flatMap((c) => c.items)) {
      if (item.image) expect(existsSync(`public${item.image.src}`), item.image.src).toBe(true);
    }
  });

  it("keeps notes short, prices out, and links on https", () => {
    const items = setup.flatMap((c) => c.items);
    for (const item of items) expect(item.note.length).toBeLessThan(90);
    expect(JSON.stringify(setup)).not.toMatch(/Elon|Musk|SpaceX|Tesla/i);
    expect(JSON.stringify(setup.map((c) => c.items.map((i) => [i.name, i.note])))).not.toMatch(
      /R\$|\d+%|afiliad/i,
    );
    for (const item of items) if (item.href) expect(item.href).toMatch(/^https:\/\//);
  });
});

describe("livros", () => {
  it("lists the eight recommendations with a buy link each", () => {
    expect(books).toHaveLength(8);
    expect(books[0]).toMatchObject({ title: "Elon Musk", author: "Walter Isaacson" });
    for (const book of books) expect(book.href).toMatch(/^https:\/\/www\.amazon\.com\.br\/s\?k=/);
  });

  it("gives every book a real cover on disk", () => {
    for (const book of books) {
      expect(book.cover.src).toMatch(/^\/images\/books\/[a-z-]+\.webp$/);
      expect(existsSync(`public${book.cover.src}`), book.cover.src).toBe(true);
    }
  });
});

describe("mentoria", () => {
  it("offers three tiers without prices", () => {
    expect(mentoriaTiers.map((t) => t.name)).toEqual([
      "Sessão de Fronteira",
      "Programa 90 dias",
      "Advisory",
    ]);
    expect(JSON.stringify(mentoriaTiers)).not.toMatch(/R\$/);
  });

  const copy = JSON.stringify(mentoria);

  it("stays quiet: no exclamations or urgency", () => {
    expect(copy).not.toMatch(/!|transforme|últimas|corra|agora mesmo/i);
  });

  it("keeps the house rules: no dashes, prices, Hub XP, São Paulo or contato@", () => {
    expect(copy).not.toMatch(/[–—]|R\$|Hub XP|São Paulo|contato@/);
  });

  it("states the guarantee for the Programa exactly as approved", () => {
    expect(mentoria.mentoriaGarantia.promessa).toBe(
      "Se você implementar tudo conforme o plano e o percentual combinado não for atingido, faço até 4 sessões extras de 90 minutos, sem custo, nos 60 dias seguintes ao fim do Programa.",
    );
    expect(mentoria.mentoriaGarantia.conversa).toBe(
      "Antes de qualquer proposta, a gente conversa. Se não houver encaixe, eu digo não.",
    );
  });

  it("labels each button with its Formato", () => {
    for (const t of mentoria.mentoriaTiers) {
      expect(t.ctaLabel.startsWith(t.cta)).toBe(true);
      expect(t.ctaLabel).toContain(t.name);
    }
  });

  it("presents the same formation facts as the rest of the site", () => {
    expect(mentoria.mentoriaProva[0]).toBe(
      "Formação parcial em engenharia aeroespacial e graduação em Administração de Empresas pela FGV. Passei pelo mercado financeiro e pela tecnologia antes de empreender. Hoje construo empresas de tecnologia.",
    );
    expect(mentoria.mentoriaProva[0]).not.toMatch(/3 anos|sem me formar|sem se formar|matemática aplicada/i);
  });

  it("uses the recommended title, lead and home line", () => {
    expect(mentoria.mentoriaTitle).toBe("Mais eficiência.\nMais escala.\nMais margem.");
    expect(mentoria.mentoriaLead).toBe(
      "Você aplica. Eu leio pessoalmente e respondo em até 2 dias úteis. Só seguimos se fizer sentido para os dois.",
    );
    expect(mentoria.mentoriaHomeLine).toBe(
      "Se você está construindo uma empresa ou colocando IA para rodar de verdade, me conta o que está travando. Eu mesmo leio e respondo em até 2 dias úteis.",
    );
  });
});
