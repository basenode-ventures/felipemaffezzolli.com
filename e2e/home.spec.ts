import { expect, test } from "@playwright/test";

test("home shows name, one quiet line, sections and navigation", async ({ page }) => {
  await page.goto("/");

  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  const fontPreload = page.locator('link[rel="preload"][as="font"]');
  await expect(fontPreload.first()).toBeAttached();
  await expect(fontPreload.first()).toHaveAttribute("type", "font/woff2");
  const h1 = page.getByRole("heading", { level: 1 });
  await expect(h1).toHaveText("Felipe Maffezzolli");
  await expect(page.getByText("Construo empresas de tecnologia. E posso ajudar a sua.")).toBeVisible();
  await expect(page.getByText("Fundador da Hub XP")).toHaveCount(0);
  await expect(page.getByText(/São Paulo/)).toHaveCount(0);
  await expect(page.getByText(/Elon|SpaceX|Tesla|Musk/i)).toHaveCount(0);
  await expect(
    page.getByText(/empreendedor global|escala civilizacional|várias empresas(?! na AWS)/i),
  ).toHaveCount(0);

  await expect(page.getByRole("img", { name: /^Felipe Maffezzolli no palco/ })).toBeVisible();
  for (const name of ["Empresas", "Na mídia", "Manifesto", "Mentoria"]) {
    await expect(page.getByRole("heading", { level: 2, name })).toBeAttached();
  }
  await expect(
    page.getByText(
      "Se você está construindo uma empresa ou colocando IA para rodar de verdade, me conta o que está travando. Eu mesmo leio e respondo em até 2 dias úteis.",
    ),
  ).toBeVisible();
  await expect(page.getByText(/Precisamos de mais gente na fronteira do conhecimento\.$/)).toBeVisible();
  await expect(page.locator("footer#contato")).toContainText("contato@felipemaffezzolli.com");
  await expect(page.getByText("Front in Floripa, 2025. Com Paulo G. De Mitri, Vercel.")).toBeAttached();
  // Prices live only on /mentoria.
  await expect(page.getByText(/R\$/)).toHaveCount(0);
  await expect(page.getByRole("heading", { level: 2, name: "Projetos" })).toHaveCount(0);

  const companies: Record<string, string> = {
    "Hub XP": "https://www.hubxp.com.br",
    "basenode.ventures": "https://basenode.ventures",
    "Élégant": "https://elegant.club",
    "7Group": "https://7group.com.br",
    Prontu: "https://useprontu.com.br",
    CDILSON: "https://cdilson.com.br",
    Skinshot: "https://skinshot.care",
    Toki: "https://www.apptoki.com.br",
  };
  const empresas = page.getByRole("region", { name: "Empresas" });
  for (const [name, href] of Object.entries(companies)) {
    const link = empresas.getByRole("link", { name: new RegExp(`^${name}`) });
    await expect(link).toHaveAttribute("href", href);
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
  }

  const midia = page.getByRole("region", { name: "Na mídia" });
  const homePressItems = midia.getByRole("listitem");
  await expect(homePressItems).toHaveCount(3);
  await expect(homePressItems.locator("time")).toHaveText(["21/08/2026", "30/09/2026", "01/10/2026"]);
  await expect(homePressItems.nth(0).getByRole("link")).toHaveAttribute(
    "href",
    "https://vocerh.abril.com.br/futurodotrabalho/ia-pode-criar-uma-geracao-de-profissionais-que-sabe-pedir-mas-nao-sabe-pensar/",
  );
  await expect(homePressItems.nth(1).getByRole("link")).toHaveAttribute(
    "href",
    "https://valor.globo.com/patrocinado/pressworks/noticia/2026/09/30/ia-ganha-autonomia-e-obriga-rh-a-criar-novas-regras-de-supervisao-nas-empresas-1.ghtml",
  );
  await expect(homePressItems.nth(2).getByRole("link")).toHaveAttribute(
    "href",
    "https://revistapegn.globo.com/conteudo-de-marca/pressworks/noticia/2026/10/o-novo-luxo-e-o-acesso-experiencias-exclusivas-ganham-espaco-na-estrategia-das-marcas-de-alta-renda-1.ghtml",
  );
  await expect(midia.getByText("conteúdo de marca")).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Todas as publicações" })).toHaveAttribute("href", "/na-midia");
  await expect(page.getByRole("link", { name: "Conhecer a mentoria" })).toHaveAttribute("href", "/mentoria");
  await expect(page.getByRole("link", { name: "Ler o manifesto" })).toHaveAttribute("href", "/sobre#manifesto");
  await expect(page.locator("footer").getByRole("link", { name: "Setup" })).toHaveCount(0);

  const nav = page.getByRole("navigation", { name: "Principal" });
  for (const [name, href] of [
    ["Sobre", "/sobre"],
    ["Blog", "/blog"],
    ["Livros", "/livros"],
    ["Mentoria", "/mentoria"],
    ["Mídia", "/na-midia"],
    ["Setup", "/setup"],
  ]) {
    await expect(nav.getByRole("link", { name })).toHaveAttribute("href", href);
  }
  await expect(nav.getByRole("link", { name: "Projetos" })).toHaveCount(0);
});

