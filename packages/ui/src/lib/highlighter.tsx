import type * as React from "react";
import type { GrammarState, HighlighterCore } from "shiki/core";

// The light and dark themes. Swap in any from https://shiki.style/themes, or a theme of your own.
const themes = {
  light: () => import("shiki/themes/github-light.mjs"),
  dark: () => import("shiki/themes/github-dark.mjs"),
};

// The languages to highlight; anything else renders plain. Add any from
// https://shiki.style/languages. Each one loads the first time it's used.
const languages = {
  bash: () => import("shiki/langs/bash.mjs"),
  css: () => import("shiki/langs/css.mjs"),
  diff: () => import("shiki/langs/diff.mjs"),
  html: () => import("shiki/langs/html.mjs"),
  javascript: () => import("shiki/langs/javascript.mjs"),
  json: () => import("shiki/langs/json.mjs"),
  jsx: () => import("shiki/langs/jsx.mjs"),
  markdown: () => import("shiki/langs/markdown.mjs"),
  python: () => import("shiki/langs/python.mjs"),
  sql: () => import("shiki/langs/sql.mjs"),
  tsx: () => import("shiki/langs/tsx.mjs"),
  typescript: () => import("shiki/langs/typescript.mjs"),
  yaml: () => import("shiki/langs/yaml.mjs"),
};

type Language = keyof typeof languages;

const aliases = new Map<string, Language>([
  ["js", "javascript"],
  ["md", "markdown"],
  ["py", "python"],
  ["sh", "bash"],
  ["shell", "bash"],
  ["ts", "typescript"],
  ["yml", "yaml"],
  ["zsh", "bash"],
]);

type Shiki = { core: HighlighterCore; themes: { light: string; dark: string } };

let shiki: Promise<Shiki> | undefined;

// Shiki itself loads on first use too, so it stays out of the page's first bundle.
async function createShiki(): Promise<Shiki> {
  const [{ createHighlighterCore }, { createJavaScriptRegexEngine }, light, dark] =
    await Promise.all([
      import("shiki/core"),
      import("shiki/engine/javascript"),
      themes.light(),
      themes.dark(),
    ]);
  const core = await createHighlighterCore({
    themes: [light.default, dark.default],
    langs: [],
    engine: createJavaScriptRegexEngine({ forgiving: true }),
  });
  return {
    core,
    themes: { light: light.default.name ?? "light", dark: dark.default.name ?? "dark" },
  };
}

function getShiki() {
  shiki ??= createShiki().catch((error) => {
    // Forget a failed load, such as a dropped connection, so the next block tries again.
    shiki = undefined;
    throw error;
  });
  return shiki;
}

function getLanguage(language: string): Language | "ansi" | null {
  const name = language.toLowerCase();
  if (name === "ansi") return name;
  if (Object.hasOwn(languages, name)) return name as Language;
  return aliases.get(name) ?? null;
}

type Highlighter = {
  /**
   * Returns one React node per line, and the grammar's state after the last one. Pass that state
   * back to continue where the code left off.
   */
  highlight: (
    code: string,
    state?: GrammarState,
  ) => { lines: React.ReactNode[]; state: GrammarState | undefined };
};

/** Loads a language and returns its highlighter, or null for a language that isn't listed. */
async function loadHighlighter(language: string): Promise<Highlighter | null> {
  const lang = getLanguage(language);
  if (!lang) return null;

  const { core, themes } = await getShiki();
  if (lang !== "ansi" && !core.getLoadedLanguages().includes(lang))
    await core.loadLanguage(languages[lang]);

  return {
    highlight(code, state) {
      const tokenize = (text: string) =>
        core.codeToTokens(text, { lang, themes, defaultColor: false, grammarState: state });

      // ANSI has no grammar state, so each line is colored on its own. That way it looks the same
      // whether it arrives at once or streams in.
      const result = lang === "ansi" ? null : tokenize(code);
      const tokens = result?.tokens ?? code.split("\n").flatMap((line) => tokenize(line).tokens);

      return {
        lines: tokens.map((line) =>
          line.map((token, index) => (
            <span
              key={index}
              style={
                {
                  "--shiki-light": token.htmlStyle?.["--shiki-light"],
                  "--shiki-dark": token.htmlStyle?.["--shiki-dark"],
                } as React.CSSProperties
              }
              className="text-(--shiki-light) dark:text-(--shiki-dark)"
            >
              {token.content}
            </span>
          )),
        ),
        state: result?.grammarState,
      };
    },
  };
}

/**
 * Highlights code on the server, or anywhere that can await it. Returns one React node per line, or
 * null for a language that isn't listed.
 */
async function highlightCode(code: string, language: string) {
  const highlighter = await loadHighlighter(language);
  return highlighter ? highlighter.highlight(code.replace(/\n$/, "")).lines : null;
}

export type { Highlighter };
export { highlightCode, loadHighlighter };
