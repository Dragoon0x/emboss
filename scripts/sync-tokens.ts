/**
 * Mirrors the sentinel-delimited token block of app/globals.css into the
 * `tokens` item of registry.json: :root and .dark variables become
 * cssVars.light/dark, the @theme inline block becomes cssVars.theme, and
 * every remaining rule or at-rule becomes the item's css payload. Run with
 * --check to fail when the two are out of sync.
 */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import postcss, { type Container } from "postcss";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CSS_PATH = path.join(ROOT, "app", "globals.css");
const REGISTRY_PATH = path.join(ROOT, "registry.json");
const START = "/* @emboss-tokens:start */";
const END = "/* @emboss-tokens:end */";

type CssTree = Record<string, unknown>;

interface TokensPayload {
  cssVars: {
    theme: Record<string, string>;
    light: Record<string, string>;
    dark: Record<string, string>;
  };
  css: CssTree;
}

function declarationsOf(container: Container): Record<string, string> {
  const result: Record<string, string> = {};
  container.each((node) => {
    if (node.type === "decl") {
      const key = node.prop.startsWith("--") ? node.prop.slice(2) : node.prop;
      result[key] = node.value.replace(/\s+/g, " ").trim();
    }
  });
  return result;
}

function toTree(container: Container): CssTree {
  const tree: CssTree = {};
  container.each((node) => {
    if (node.type === "decl") {
      tree[node.prop] = node.value.replace(/\s+/g, " ").trim();
    } else if (node.type === "rule") {
      tree[node.selector.replace(/\s+/g, " ")] = toTree(node);
    } else if (node.type === "atrule") {
      const key = `@${node.name} ${node.params}`.trim();
      tree[key] = node.nodes ? toTree(node) : {};
    }
  });
  return tree;
}

function buildPayload(): TokensPayload {
  const css = readFileSync(CSS_PATH, "utf8");
  const startIndex = css.indexOf(START);
  const endIndex = css.indexOf(END);
  if (startIndex === -1 || endIndex === -1 || endIndex < startIndex) {
    throw new Error(`Token sentinels not found in ${CSS_PATH}`);
  }
  const block = css.slice(startIndex + START.length, endIndex);
  const root = postcss.parse(block);

  const payload: TokensPayload = {
    cssVars: { theme: {}, light: {}, dark: {} },
    css: {},
  };

  root.each((node) => {
    if (node.type === "rule") {
      if (node.selector === ":root") {
        Object.assign(payload.cssVars.light, declarationsOf(node));
        return;
      }
      if (node.selector === ".dark") {
        Object.assign(payload.cssVars.dark, declarationsOf(node));
        return;
      }
      payload.css[node.selector.replace(/\s+/g, " ")] = toTree(node);
      return;
    }
    if (node.type === "atrule") {
      if (node.name === "theme") {
        Object.assign(payload.cssVars.theme, declarationsOf(node));
        return;
      }
      const key = `@${node.name} ${node.params}`.trim();
      payload.css[key] = node.nodes ? toTree(node) : {};
    }
  });

  return payload;
}

function main() {
  const payload = buildPayload();
  const registryRaw = readFileSync(REGISTRY_PATH, "utf8");
  const registry = JSON.parse(registryRaw) as {
    items: ({ name: string } & Record<string, unknown>)[];
  };
  const tokens = registry.items.find((item) => item.name === "tokens");
  if (!tokens) throw new Error("tokens item not found in registry.json");

  if (process.argv.includes("--check")) {
    // Structural comparison — prettier owns the file's formatting.
    const inSync =
      JSON.stringify(tokens.cssVars) === JSON.stringify(payload.cssVars) &&
      JSON.stringify(tokens.css) === JSON.stringify(payload.css);
    if (!inSync) {
      console.error(
        "registry.json tokens are out of sync with app/globals.css. Run `pnpm tokens:sync`.",
      );
      process.exit(1);
    }
    console.log("Tokens are in sync.");
    return;
  }

  tokens.cssVars = payload.cssVars;
  tokens.css = payload.css;
  writeFileSync(REGISTRY_PATH, `${JSON.stringify(registry, null, 2)}\n`);
  console.log("Wrote token payload to registry.json.");
}

main();
