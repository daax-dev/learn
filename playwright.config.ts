import { defineConfig, devices } from "@playwright/test";

const url = "http://127.0.0.1:41739";

// Runs against the production build in dist/ (`npm run test:e2e` builds first).
export default defineConfig({
  testDir: "./tests",
  forbidOnly: !!process.env.CI,
  workers: 1,
  reporter: "list",
  use: { baseURL: url },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command:
      "npm run preview -- --host 127.0.0.1 --port 41739 --strictPort",
    url,
    reuseExistingServer: false,
  },
});
