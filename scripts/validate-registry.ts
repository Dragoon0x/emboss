/**
 * The registry quality gate.
 *
 * Stage A (always): schema-validates registry.json, checks file existence,
 * naming, description quality, URL consistency against REGISTRY_BASE_URL,
 * and — via the TypeScript AST — that every import in every shipped source
 * is accounted for by `dependencies` or `registryDependencies`.
 *
 * Stage B (--smoke): serves the built public/r output on localhost with
 * URLs rewritten, installs EVERY item into a disposable consumer project
 * with the real shadcn CLI, and typechecks the result. Proves the vendored
 * output compiles standalone.
 */
import { spawn } from "node:child_process";
import {
  cpSync,
  existsSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";
import { z } from "zod";
import { REGISTRY_BASE_URL } from "./lib/site-config";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SELF_URL_PREFIX = `${REGISTRY_BASE_URL}/r/`;

const registryFileSchema = z.object({
  path: z.string(),
  type: z.string(),
  target: z.string().optional(),
});

const registryItemSchema = z.object({
  name: z.string().regex(/^[a-z][a-z0-9-]*$/),
  type: z.enum([
    "registry:ui",
    "registry:lib",
    "registry:hook",
    "registry:theme",
    "registry:style",
    "registry:block",
    "registry:component",
    "registry:file",
  ]),
  title: z.string().min(1),
  description: z.string().min(40),
  categories: z.array(z.string()).optional(),
  dependencies: z.array(z.string()).optional(),
  registryDependencies: z.array(z.string()).optional(),
  files: z.array(registryFileSchema).optional(),
  cssVars: z
    .object({
      theme: z.record(z.string(), z.string()).optional(),
      light: z.record(z.string(), z.string()).optional(),
      dark: z.record(z.string(), z.string()).optional(),
    })
    .optional(),
  css: z.record(z.string(), z.unknown()).optional(),
  extends: z.string().optional(),
  docs: z.string().optional(),
  meta: z.record(z.string(), z.unknown()).optional(),
});

const registrySchema = z.object({
  $schema: z.string(),
  name: z.string(),
  homepage: z.string(),
  items: z.array(registryItemSchema).min(1),
});

type Registry = z.infer<typeof registrySchema>;
type RegistryItem = z.infer<typeof registryItemSchema>;

const errors: string[] = [];

function fail(message: string) {
  errors.push(message);
}

function importsOf(filePath: string): string[] {
  const source = ts.createSourceFile(
    filePath,
    readFileSync(filePath, "utf8"),
    ts.ScriptTarget.Latest,
    true,
  );
  const specifiers: string[] = [];
  const visit = (node: ts.Node) => {
    if (
      ts.isImportDeclaration(node) &&
      ts.isStringLiteral(node.moduleSpecifier)
    ) {
      specifiers.push(node.moduleSpecifier.text);
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
  return specifiers;
}

function packageNameOf(specifier: string): string {
  const segments = specifier.split("/");
  return specifier.startsWith("@")
    ? segments.slice(0, 2).join("/")
    : (segments[0] ?? specifier);
}

function stageA(registry: Registry) {
  if (registry.homepage !== REGISTRY_BASE_URL) {
    fail(
      `homepage ${registry.homepage} does not match REGISTRY_BASE_URL ${REGISTRY_BASE_URL}`,
    );
  }

  const names = new Set<string>();
  const itemByFilePath = new Map<string, RegistryItem>();
  for (const item of registry.items) {
    if (names.has(item.name)) fail(`duplicate item name: ${item.name}`);
    names.add(item.name);
    for (const file of item.files ?? []) {
      itemByFilePath.set(file.path, item);
    }
  }

  for (const item of registry.items) {
    if (item.type === "registry:ui" && !item.categories?.length) {
      fail(`${item.name}: registry:ui items must declare categories`);
    }

    for (const dep of item.registryDependencies ?? []) {
      if (!dep.startsWith(SELF_URL_PREFIX) || !dep.endsWith(".json")) {
        fail(
          `${item.name}: registryDependencies must be absolute ${SELF_URL_PREFIX}<name>.json URLs, got ${dep}`,
        );
        continue;
      }
      const target = dep.slice(SELF_URL_PREFIX.length, -".json".length);
      if (!names.has(target)) {
        fail(`${item.name}: registryDependency ${dep} names unknown item`);
      }
    }

    for (const file of item.files ?? []) {
      const absolute = path.join(ROOT, file.path);
      if (!existsSync(absolute)) {
        fail(`${item.name}: missing file ${file.path}`);
        continue;
      }
      if (!file.path.endsWith(".ts") && !file.path.endsWith(".tsx")) continue;

      const registryDeps = new Set(item.registryDependencies ?? []);
      const npmDeps = new Set(
        (item.dependencies ?? []).map((dep) => packageNameOf(dep)),
      );

      for (const specifier of importsOf(absolute)) {
        if (specifier === "react" || specifier === "react-dom") continue;
        if (
          specifier.startsWith("react/") ||
          specifier.startsWith("react-dom/")
        )
          continue;
        if (specifier === "@/lib/utils") {
          if (
            item.name !== "utils" &&
            !registryDeps.has(`${SELF_URL_PREFIX}utils.json`)
          ) {
            fail(`${item.name}: imports @/lib/utils without utils dependency`);
          }
          continue;
        }
        if (specifier.startsWith("@/registry/emboss/")) {
          const rest = specifier.slice("@/registry/emboss/".length);
          const targetPathTs = `registry/emboss/${rest}.ts`;
          const targetPathTsx = `registry/emboss/${rest}.tsx`;
          const target =
            itemByFilePath.get(targetPathTs) ??
            itemByFilePath.get(targetPathTsx);
          if (!target) {
            fail(
              `${item.name}: import ${specifier} does not match any registry item file`,
            );
            continue;
          }
          if (
            target.name !== item.name &&
            !registryDeps.has(`${SELF_URL_PREFIX}${target.name}.json`)
          ) {
            fail(
              `${item.name}: imports ${specifier} but does not declare registryDependency on ${target.name}`,
            );
          }
          continue;
        }
        if (specifier.startsWith("@/") || specifier.startsWith(".")) {
          fail(
            `${item.name}: import ${specifier} is outside the registry contract`,
          );
          continue;
        }
        const packageName = packageNameOf(specifier);
        if (!npmDeps.has(packageName)) {
          fail(
            `${item.name}: imports ${packageName} but does not declare it in dependencies`,
          );
        }
      }
    }
  }
}

interface BuiltIndex {
  items: { name: string }[];
}

/**
 * Async child process runner. The smoke test's HTTP server lives on this
 * process's event loop, so child processes must never run synchronously —
 * a blocked loop would deadlock the shadcn CLI against our own server.
 */
function run(command: string, args: string[], cwd: string) {
  return new Promise<void>((resolve, reject) => {
    const child = spawn(command, args, { cwd, stdio: "inherit" });
    child.on("error", reject);
    child.on("exit", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`${command} ${args[0] ?? ""} exited with ${code}`));
    });
  });
}

