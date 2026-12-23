import { expect, test, type Page } from "@playwright/test";

/** The module page for `slug` is showing: URL, heading and rendered deck. */
async function expectModule(page: Page, slug: string, title: string) {
  await expect(page).toHaveURL(`/m/${slug}`);
  await expect(
    page.getByRole("heading", { level: 1, name: title, exact: true }).first(),
  ).toBeVisible();
  await expect(page.locator(".reveal .slides section.present").first()).toBeVisible();
  await expect(page.getByText("Loading deck…")).toHaveCount(0);
}

const SPEC = "Start With a Spec, Not a Prompt";
const CONTEXT = "Managing Context";
const HARNESS = "The Harness Beats the Model";

let pageErrors: Error[];

test.beforeEach(({ page }) => {
  pageErrors = [];
  page.on("pageerror", (err) => pageErrors.push(err));
});

test.afterEach(() => {
  expect(pageErrors, "uncaught errors in the page").toEqual([]);
});

test("home opens a module, and next/previous move between modules", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { level: 1, name: /Drive Claude Code/ }),
  ).toBeVisible();

  await page.getByRole("main").getByRole("link", { name: SPEC }).click();
  await expectModule(page, "prompt-spec", SPEC);

  // The prev/next bar is the <nav> inside <main>; the title bar has its own.
  const pager = page.getByRole("main").getByRole("navigation");
  await pager.getByRole("link").click(); // first module: only "next"
  await expectModule(page, "managing-context", CONTEXT);

  await pager.getByRole("link").first().click(); // "previous"
  await expectModule(page, "prompt-spec", SPEC);

  await page.goBack();
  await expectModule(page, "managing-context", CONTEXT);
});

test("a module URL loads directly", async ({ page }) => {
  await page.goto("/m/harness");
  await expectModule(page, "harness", HARNESS);
});
