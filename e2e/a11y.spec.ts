import AxeBuilder from "@axe-core/playwright";
import type { Page } from "@playwright/test";
import { components } from "../content/manifest";
import { expect, test } from "./fixtures";

async function expectNoViolations(page: Page) {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa"])
    .analyze();
  const report = results.violations
    .map(
      (violation) =>
        `${violation.id}: ${violation.help} → ${violation.nodes
          .map((node) => node.target.join(" "))
          .join(", ")}`,
    )
    .join("\n");
  expect(results.violations, report).toEqual([]);
}

test("landing page passes axe in light mode", async ({ page }) => {
  await page.goto("/");
  await expectNoViolations(page);
});

test("landing page passes axe in dark mode", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Toggle color scheme" }).click();
  await expect(page.locator("html")).toHaveClass(/dark/);
  await expectNoViolations(page);
});

test("docs index passes axe", async ({ page }) => {
  await page.goto("/docs");
  await expectNoViolations(page);
});

for (const entry of components) {
  test(`docs page for ${entry.slug} passes axe`, async ({ page }) => {
    await page.goto(`/docs/components/${entry.slug}`);
    await expect(
      page.getByRole("heading", { name: "API reference" }),
    ).toBeAttached();
    await expectNoViolations(page);
  });
}
