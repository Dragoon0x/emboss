/**
 * Cross-checks the content manifest against the filesystem, the demo loader
 * map, and registry.json — so a component cannot exist in one layer without
 * existing in all of them.
 */
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { componentBySlug, components, docsPages } from "../content/manifest";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const errors: string[] = [];

function fail(message: string) {
  errors.push(message);
}

interface RegistryItem {
  name: string;
  type: string;
  files?: { path: string }[];
}

const registry = JSON.parse(
  readFileSync(path.join(ROOT, "registry.json"), "utf8"),
) as { items: RegistryItem[] };
const registryByName = new Map(registry.items.map((item) => [item.name, item]));

const loadersSource = readFileSync(
  path.join(ROOT, "demos", "loaders.tsx"),
  "utf8",
);

const slugs = new Set<string>();
for (const entry of components) {
  if (slugs.has(entry.slug)) fail(`duplicate manifest slug: ${entry.slug}`);
  slugs.add(entry.slug);

  const item = registryByName.get(entry.slug);
  if (!item) {
    fail(`${entry.slug}: no registry item with this name`);
  } else {
    const itemFiles = new Set((item.files ?? []).map((file) => file.path));
    for (const file of entry.registryFiles) {
      if (!itemFiles.has(file)) {
        fail(
          `${entry.slug}: manifest registryFiles lists ${file} but the registry item does not`,
        );
      }
    }
  }

  for (const file of entry.registryFiles) {
    if (!existsSync(path.join(ROOT, file))) {
      fail(`${entry.slug}: missing registry file ${file}`);
    }
  }

  const demoIds = new Set<string>();
  if (entry.demos.length === 0) fail(`${entry.slug}: no demos declared`);
  for (const demo of entry.demos) {
    if (demoIds.has(demo.id))
      fail(`${entry.slug}: duplicate demo id ${demo.id}`);
    demoIds.add(demo.id);
    if (!existsSync(path.join(ROOT, demo.file))) {
      fail(`${entry.slug}: missing demo file ${demo.file}`);
    }
    const loaderKey = `"${entry.slug}/${demo.id}"`;
    if (!loadersSource.includes(loaderKey)) {
      fail(`${entry.slug}: demos/loaders.tsx has no entry for ${loaderKey}`);
    }
  }

  if (!existsSync(path.join(ROOT, "demos", entry.slug, "usage.tsx"))) {
    fail(`${entry.slug}: missing demos/${entry.slug}/usage.tsx`);
  }

  for (const related of entry.related ?? []) {
    if (!componentBySlug.has(related)) {
      fail(`${entry.slug}: related slug ${related} does not exist`);
    }
  }
}

// Every registry:ui item must be documented in the manifest.
for (const item of registry.items) {
  if (item.type === "registry:ui" && !slugs.has(item.name)) {
    fail(`registry item ${item.name} has no manifest entry`);
  }
}

// Every getting-started page in the manifest must have a route on disk.
for (const page of docsPages) {
  const route = page.slug
    ? path.join(ROOT, "app", "docs", page.slug, "page.tsx")
    : path.join(ROOT, "app", "docs", "page.tsx");
  if (!existsSync(route)) {
    fail(`docs page ${page.slug || "(index)"} missing route file ${route}`);
  }
}

if (errors.length > 0) {
  console.error(`\ncontent validation failed (${errors.length}):`);
  for (const message of errors) console.error(`  ✗ ${message}`);
  process.exit(1);
}
console.log("content validation passed.");