function assertBuiltOutput(registry: Registry): string[] {
  const outDir = path.join(ROOT, "public", "r");
  const indexPath = path.join(outDir, "registry.json");
  if (!existsSync(indexPath)) {
    fail("public/r/registry.json index missing — run `pnpm registry:build`");
    return [];
  }
  const index = JSON.parse(readFileSync(indexPath, "utf8")) as BuiltIndex;
  const builtNames = new Set(index.items.map((item) => item.name));
  for (const item of registry.items) {
    if (!builtNames.has(item.name)) {
      fail(`built index missing item ${item.name}`);
    }
    const itemPath = path.join(outDir, `${item.name}.json`);
    if (!existsSync(itemPath)) {
      fail(`built output missing public/r/${item.name}.json`);
      continue;
    }
    const built = JSON.parse(readFileSync(itemPath, "utf8")) as {
      files?: { content?: string }[];
    };
    for (const file of built.files ?? []) {
      if (!file.content) fail(`${item.name}: built file has empty content`);
    }
  }
  return [...builtNames];
}

async function stageB(registry: Registry) {
  const outDir = path.join(ROOT, "public", "r");
  const serveDir = mkdtempSync(path.join(os.tmpdir(), "emboss-registry-"));
  const consumerDir = mkdtempSync(path.join(os.tmpdir(), "emboss-consumer-"));
  const server = http.createServer((request, response) => {
    const name = path.basename(request.url ?? "");
    const filePath = path.join(serveDir, name);
    if (!existsSync(filePath)) {
      response.writeHead(404).end();
      return;
    }
    response
      .writeHead(200, { "content-type": "application/json; charset=utf-8" })
      .end(readFileSync(filePath));
  });

  try {
    await new Promise<void>((resolve) => {
      server.listen(0, "127.0.0.1", resolve);
    });
    const address = server.address();
    if (!address || typeof address === "string") {
      throw new Error("failed to bind local registry server");
    }
    const localPrefix = `http://127.0.0.1:${address.port}/r/`;

    for (const entry of readdirSync(outDir)) {
      const raw = readFileSync(path.join(outDir, entry), "utf8");
      writeFileSync(
        path.join(serveDir, entry),
        raw.replaceAll(SELF_URL_PREFIX, localPrefix),
      );
    }

    cpSync(path.join(ROOT, "fixtures", "consumer"), consumerDir, {
      recursive: true,
    });

    console.log("smoke: installing consumer fixture dependencies…");
    await run(
      "npm",
      ["install", "--no-audit", "--no-fund", "--silent"],
      consumerDir,
    );

    const installable = registry.items
      .filter((item) => item.type !== "registry:style")
      .map((item) => `${localPrefix}${item.name}.json`);

    console.log(`smoke: adding ${installable.length} items via shadcn CLI…`);
    await run(
      "pnpm",
      [
        "exec",
        "shadcn",
        "add",
        ...installable,
        "--yes",
        "--overwrite",
        "--cwd",
        consumerDir,
      ],
      ROOT,
    );

    const expectations = [
      "components/ui/button.tsx",
      "components/ui/kbd.tsx",
      "components/ui/card.tsx",
      "components/ui/input.tsx",
      "components/ui/switch.tsx",
      "lib/utils.ts",
      "lib/springs.ts",
      "hooks/use-press.ts",
      "hooks/use-light-source.ts",
    ];
    for (const expected of expectations) {
      if (!existsSync(path.join(consumerDir, expected))) {
        fail(`smoke: expected ${expected} in consumer after add`);
      }
    }

    const consumerCss = readFileSync(
      path.join(consumerDir, "app", "globals.css"),
      "utf8",
    );
    for (const marker of ["--shadow-emboss-1", ".dark", "@theme"]) {
      if (!consumerCss.includes(marker)) {
        fail(`smoke: consumer globals.css missing ${marker}`);
      }
    }

    console.log("smoke: typechecking the consumer…");
    await run("npx", ["tsc", "--noEmit"], consumerDir);
  } finally {
    server.close();
    rmSync(serveDir, { recursive: true, force: true });
    rmSync(consumerDir, { recursive: true, force: true });
  }
}

async function main() {
  const raw = readFileSync(path.join(ROOT, "registry.json"), "utf8");
  const parsed = registrySchema.safeParse(JSON.parse(raw));
  if (!parsed.success) {
    for (const issue of parsed.error.issues) {
      fail(`schema: ${issue.path.join(".")}: ${issue.message}`);
    }
  } else {
    stageA(parsed.data);
    if (process.argv.includes("--smoke")) {
      assertBuiltOutput(parsed.data);
      if (errors.length === 0) {
        await stageB(parsed.data);
      }
    }
  }

  if (errors.length > 0) {
    console.error(`\nregistry validation failed (${errors.length}):`);
    for (const message of errors) console.error(`  ✗ ${message}`);
    process.exit(1);
  }
  console.log("registry validation passed.");
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
