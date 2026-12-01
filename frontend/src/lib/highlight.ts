import type { HighlighterCore } from "shiki/core";

/**
 * One lazily-created Shiki highlighter for the whole app. Languages are the
 * ones this repo's files and the doc snippets actually use.
 */
let highlighter: Promise<HighlighterCore> | null = null;

const LANGS = ["vue", "ts", "tsx", "js", "json", "bash", "python", "css", "html", "md"] as const;

function get(): Promise<HighlighterCore> {
  if (!highlighter) {
    highlighter = import("shiki").then((s) =>
      s.createHighlighter({ themes: ["github-dark"], langs: [...LANGS] }),
    ) as Promise<HighlighterCore>;
  }
  return highlighter;
}

export function languageFor(file: string): string {
  const ext = file.split(".").pop()?.toLowerCase() ?? "";
  const map: Record<string, string> = {
    vue: "vue", ts: "ts", mts: "ts", tsx: "tsx", js: "js", mjs: "js",
    json: "json", py: "python", css: "css", html: "html", md: "md", sh: "bash",
  };
  return map[ext] ?? "ts";
}

export async function highlight(code: string, lang: string): Promise<string | null> {
  try {
    const h = await get();
    const l = (LANGS as readonly string[]).includes(lang) ? lang : "ts";
    return h.codeToHtml(code, { lang: l, theme: "github-dark" });
  } catch {
    return null;
  }
}
