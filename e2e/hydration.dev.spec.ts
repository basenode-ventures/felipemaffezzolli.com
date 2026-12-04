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
  // A reused server must be `next dev`: production never reports hydration errors.
  await expect(page.locator("nextjs-portal")).toBeAttached();
  // React marks hydrated nodes with its internal keys; wait for that instead of a fixed delay.
  await page.waitForFunction(() => Object.keys(document.body).some((key) => key.startsWith("__react")));

  expect(errors.filter((e) => /hydrat/i.test(e))).toEqual([]);
});
