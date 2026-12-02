import { expect, test } from "@playwright/test";

test("home shows name, subtitle, sections and navigation", async ({ page }) => {
  await page.goto("/");

  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  const fontPreload = page.locator('link[rel="preload"][as="font"]');
  await expect(fontPreload).toHaveCount(1);
  await expect(fontPreload).toHaveAttribute("type", "font/woff2");
  const h1 = page.getByRole("heading", { level: 1 });
  await expect(h1).toHaveText("Felipe Maffezzolli");
  await expect(page.getByText("Fundador da Hub XP").first()).toBeVisible();

  for (const name of ["Projetos", "Trajetória", "Contato"]) {
    await expect(page.getByRole("heading", { level: 2, name })).toBeVisible();
  }
  await expect(page.getByRole("link", { name: "Hub XP", exact: true }).first())
    .toHaveAttribute("href", "https://www.hubxp.com.br");

  const nav = page.getByRole("navigation", { name: "Principal" });
  await expect(nav.getByRole("link", { name: "Sobre" })).toHaveAttribute("href", "/sobre");
  await expect(nav.getByRole("link", { name: "Projetos" })).toHaveAttribute("href", "/projetos");
  await expect(nav.getByRole("link", { name: "Contato" })).toHaveAttribute("href", "/contato");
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
  await expect(page.getByText("Rocketseat Experts Club")).toBeVisible();
  await expect(page.getByText("set 2021 a hoje")).toBeVisible();
  await expect(page.getByText(/Criador de conteúdo/)).toBeVisible();
  await expect(page.getByText(/Fábrica de software e talentos/)).toBeVisible();
  await expect(page.getByText(/software factory|Content Creator/i)).toHaveCount(0);
});

test("projects page lists companies with working links", async ({ page }) => {
  await page.goto("/projetos");

  await expect(page.getByRole("heading", { level: 1, name: "O que construo" })).toBeVisible();

  const expected: Record<string, string> = {
    "Hub XP": "https://www.hubxp.com.br",
    Élégant: "https://elegant.club",
    "4ever": "https://use4ever.com",
    Prontu: "https://useprontu.com.br",
    "7Group": "https://7group.com.br",
  };
  for (const [name, href] of Object.entries(expected)) {
    const heading = page.getByRole("heading", { level: 2, name });
    await expect(heading).toBeVisible();
    await expect(heading.getByRole("link", { name })).toHaveAttribute("href", href);
  }
  await expect(
    page.getByText("Produtora 360º de eventos corporativos e sociais."),
  ).toBeVisible();
  await expect(page.getByText(/métricas inventadas/)).toHaveCount(0);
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
  for (const path of ["/", "/sobre", "/projetos", "/contato"]) {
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
