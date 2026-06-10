import { readFile } from "node:fs/promises";
import path from "node:path";

/**
 * Demo and registry sources compile in this repo against @/registry paths,
 * but readers receive code with the import paths the shadcn CLI writes into
 * consumer projects — the same rewrite the CLI itself performs.
 */
const CONSUMER_PATH_REWRITES: [RegExp, string][] = [
  [/@\/registry\/emboss\/ui\//g, "@/components/ui/"],
  [/@\/registry\/emboss\/hooks\//g, "@/hooks/"],
  [/@\/registry\/emboss\/lib\//g, "@/lib/"],
];

/*
 * Reads are statically scoped to the two content roots so build-time file
 * tracing doesn't conclude the whole project is a runtime dependency.
 */
const SOURCE_ROOTS: Record<string, string> = {
  demos: path.join(process.cwd(), "demos"),
  registry: path.join(process.cwd(), "registry"),
};

/** Reads a repo file and rewrites imports to consumer-facing paths. */
export async function readSource(relativePath: string): Promise<string> {
  const [root, ...rest] = relativePath.split("/");
  const base = root ? SOURCE_ROOTS[root] : undefined;
  if (!base || rest.length === 0) {
    throw new Error(
      `readSource paths must start with demos/ or registry/: ${relativePath}`,
    );
  }
  const raw = await readFile(path.join(base, ...rest), "utf8");
  let code = raw.trim();
  for (const [pattern, replacement] of CONSUMER_PATH_REWRITES) {
    code = code.replace(pattern, replacement);
  }
  return code;
}
