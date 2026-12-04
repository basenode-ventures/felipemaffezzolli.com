import { expect, test } from "@playwright/test";

// Browser extensions (ClickUp, Grammarly, password managers) write attributes on <body>
// before React hydrates. That must not surface as a hydration error.
test("an extension touching <body> before hydration causes no hydration error", async ({ page }) => {
  await page.route("**/", async (route) => {
    const response = await route.fetch();
    const html = (await response.text()).replace("<body>", '<body class="clickup-chrome-ext_installed">');
    await route.fulfill({ response, body: html });
  });

  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });

  await page.goto("/");
  await expect(page.locator("body")).toHaveClass(/clickup-chrome-ext_installed/);
  await page.waitForTimeout(1500);

  expect(errors.filter((e) => /hydrat/i.test(e))).toEqual([]);
});
