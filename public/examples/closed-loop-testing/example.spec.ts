import { test, expect } from "@playwright/test";

/**
 * A closed-loop test: it describes the behavior precisely, so the agent can run
 * it, read the failure, fix the code, and run it again — iterating to green
 * without a human in the loop for each round.
 *
 * Run:  npx playwright test example.spec.ts
 * The agent reads the assertion messages and (with Playwright MCP) can also
 * drive the page and read back an accessibility snapshot to see *why* it failed.
 */

test.describe("login flow", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/login");
  });

  test("rejects an empty submission with a visible error", async ({ page }) => {
    await page.getByRole("button", { name: "Sign in" }).click();
    // Assert on user-visible behavior, not implementation details:
    await expect(page.getByRole("alert")).toHaveText(/email is required/i);
  });

  test("signs in a valid user and lands on the dashboard", async ({ page }) => {
    await page.getByLabel("Email").fill("dev@example.com");
    await page.getByLabel("Password").fill("correct horse battery staple");
    await page.getByRole("button", { name: "Sign in" }).click();

    await expect(page).toHaveURL(/\/dashboard$/);
    await expect(
      page.getByRole("heading", { name: /welcome back/i }),
    ).toBeVisible();
  });

  test("keeps the submit button reachable by keyboard", async ({ page }) => {
    // Accessibility is behavior too — cheap to assert, easy to regress.
    await page.getByLabel("Email").focus();
    await page.keyboard.press("Tab"); // → password
    await page.keyboard.press("Tab"); // → submit
    await expect(page.getByRole("button", { name: "Sign in" })).toBeFocused();
  });
});
