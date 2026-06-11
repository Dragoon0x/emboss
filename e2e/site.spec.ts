import { expect, test } from "./fixtures";

test("landing page renders every section", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "State is depth." }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Press the keycap" }),
  ).toBeVisible();
  for (const heading of [
    "One light. Every shadow.",
    "Every component. Live, in place.",
    "Make it yours.",
    "Installed into your codebase, not around it.",
    "Fair questions.",
  ]) {
    await expect(page.getByRole("heading", { name: heading })).toBeAttached();
  }
});

test("docs index and a component page render", async ({ page }) => {
  await page.goto("/docs");
  await expect(
    page.getByRole("heading", { name: "Introduction" }),
  ).toBeVisible();

  await page.goto("/docs/components/knob");
  await expect(
    page.getByRole("heading", { level: 1, name: "Knob" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Installation" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "API reference" }),
  ).toBeVisible();
});

test("scheme toggle flips and persists across reload", async ({ page }) => {
  await page.goto("/");
  const html = page.locator("html");
  const initiallyDark = await html.evaluate((el) =>
    el.classList.contains("dark"),
  );

  await page.getByRole("button", { name: "Toggle color scheme" }).click();
  await expect(html).toHaveClass(initiallyDark ? /^(?!.*dark).*$/ : /dark/);

  await page.reload();
  const afterReload = await html.evaluate((el) =>
    el.classList.contains("dark"),
  );
  expect(afterReload).toBe(!initiallyDark);
});

test("404 page is machined", async ({ page }) => {
  test.info().annotations.push({
    type: "allow-problem",
    description: "this-page-was-never-machined|status of 404",
  });
  const response = await page.goto("/this-page-was-never-machined", {
    waitUntil: "domcontentloaded",
  });
  expect(response?.status()).toBe(404);
  await expect(
    page.getByRole("heading", { name: "This page was never machined." }),
  ).toBeVisible();
});
