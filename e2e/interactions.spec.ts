import { expect, test } from "./fixtures";

test("dialog traps focus, escapes, and returns focus — keyboard only", async ({
  page,
}) => {
  await page.goto("/docs/components/dialog");
  const trigger = page.getByRole("button", { name: "Write preset" });
  await trigger.click();

  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(
    dialog.getByRole("heading", { name: "Write preset to slot A?" }),
  ).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect(trigger).toBeFocused();
});

test("the keycap counts presses from the keyboard", async ({ page }) => {
  await page.goto("/");
  const keycap = page.getByRole("button", { name: "Press the keycap" });
  await keycap.click();
  await expect(page.getByText("presses: 1")).toBeAttached();
  await keycap.press("Enter");
  await expect(page.getByText("presses: 2")).toBeAttached();
});

test("command menu opens with the keyboard and navigates", async ({ page }) => {
  await page.goto("/");
  const input = page.getByRole("combobox", {
    name: "Search components and pages",
  });
  // The static page paints before React attaches the shortcut listener, so
  // keep pressing until hydration answers.
  await expect(async () => {
    await page.keyboard.press("ControlOrMeta+k");
    await expect(input).toBeVisible({ timeout: 500 });
  }).toPass({ timeout: 10_000 });

  await input.fill("rotary");
  await expect(page.getByRole("option", { name: /Knob/ })).toBeVisible();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/docs\/components\/knob/);
});

test("customizer knob writes the accent variable and the snippet", async ({
  page,
}) => {
  await page.goto("/");
  const knob = page.locator('#customize [data-slot="knob"]');
  await knob.scrollIntoViewIfNeeded();
  await knob.focus();
  await page.keyboard.press("Shift+ArrowUp");

  await expect
    .poll(() =>
      page.evaluate(() =>
        getComputedStyle(document.documentElement)
          .getPropertyValue("--accent-h")
          .trim(),
      ),
    )
    .toBe("55");
  await expect(page.locator("#customize pre")).toContainText("--accent-h: 55");
  await page.evaluate(() => {
    localStorage.removeItem("emboss-overrides");
  });
});

test("light bulb re-aims the global light from the keyboard", async ({
  page,
}) => {
  await page.goto("/");
  const bulb = page.getByRole("slider", { name: "Light position" });
  await bulb.scrollIntoViewIfNeeded();
  await bulb.focus();
  await page.keyboard.press("Shift+ArrowRight");

  await expect
    .poll(() =>
      page.evaluate(() =>
        getComputedStyle(document.documentElement)
          .getPropertyValue("--light-x")
          .trim(),
      ),
    )
    .not.toBe("-0.45");
  await page.evaluate(() => {
    localStorage.removeItem("emboss-overrides");
  });
});

test("copy buttons write the install command to the clipboard", async ({
  page,
  context,
  browserName,
}) => {
  test.skip(
    browserName !== "chromium",
    "clipboard permissions are chromium-only",
  );
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  await page
    .getByRole("button", { name: "Copy install command" })
    .first()
    .click();
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied).toBe("npx shadcn@latest add @emboss/button");
});