test("na mídia lists every publication and marks brand content", async ({ page }) => {
  await page.goto("/na-midia");

  await expect(page.getByRole("heading", { level: 1, name: "Na mídia" })).toBeVisible();
  await expect(page.getByRole("main").getByRole("listitem")).toHaveCount(10);
  await expect(page.getByText("conteúdo de marca")).toHaveCount(2);
  await expect(page.locator("main time").first()).toHaveText("19/10/2026");
  await expect(page.locator("main time").last()).toHaveText("16/07/2026");
});

test("home press section fits from 320 to 1920 without brand labels", async ({ page }) => {
  await page.goto("/");
  const midia = page.getByRole("region", { name: "Na mídia" });

  for (const width of [320, 375, 1280, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow, `${width}px`).toBeLessThanOrEqual(0);
    await expect(midia.getByRole("listitem")).toHaveCount(3);
    await expect(midia.getByText("conteúdo de marca")).toHaveCount(0);
  }
});

test("mentoria shows its sections in order and three tiers, each opening its Aplicação", async ({ page }) => {
  await page.goto("/mentoria");

  await expect(page).toHaveTitle(/^Mentoria para quem dirige uma empresa/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Mais eficiência.\nMais escala.\nMais margem.",
  );
  await expect(page.getByRole("img", { name: /^Felipe Maffezzolli/ })).toBeVisible();
  await expect(page.locator("main section > header h2")).toHaveText([
    "Para quem",
    "O que você leva",
    "Como funciona",
    "De onde eu falo",
    "Formatos",
    "Junto com o Programa",
    "Garantia",
    "Vagas e prazo",
  ]);
  await expect(page.getByRole("link", { name: "Ver todas as publicações" })).toHaveAttribute("href", "/na-midia");
  await expect(page.getByText(/Formação parcial em engenharia aeroespacial/)).toBeVisible();
  await expect(page.getByText(/graduação em Administração de Empresas pela FGV/)).toBeVisible();
  await expect(page.getByText(/matemática aplicada/i)).toHaveCount(0);

  for (const [name, cta, label] of [
    ["Sessão de Fronteira", "Aplicar para a Sessão", "Aplicar para a Sessão de Fronteira"],
    ["Programa 90 dias", "Aplicar para o Programa", "Aplicar para o Programa 90 dias"],
    ["Advisory", "Aplicar para o Advisory", "Aplicar para o Advisory"],
  ]) {
    await expect(page.getByRole("heading", { level: 3, name })).toBeVisible();
    const button = page.getByRole("button", { name: label, exact: true });
    await expect(button).toBeVisible();
    await expect(button).toHaveText(cta);
  }
  await expect(
    page.getByText(
      "Se você implementar tudo conforme o plano e o percentual combinado não for atingido, faço até 4 sessões extras de 90 minutos, sem custo, nos 60 dias seguintes ao fim do Programa.",
    ),
  ).toBeVisible();
  // Prices are never published; they come up in the first conversation.
  await expect(page.getByText(/a partir de|R\$ \d+\.\d{3}/)).toHaveCount(0);
  await expect(page.getByText(/^Não publico preço\./)).toBeVisible();
  await expect(page.getByRole("main").getByText(/!|Hub XP|São Paulo|contato@/)).toHaveCount(0);
});

