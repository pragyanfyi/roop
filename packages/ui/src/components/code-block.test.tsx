import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockFooter,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "./code-block";

const slot = (name: string) => document.querySelectorAll(`[data-slot="${name}"]`);

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe("CodeBlock", () => {
  it("renders its parts, with the code in a focusable left-to-right pre", () => {
    render(
      <CodeBlock data-testid="block" className="mt-2">
        <CodeBlockHeader>
          <CodeBlockTitle>a.ts</CodeBlockTitle>
        </CodeBlockHeader>
        <CodeBlockContent>{"const a = 1;\nconst b = 2;"}</CodeBlockContent>
        <CodeBlockFooter>2 lines</CodeBlockFooter>
      </CodeBlock>,
    );
    const block = screen.getByTestId("block");
    expect(block).toHaveAttribute("data-size", "md");
    expect(block).toHaveAttribute("data-variant", "default");
    expect(block).toHaveClass("mt-2", "bg-card");
    const pre = slot("code-block-content")[0];
    expect(pre?.tagName).toBe("PRE");
    expect(pre).toHaveAttribute("dir", "ltr");
    expect(pre).toHaveAttribute("tabindex", "0");
    expect(pre?.querySelector("code")?.textContent).toBe("const a = 1;\nconst b = 2;");
    expect(slot("code-block-line")).toHaveLength(0);
  });

  it("reflects size and variant", () => {
    render(<CodeBlock data-testid="block" size="sm" variant="destructive" />);
    const block = screen.getByTestId("block");
    expect(block).toHaveAttribute("data-size", "sm");
    expect(block).toHaveAttribute("data-variant", "destructive");
    expect(block).toHaveClass("text-xs", "text-destructive");
  });

  it("splits a string into lines when numbered, ignoring a trailing newline", () => {
    render(
      <CodeBlockContent lineNumbers startLine={10}>
        {"one\n\nthree\n"}
      </CodeBlockContent>,
    );
    const pre = slot("code-block-content")[0] as HTMLElement;
    expect(pre).toHaveAttribute("data-numbered");
    expect(pre.style.getPropertyValue("--code-block-start")).toBe("9");
    // The blank line holds a newline, so a copied selection keeps it.
    expect([...slot("code-block-line-content")].map((line) => line.textContent)).toEqual([
      "one",
      "\n",
      "three",
    ]);
    for (const number of document.querySelectorAll(".code-block-number"))
      expect(number).toHaveAttribute("aria-hidden", "true");
  });

  it("wraps instead of scrolling with `wrap`", () => {
    const { rerender } = render(<CodeBlockContent>code</CodeBlockContent>);
    expect(slot("code-block-code")[0]).toHaveClass("min-w-max");
    rerender(<CodeBlockContent wrap>code</CodeBlockContent>);
    expect(slot("code-block-content")[0]).toHaveAttribute("data-wrap");
    expect(slot("code-block-code")[0]).not.toHaveClass("min-w-max");
  });

  it("marks added and removed lines with more than color", () => {
    render(
      <CodeBlockContent>
        <CodeBlockLine variant="added">new</CodeBlockLine>
        <CodeBlockLine variant="removed">old</CodeBlockLine>
      </CodeBlockContent>,
    );
    const [added, removed] = slot("code-block-line");
    expect(added).toHaveAttribute("data-variant", "added");
    expect(added).toHaveClass("code-block-added");
    expect(removed).toHaveClass("code-block-removed");
  });
});

describe("CodeBlockCopyButton", () => {
  it("copies its value, announces it, then resets", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    render(
      <CodeBlock>
        <CodeBlockActions>
          <CodeBlockCopyButton value="const a = 1;" />
        </CodeBlockActions>
      </CodeBlock>,
    );
    const button = screen.getByRole("button", { name: "Copy code" });
    await user.click(button);
    expect(await navigator.clipboard.readText()).toBe("const a = 1;");
    expect(await screen.findByText("Copied")).toHaveAttribute("aria-live", "polite");
    expect(button).toHaveAttribute("data-copied");
    act(() => vi.advanceTimersByTime(2000));
    expect(screen.queryByText("Copied")).toBeNull();
    expect(button).not.toHaveAttribute("data-copied");
  });

  it("announces a copy in another language", async () => {
    const user = userEvent.setup();
    render(<CodeBlockCopyButton value="x" aria-label="Copier le code" copiedLabel="Copié" />);
    await user.click(screen.getByRole("button", { name: "Copier le code" }));
    expect(await screen.findByText("Copié")).toHaveAttribute("aria-live", "polite");
    expect(screen.queryByText("Copied")).toBeNull();
  });

  it("doesn't claim success when the browser refuses", async () => {
    const user = userEvent.setup();
    const write = vi.spyOn(navigator.clipboard, "writeText").mockRejectedValue(new Error("no"));
    render(<CodeBlockCopyButton value="x" />);
    await user.click(screen.getByRole("button"));
    await waitFor(() => expect(write).toHaveBeenCalled());
    expect(screen.queryByText("Copied")).toBeNull();
  });

  it("calls onClick, which can prevent the copy", async () => {
    const user = userEvent.setup();
    const write = vi.spyOn(navigator.clipboard, "writeText");
    render(<CodeBlockCopyButton value="x" onClick={(event) => event.preventDefault()} />);
    await user.click(screen.getByRole("button"));
    expect(write).not.toHaveBeenCalled();
  });
});
