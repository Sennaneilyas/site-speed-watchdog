import { defineConfig, devices } from "@playwright/test";

// Not 3000, so the tests can run next to "pnpm dev"
const port = 3100;
const isCI = Boolean(process.env["CI"]);

export default defineConfig({
  testDir: "./e2e",
  forbidOnly: isCI,
  retries: isCI ? 1 : 0,
  reporter: isCI ? [["list"], ["html", { open: "never" }]] : "list",
  use: { baseURL: `http://127.0.0.1:${port}`, trace: "on-first-retry" },
  projects: [{ name: "chromium", use: devices["Desktop Chrome"] }],
  webServer: {
    command: `pnpm run start --port ${port}`,
    url: `http://127.0.0.1:${port}/fr`,
    reuseExistingServer: false,
  },
});