test("the Aplicação validates on the server and never fails silently", async ({ page }) => {
  await page.goto("/mentoria?utm_source=e2e");
  await page.getByRole("button", { name: "Aplicar para o Programa 90 dias" }).click();

  const dialog = page.getByRole("dialog", { name: "Programa 90 dias" });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByText("Eu leio tudo pessoalmente.")).toBeVisible();
  await expect(dialog.getByLabel("Formato")).toHaveValue("Programa 90 dias");

  await dialog.getByLabel("Nome", { exact: true }).fill("Ana Souza");
  await dialog.getByLabel("E-mail", { exact: true }).fill("ana@acme.com.br");
  await dialog.getByLabel("Empresa", { exact: true }).fill("Acme");
  await dialog.getByLabel("Site da empresa").fill("acme");
  await dialog.getByLabel("Cargo", { exact: true }).fill("CEO");
  await dialog.getByLabel("Faturamento anual").selectOption("R$ 5–20 mi");
  await dialog.getByLabel(/O que você quer resolver/).fill("Montar o time de vendas.");
  await dialog.getByRole("button", { name: "Enviar aplicação" }).click();
  await expect(dialog.getByText("Use o endereço do site, ex.: empresa.com.br.")).toBeVisible();
  await expect(dialog.getByLabel("Site da empresa")).toHaveAttribute("aria-invalid", "true");

  // No channel is configured in tests, so every send fails and the visitor gets the direct email.
  await dialog.getByLabel("Site da empresa").fill("acme.com.br");
  await dialog.getByRole("button", { name: "Enviar aplicação" }).click();
  await expect(dialog.getByRole("alert")).toHaveText(
    "Não consegui enviar agora. Escreva direto para contato@felipemaffezzolli.com.",
  );
  await expect(dialog.getByRole("alert").getByRole("link")).toHaveAttribute("href", "mailto:contato@felipemaffezzolli.com");

  await dialog.getByRole("button", { name: "Fechar" }).click();
  await expect(dialog).toBeHidden();
});

test("setup lists categories as headings", async ({ page }) => {
  await page.goto("/setup");

  await expect(page.getByRole("heading", { level: 1, name: "Setup" })).toBeVisible();
  await expect(page.getByText("O que uso para trabalhar, criar, viajar e cuidar da saúde.")).toBeVisible();
  await expect(page.locator("main section > header h2")).toHaveText([
    "Mesa e trabalho",
    "Câmera e criação",
    "Áudio",
    "Software e IA",
    "Viagem e dia a dia",
    "Saúde",
  ]);
  await expect(page.getByText(/Herman Miller Aeron/)).toBeVisible();
  await expect(page.getByRole("link", { name: "Site oficial: WHOOP Life" })).toHaveAttribute(
    "href",
    "https://www.whoop.com/us/en/",
  );
  const saude = page.locator("main section").filter({ has: page.getByRole("heading", { level: 2, name: "Saúde" }) });
  await expect(saude.getByRole("listitem")).toHaveCount(8);
  for (const name of ["WHOOP Life", "MyFitnessPal", "Dreamlight 4S Pro"]) {
    await expect(saude.getByText(name, { exact: true })).toBeVisible();
  }
  await expect(page.getByRole("link", { name: /Ver na Amazon: Mochila Tumi Hamden Roll Top/ })).toHaveAttribute(
    "href",
    "https://www.amazon.com.br/s?k=Tumi%20Hamden%20Roll%20Top",
  );
  // Every product shot decodes (lazy images scrolled into view first).
  const images = page.locator("main li img");
  for (const img of await images.all()) {
    await img.scrollIntoViewIfNeeded();
    await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
  }
  await expect(page.getByRole("link", { name: /Ver na Amazon: Cadeira Herman Miller Aeron/ })).toHaveAttribute(
    "href",
    "https://www.amazon.com.br/s?k=Herman%20Miller%20Aeron",
  );
});

