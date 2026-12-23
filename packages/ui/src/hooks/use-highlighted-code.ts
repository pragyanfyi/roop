"use client";

import * as React from "react";
import { type Highlighter, loadHighlighter } from "#/lib/highlighter";

type Highlighted = {
  highlighter: Highlighter | null;
  text: string;
  lines: React.ReactNode[];
  state?: ReturnType<Highlighter["highlight"]>["state"];
};

/**
 * Highlights code in the browser and returns one React node per line, for CodeBlockLines. Lines are
 * plain text until the language has loaded, and for a language `lib/highlighter` doesn't list.
 */
function useHighlightedCode(value: string, language: string): React.ReactNode[] {
  // A trailing newline would render as an extra empty line.
  const code = value.replace(/\n$/, "");
  const [loaded, setLoaded] = React.useState<{
    language: string;
    highlighter: Highlighter | null;
  } | null>(null);
  const highlighter = loaded?.language === language ? loaded.highlighter : null;

  React.useEffect(() => {
    let cancelled = false;
    loadHighlighter(language)
      .then((next) => {
        if (!cancelled) setLoaded({ language, highlighter: next });
      })
      // The code stays readable without its colors.
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [language]);

  // The finished lines. While code streams in, only its new lines are tokenized, from the grammar's
  // state after the last one, and the lines before them keep their nodes so React skips them.
  const [done, setDone] = React.useState<Highlighted>({ highlighter: null, text: "", lines: [] });
  let next = done;
  if (next.highlighter !== highlighter || !code.startsWith(next.text))
    next = { highlighter, text: "", lines: [] };

  const end = code.lastIndexOf("\n") + 1;
  if (highlighter && end > next.text.length) {
    const result = highlighter.highlight(code.slice(next.text.length, end - 1), next.state);
    next = {
      highlighter,
      text: code.slice(0, end),
      lines: [...next.lines, ...result.lines],
      state: result.state,
    };
  }
  if (next !== done) setDone(next);

  // The last line may still be growing, so it's tokenized again whenever the code changes.
  const { lines, state } = next;
  return React.useMemo(() => {
    if (!highlighter) return code.split("\n");
    return [...lines, highlighter.highlight(code.slice(end), state).lines[0]];
  }, [code, end, highlighter, lines, state]);
}

export { useHighlightedCode };
