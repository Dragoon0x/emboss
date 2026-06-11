/**
 * Generates the AI-agent surface: public/llms.txt (the index) and
 * public/llms-full.txt (the full corpus with per-component API tables and
 * usage code). Both derive from the content manifest and registry.json, so
 * they can never drift from the docs.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { categories, components, docsPages } from "../content/manifest";
import { REGISTRY_BASE_URL } from "./lib/site-config";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const CONSUMER_PATH_REWRITES: [RegExp, string][] = [
  [/@\/registry\/emboss\/ui\//g, "@/components/ui/"],
  [/@\/registry\/emboss\/hooks\//g, "@/hooks/"],
  [/@\/registry\/emboss\/lib\//g, "@/lib/"],
];

function readUsage(slug: string): string {
  let code = readFileSync(
    path.join(ROOT, "demos", slug, "usage.tsx"),
    "utf8",
  ).trim();
  for (const [pattern, replacement] of CONSUMER_PATH_REWRITES) {
    code = code.replace(pattern, replacement);
  }
  return code;
}

const intro = `# Emboss

> A tactile React component library where state is depth: pressed things depress, active things rise, inputs are recessed wells, and every shadow derives from one movable light source (two CSS variables). Components are distributed as TypeScript source through a shadcn-compatible registry — no npm package, the code lands in the consumer's repo. Requires React 19 and Tailwind CSS v4. MIT licensed.

## Install

Add the registry namespace to components.json:

\`\`\`json
{ "registries": { "@emboss": "${REGISTRY_BASE_URL}/r/{name}.json" } }
\`\`\`

Then add components: \`npx shadcn@latest add @emboss/<name>\` — or directly by URL with no configuration: \`npx shadcn@latest add ${REGISTRY_BASE_URL}/r/<name>.json\`. The registry index for tooling is ${REGISTRY_BASE_URL}/r/registry.json.

Design tokens arrive automatically with the first component. Theme with five variables on :root — --light-x, --light-y (light direction), --depth (relief intensity), --accent-h (accent hue in oklch degrees), --radius-scale.`;

function guideLines(): string {
  return docsPages
    .map((page) => {
      const url = page.slug
        ? `${REGISTRY_BASE_URL}/docs/${page.slug}`
        : `${REGISTRY_BASE_URL}/docs`;
      return `- [${page.title}](${url}): ${page.description}`;
    })
    .join("\n");
}

function componentLines(): string {
  return categories
    .map((category) => {
      const entries = components.filter((c) => c.category === category.id);
      const lines = entries
        .map(
          (entry) =>
            `- [${entry.title}](${REGISTRY_BASE_URL}/docs/components/${entry.slug}): ${entry.description} Install: \`npx shadcn@latest add @emboss/${entry.slug}\`. Registry JSON: ${REGISTRY_BASE_URL}/r/${entry.slug}.json`,
        )
        .join("\n");
      return `### ${category.label}\n\n${lines}`;
    })
    .join("\n\n");
}

const llms = `${intro}

## Guides

${guideLines()}

## Components

${componentLines()}

## Notes

- Every docs page shows the component's complete source with consumer-ready import paths.
- The registry is MCP-consumable: point shadcn's MCP server at the @emboss namespace.
- llms-full.txt contains the full API reference for every component.
`;

function fullComponentSection(entry: (typeof components)[number]): string {
  const api = entry.api
    .map((section) => {
      const props =
        section.props.length > 0
          ? section.props
              .map(
                (prop) =>
                  `| ${prop.name} | \`${prop.type}\` | ${prop.default ?? "—"} | ${prop.description} |`,
              )
              .join("\n")
          : null;
      const dataAttrs = section.dataAttributes?.length
        ? section.dataAttributes
            .map((attr) => `- \`${attr.attribute}\`: ${attr.description}`)
            .join("\n")
        : null;
      return [
        `#### ${section.component}`,
        section.description ?? null,
        props
          ? `| Prop | Type | Default | Description |\n| --- | --- | --- | --- |\n${props}`
          : null,
        dataAttrs ? `Data attributes:\n${dataAttrs}` : null,
      ]
        .filter(Boolean)
        .join("\n\n");
    })
    .join("\n\n");

  const keyboard = entry.keyboard?.length
    ? `Keyboard: ${entry.keyboard
        .map((binding) => `${binding.keys.join("+")} — ${binding.description}`)
        .join(" · ")}`
    : null;

  return [
    `### ${entry.title} (\`@emboss/${entry.slug}\`)`,
    entry.description,
    `Install: \`npx shadcn@latest add @emboss/${entry.slug}\``,
    "Usage:",
    `\`\`\`tsx\n${readUsage(entry.slug)}\n\`\`\``,
    api,
    keyboard,
  ]
    .filter(Boolean)
    .join("\n\n");
}

const llmsFull = `${intro}

## Component reference

${components.map(fullComponentSection).join("\n\n---\n\n")}
`;

mkdirSync(path.join(ROOT, "public"), { recursive: true });
writeFileSync(path.join(ROOT, "public", "llms.txt"), llms);
writeFileSync(path.join(ROOT, "public", "llms-full.txt"), llmsFull);
console.log(
  `Wrote llms.txt (${llms.length} chars) and llms-full.txt (${llmsFull.length} chars).`,
);
