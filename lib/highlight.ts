import { createHighlighter, type Highlighter } from "shiki";

let highlighterPromise: Promise<Highlighter> | null = null;

function getHighlighter() {
  highlighterPromise ??= createHighlighter({
    themes: ["min-light", "min-dark"],
    langs: ["tsx", "ts", "css", "bash", "json"],
  });
  return highlighterPromise;
}

export type CodeLang = "tsx" | "ts" | "css" | "bash" | "json";

/**
 * Build-time syntax highlighting. Emits dual-theme HTML driven by CSS
 * variables, so the scheme flips with the .dark class at zero runtime cost.
 */
export async function highlight(code: string, lang: CodeLang) {
  const highlighter = await getHighlighter();
  return highlighter.codeToHtml(code, {
    lang,
    themes: { light: "min-light", dark: "min-dark" },
    defaultColor: false,
  });
}
