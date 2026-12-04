import { defineConfig, devices } from "@playwright/test";

/** Dev-server checks: React only reports hydration mismatches in development. localhost, not 127.0.0.1: dev blocks other origins. */
export default defineConfig({
  testDir: "./e2e",
  testMatch: "**/*.dev.spec.ts",
  use: { baseURL: "http://localhost:3000" },
  webServer: {
    command: "next dev",
    url: "http://localhost:3000",
    reuseExistingServer: true,
    timeout: 120_000,
  },
  projects: [
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
        // Hydration waits on the dev HMR socket, which Chrome's local-network checks can block.
        launchOptions: { args: ["--disable-features=LocalNetworkAccessChecks"] },
      },
    },
  ],
});
