import { createHighlighter, type Highlighter } from "shiki";

let highlighterPromise: Promise<Highlighter> | null = null;

function getHighlighter() {
  highlighterPromise ??= createHighlighter({
    themes: ["github-light-high-contrast", "github-dark-high-contrast"],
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
    themes: {
      light: "github-light-high-contrast",
      dark: "github-dark-high-contrast",
    },
    defaultColor: false,
  });
}
