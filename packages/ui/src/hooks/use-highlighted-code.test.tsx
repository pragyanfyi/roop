import { render, renderHook, waitFor } from "@testing-library/react";
import { Fragment, isValidElement, type ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import { highlightCode } from "#/lib/highlighter";
import { useHighlightedCode } from "./use-highlighted-code";

const html = (lines: ReactNode[]) =>
  lines.map((line) => render(<Fragment>{line}</Fragment>).container.innerHTML);
const highlighted = (lines: ReactNode[]) =>
  lines.some((line) => Array.isArray(line) && line.some(isValidElement));

const hook = (code: string, language: string) =>
  renderHook(
    (props: { code: string; language: string }) => useHighlightedCode(props.code, props.language),
    { initialProps: { code, language } },
  );

describe("highlightCode", () => {
  it("returns a node per line, with a color for light and dark", async () => {
    const lines = await highlightCode("const a = 1;\n\nlet b;\n", "ts");
    expect(lines).toHaveLength(3);
    const [first] = html(lines ?? []);
    expect(first).toContain("--shiki-light");
    expect(first).toContain("--shiki-dark");
  });

  it("returns null for a language that isn't listed, even one named like an object member", async () => {
    expect(await highlightCode("x", "cobol")).toBeNull();
    expect(await highlightCode("x", "constructor")).toBeNull();
  });

  it("colors terminal output, with a key of its own for every token", async () => {
    const error = vi.spyOn(console, "error");
    const [line] = html(
      (await highlightCode("\u001b[32mok\u001b[39m 12 \u001b[2mms", "ansi")) ?? [],
    );
    expect(error).not.toHaveBeenCalled();
    error.mockRestore();
    expect(line).toContain("ok");
    expect(line).not.toContain("\u001b");
  });
});

describe("useHighlightedCode", () => {
  it("starts plain, then highlights", async () => {
    const { result } = hook("const a = 1;\nlet b;\n", "ts");
    expect(result.current).toEqual(["const a = 1;", "let b;"]);
    await waitFor(() => expect(highlighted(result.current)).toBe(true));
    expect(result.current).toHaveLength(2);
  });

  it("matches a one-shot highlight while streaming, and keeps finished lines' nodes", async () => {
    // A template literal and a comment across lines: right only if the grammar's state carries on.
    const code = "const a = `one\ntwo ${1 + 1}\nthree`;\n/* four\nfive */\nlet b = 2;";
    const { result, rerender } = hook(code.slice(0, 3), "ts");
    await waitFor(() => expect(highlighted(result.current)).toBe(true));
    let first: ReactNode;
    for (let end = 4; end <= code.length; end++) {
      rerender({ code: code.slice(0, end), language: "ts" });
      if (end === 20) first = result.current[0];
    }
    expect(result.current[0]).toBe(first);
    expect(html(result.current)).toEqual(html((await highlightCode(code, "ts")) ?? []));
  });

  it("starts over when the code is replaced", async () => {
    const { result, rerender } = hook("let a;\nlet b;", "ts");
    await waitFor(() => expect(highlighted(result.current)).toBe(true));
    rerender({ code: "if (c) {}", language: "ts" });
    expect(html(result.current)).toEqual(html((await highlightCode("if (c) {}", "ts")) ?? []));
  });

  it("leaves a language that isn't listed plain", async () => {
    const { result } = hook("MOVE A TO B.", "cobol");
    await highlightCode("x", "cobol");
    expect(result.current).toEqual(["MOVE A TO B."]);
  });
});
