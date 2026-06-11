import { expect, test } from "./fixtures";

interface RegistryIndex {
  items: { name: string; type: string }[];
}

test("registry index resolves with every item", async ({ page, request }) => {
  await page.goto("/");
  const response = await request.get("/r/registry.json");
  expect(response.ok()).toBe(true);
  const index = (await response.json()) as RegistryIndex;
  expect(index.items.length).toBeGreaterThanOrEqual(41);

  const names = new Set(index.items.map((item) => item.name));
  for (const expected of [
    "tokens",
    "utils",
    "button",
    "knob",
    "chat-message",
  ]) {
    expect(names.has(expected), `missing ${expected}`).toBe(true);
  }
});

test("every registry item serves valid JSON with content", async ({
  page,
  request,
}) => {
  await page.goto("/");
  const index = (await (
    await request.get("/r/registry.json")
  ).json()) as RegistryIndex;

  for (const item of index.items) {
    const response = await request.get(`/r/${item.name}.json`);
    expect(response.ok(), `/r/${item.name}.json`).toBe(true);
    const payload = (await response.json()) as {
      name: string;
      files?: { content?: string }[];
    };
    expect(payload.name).toBe(item.name);
    for (const file of payload.files ?? []) {
      expect(
        file.content?.length ?? 0,
        `${item.name} file content`,
      ).toBeGreaterThan(0);
    }
  }
});

test("agent surface responds", async ({ page, request }) => {
  await page.goto("/");
  for (const path of [
    "/llms.txt",
    "/llms-full.txt",
    "/sitemap.xml",
    "/robots.txt",
  ]) {
    const response = await request.get(path);
    expect(response.ok(), path).toBe(true);
  }
  const llms = await (await request.get("/llms.txt")).text();
  expect(llms).toContain("# Emboss");
  expect(llms).toContain("@emboss/button");
});
