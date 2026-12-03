import { expect, test } from "@playwright/test";

test("home shows name, subtitle, sections and navigation", async ({ page }) => {
  await page.goto("/");

  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  const fontPreload = page.locator('link[rel="preload"][as="font"]');
  await expect(fontPreload).toHaveCount(1);
  await expect(fontPreload).toHaveAttribute("type", "font/woff2");
  const h1 = page.getByRole("heading", { level: 1 });
  await expect(h1).toHaveText("Felipe Maffezzolli");
  await expect(page.getByText("Empreendedor global").first()).toBeVisible();
  await expect(page.getByText("Construo na fronteira.")).toBeVisible();
  await expect(page.getByText("Fundador da Hub XP")).toHaveCount(0);
  await expect(page.getByText(/São Paulo/)).toHaveCount(0);
  await expect(page.getByText(/Elon|SpaceX|Tesla|Musk/i)).toHaveCount(0);

  for (const name of [
    "Penso em escala civilizacional.",
    "Como eu penso",
    "Órbita",
    "O que construo",
    "Trajetória",
    "Contato",
  ]) {
    await expect(page.getByRole("heading", { level: 2, name })).toBeVisible();
  }
  await expect(page.getByRole("heading", { level: 2, name: "Projetos" })).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Hub XP", exact: true }).first())
    .toHaveAttribute("href", "https://www.hubxp.com.br");
  await expect(page.getByRole("link", { name: "basenode.ventures" }).first())
    .toHaveAttribute("href", "https://basenode.ventures");

  const nav = page.getByRole("navigation", { name: "Principal" });
  await expect(nav.getByRole("link", { name: "Sobre" })).toHaveAttribute("href", "/sobre");
  await expect(nav.getByRole("link", { name: "Contato" })).toHaveAttribute("href", "/contato");
  await expect(nav.getByRole("link", { name: "Projetos" })).toHaveCount(0);
});

test("home manifesto lists numbered principles", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByText("01 / 07").first()).toBeVisible();
  await expect(page.getByRole("heading", { level: 3, name: "O agora" })).toBeVisible();
  await expect(page.getByRole("heading", { level: 3, name: "O prêmio" })).toBeVisible();
  await expect(page.getByText(/máquina de vendas/i)).toBeVisible();
  await expect(page.getByText(/S = 4πr²/)).toBeVisible();
  await expect(page.getByText(/O núcleo deste site/i)).toBeVisible();
});

test("home orbit and scale use only verifiable facts", async ({ page }) => {
  await page.goto("/");

  for (const label of [
    "Engenharia Aeroespacial",
    "Mercado Financeiro",
    "Tecnologia",
    "Empreendedorismo",
  ]) {
    await expect(page.getByText(label, { exact: true })).toBeVisible();
  }
  await expect(page.getByText("3 anos, sem se formar")).toBeVisible();
  await expect(page.getByText("Matemática aplicada", { exact: true })).toBeVisible();
  await expect(page.getByText("anos de engenharia aeroespacial")).toBeVisible();
  await expect(page.getByText("princípios do manifesto")).toBeVisible();
  await expect(page.getByText(/\bformado\b|\bengenheiro\b/i)).toHaveCount(0);
  await expect(page.getByText("TODO:")).toHaveCount(0);
});

test("nav works and marks the current page", async ({ page }) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Principal" });
  await nav.getByRole("link", { name: "Contato" }).click();
  await expect(page).toHaveURL(/\/contato$/);
  await expect(nav.getByRole("link", { name: "Contato" })).toHaveAttribute("aria-current", "page");
  await page.getByRole("link", { name: "Felipe Maffezzolli" }).first().click();
  await expect(page).toHaveURL(/\/$/);
});

test("about page lists verified roles in Portuguese", async ({ page }) => {
  await page.goto("/sobre");

  await expect(page.getByRole("heading", { level: 1, name: "Quem eu sou" })).toBeVisible();
  await expect(page.getByText(/empreendedor global/i).first()).toBeVisible();
  await expect(page.getByText(/Brasileiro/i).first()).toBeVisible();
  await expect(page.getByText("Rocketseat Experts Club")).toBeVisible();
  await expect(page.getByText("set 2021 a hoje")).toBeVisible();
  await expect(page.getByText(/Criador de conteúdo/)).toBeVisible();
  await expect(page.getByText(/Fábrica de software e talentos/)).toBeVisible();
  await expect(page.getByText(/software factory|Content Creator/i)).toHaveCount(0);
  await expect(page.getByText(/São Paulo/)).toHaveCount(0);
  await expect(page.getByText(/\bformado\b|\bengenheiro\b/i)).toHaveCount(0);
  await expect(page.getByText(/Elon|SpaceX|Tesla|Musk/i)).toHaveCount(0);
});

test("projects route is gone", async ({ page }) => {
  const response = await page.goto("/projetos");
  expect(response?.status()).toBe(404);
});

test("contact page exposes verified channels", async ({ page }) => {
  await page.goto("/contato");

  await expect(page.getByRole("heading", { level: 1, name: "Vamos conversar" })).toBeVisible();
  await expect(page.getByText(/verificados/)).toHaveCount(0);
  const links: Record<string, string> = {
    "felipe@hubxp.com.br": "mailto:felipe@hubxp.com.br",
    LinkedIn: "https://www.linkedin.com/in/felipe-santana-maffezzolli/",
    Instagram: "https://www.instagram.com/felipemaffezzolli/",
    TikTok: "https://www.tiktok.com/@felipe.maffezzoll",
    X: "https://x.com/FeMaffezzolli",
    GitHub: "https://github.com/FeMaffezzolli",
  };
  for (const [name, href] of Object.entries(links)) {
    const link =
      name === "felipe@hubxp.com.br"
        ? page.getByRole("link", { name })
        : page.getByRole("link", { name: new RegExp(`^${name}\\b`) });
    await expect(link).toHaveAttribute("href", href);
  }
});

test("mobile: nav fits without horizontal scroll", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const path of ["/", "/sobre", "/contato"]) {
    await page.goto(path);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow, path).toBeLessThanOrEqual(0);
    await expect(
      page.getByRole("navigation", { name: "Principal" }).getByRole("link", { name: "Contato" }),
    ).toBeInViewport();
  }
});

test("opengraph image renders as a PNG", async ({ request }) => {
  const response = await request.get("/opengraph-image");
  expect(response.ok()).toBeTruthy();
  expect(response.headers()["content-type"]).toMatch(/image\/png/);
});