test("home shows one principle; the full manifesto lives on /sobre", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("S = 4πr²")).toBeVisible();
  await expect(page.getByText(/máquina de vendas|gente rica|O núcleo deste site/i)).toHaveCount(0);
  await expect(page.getByText("TODO")).toHaveCount(0);

  await page.goto("/sobre");
  const manifesto = page.locator("#manifesto");
  await expect(manifesto.getByRole("heading", { level: 3 })).toHaveCount(6);
  await expect(manifesto.getByRole("heading", { level: 3, name: "Agora" })).toBeAttached();
  await expect(manifesto.getByRole("heading", { level: 3, name: "Progresso" })).toBeAttached();
});

test("livros lists eight books with buy links", async ({ page }) => {
  await page.goto("/livros");
  await expect(page.getByRole("heading", { level: 1, name: "Livros" })).toBeVisible();
  await expect(page.getByRole("heading", { level: 2 })).toHaveCount(8);
  await expect(page.getByRole("link", { name: "Comprar De Zero a Um" })).toHaveAttribute(
    "href",
    /^https:\/\/www\.amazon\.com\.br\/s\?k=/,
  );
  const covers = page.getByRole("img", { name: /^Capa de .+, de .+/ });
  await expect(covers).toHaveCount(8);
  await expect(page.getByRole("img", { name: "Capa de Sapiens, de Yuval Noah Harari" })).toBeAttached();
  for (const cover of await covers.all()) {
    await cover.scrollIntoViewIfNeeded();
    await expect.poll(() => cover.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
    // Colorful covers: no grayscale filter anywhere on the image.
    expect(await cover.evaluate((el) => getComputedStyle(el).filter)).toBe("none");
  }
});

test("llms-full.txt carries the full text of the article on the page", async ({ page, request }) => {
  const full = await (await request.get("/llms-full.txt")).text();
  await page.goto("/blog/ventures-na-aws");
  const blocks = await page.locator("article > div").locator("h2, p").allTextContents();
  expect(blocks.length).toBeGreaterThan(10);
  for (const block of blocks) expect(full, block).toContain(block.replace(/\s+/g, " ").trim());
});

test("blog links to the AWS guide and both static downloads", async ({ page }) => {
  await page.goto("/blog");
  await expect(page.getByRole("heading", { level: 1, name: "Blog" })).toBeVisible();
  await page.getByRole("link", { name: /Como organizar várias empresas na AWS/i }).click();
  await expect(page).toHaveURL(/blog\/ventures-na-aws$/);
  await expect(page.locator("article h1")).toHaveText("Como organizar várias empresas na AWS");
  for (const ext of ["pdf", "zip"]) {
    const href = await page.locator('article a[download][href$=".' + ext + '"]').getAttribute("href");
    expect(href).toMatch(/^\/downloads\//);
    const response = await page.request.get(href!);
    expect(response.ok()).toBeTruthy();
    expect((await response.body()).subarray(0, 2).toString()).toBe(ext === "pdf" ? "%P" : "PK");
  }
});

test("contato redirects to the footer", async ({ page }) => {
  await page.goto("/contato");
  await expect(page).toHaveURL(/\/#contato$/);
});

test("about page path uses only verifiable facts", async ({ page }) => {
  await page.goto("/sobre");

  for (const label of [
    "Engenharia Aeroespacial",
    "Administração de Empresas",
    "Mercado Financeiro",
    "Tecnologia",
    "Empreendedorismo",
  ]) {
    await expect(page.getByText(label, { exact: true })).toBeVisible();
  }
  await expect(page.getByText("Formação parcial", { exact: true })).toBeVisible();
  await expect(page.getByText("FGV", { exact: true })).toBeVisible();
  await expect(page.getByText(/matemática aplicada/i)).toHaveCount(0);
  await expect(page.getByText(/\bformado\b|\bengenheiro\b/i)).toHaveCount(0);
});

test("nav works and marks the current page", async ({ page }) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Principal" });
  await nav.getByRole("link", { name: "Livros" }).click();
  await expect(page).toHaveURL(/\/livros$/);
  await expect(nav.getByRole("link", { name: "Livros" })).toHaveAttribute("aria-current", "page");
  await page.getByRole("link", { name: "Felipe Maffezzolli" }).first().click();
  await expect(page).toHaveURL(/\/$/);
});

test("about page shows the bio in Portuguese, without the Trabalho section", async ({ page }) => {
  await page.goto("/sobre");

  await expect(page.getByRole("heading", { level: 1, name: "Sobre" })).toBeVisible();
  await expect(page.getByRole("img", { name: /^Felipe Maffezzolli de braços cruzados/ })).toBeVisible();
  await expect(page.getByText(/Formação parcial em engenharia aeroespacial/).first()).toBeVisible();
  await expect(page.getByText(/graduação em Administração de Empresas pela FGV/).first()).toBeVisible();
  await expect(page.getByRole("heading", { name: "Trabalho" })).toHaveCount(0);
  await expect(page.getByText(/software factory|Content Creator/i)).toHaveCount(0);
  await expect(page.getByText(/São Paulo/)).toHaveCount(0);
  await expect(page.getByText(/\bformado\b|\bengenheiro\b/i)).toHaveCount(0);
  await expect(page.getByText(/Elon|SpaceX|Tesla|Musk/i)).toHaveCount(0);
});

test("projects route is gone", async ({ page }) => {
  const response = await page.goto("/projetos");
  expect(response?.status()).toBe(404);
});

test("contact email stays on one line from 320 to 1920", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const mail = page.locator("footer#contato").getByRole("link", { name: "contato@felipemaffezzolli.com" });

  for (const width of [320, 375, 768, 1280, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    const metrics = await mail.evaluate((el) => {
      const lineHeight = Number.parseFloat(getComputedStyle(el).lineHeight);
      const { height } = el.getBoundingClientRect();
      return { height, lineHeight, scrollWidth: el.scrollWidth, clientWidth: el.clientWidth };
    });
    expect(Math.abs(metrics.height - metrics.lineHeight), `${width}px height`).toBeLessThan(1);
    expect(metrics.scrollWidth, `${width}px overflow`).toBeLessThanOrEqual(metrics.clientWidth);
  }
});

test("footer exposes verified channels", async ({ page }) => {
  await page.goto("/");
  const footer = page.locator("footer#contato");
  await expect(page.getByText(/verificados/)).toHaveCount(0);
  const links: Record<string, string> = {
    "contato@felipemaffezzolli.com": "mailto:contato@felipemaffezzolli.com",
    LinkedIn: "https://www.linkedin.com/in/felipe-santana-maffezzolli/",
    Instagram: "https://www.instagram.com/felipemaffezzolli/",
    TikTok: "https://www.tiktok.com/@felipe.maffezzolli",
    X: "https://x.com/FeMaffezzolli",
    GitHub: "https://github.com/FeMaffezzolli",
  };
  for (const [name, href] of Object.entries(links)) {
    const link =
      name === "contato@felipemaffezzolli.com"
        ? footer.getByRole("link", { name })
        : footer.getByRole("link", { name: new RegExp(`^${name}\\b`) });
    await expect(link).toHaveAttribute("href", href);
  }
});

test("mobile: nav fits without horizontal scroll", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const path of ["/", "/sobre", "/blog", "/blog/ventures-na-aws", "/livros", "/na-midia", "/mentoria", "/setup"]) {
    await page.goto(path);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow, path).toBeLessThanOrEqual(0);
    await expect(
      page.getByRole("navigation", { name: "Principal" }).getByRole("link", { name: "Setup" }),
    ).toBeInViewport();
  }
});

test("opengraph image renders as a PNG", async ({ request }) => {
  const response = await request.get("/opengraph-image");
  expect(response.ok()).toBeTruthy();
  expect(response.headers()["content-type"]).toMatch(/image\/png/);
});

test("page titles paint above their header photo", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const path of ["/mentoria", "/sobre", "/setup"]) {
    await page.goto(path);
    const onTop = await page.getByRole("heading", { level: 1 }).evaluate((h1) => {
      // The glyphs, not the box: a long title can run past its grid column.
      const range = document.createRange();
      range.selectNodeContents(h1);
      const box = range.getBoundingClientRect();
      const hit = document.elementFromPoint(box.right - 4, box.top + box.height / 2);
      return hit === h1 || h1.contains(hit);
    });
    expect(onTop, path).toBe(true);
  }
});
