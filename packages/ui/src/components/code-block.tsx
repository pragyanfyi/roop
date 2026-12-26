"use client";

import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { Button, type ButtonProps } from "#/components/button";
import { cn } from "#/lib/utils";

// Code, terminal output or a diff, with an optional header, line numbers and a copy button. It
// only lays the code out. For syntax colors, pass it lines from `useHighlightedCode` (in the
// browser) or `highlightCode` (on the server).
//
// CodeBlockContent takes a string, or CodeBlockLines when lines need tokens or a variant of their
// own. Cap its height with a `max-h-*` class on CodeBlockContent, which then scrolls.
const codeBlockVariants = cva(
  [
    "group/code-block relative flex w-full min-w-0 flex-col overflow-hidden rounded-lg border bg-card",
    "transition duration-(--duration-normal) ease-out",
    "has-[>[data-slot=code-block-content]:focus-visible]:border-ring has-[>[data-slot=code-block-content]:focus-visible]:ring-3 has-[>[data-slot=code-block-content]:focus-visible]:ring-ring/50",
  ],
  {
    variants: {
      variant: {
        default: "text-card-foreground",
        destructive: "border-destructive/40 text-destructive",
      },
      size: {
        md: "text-sm",
        sm: "text-xs",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  },
);

type CodeBlockProps = React.ComponentProps<"div"> & VariantProps<typeof codeBlockVariants>;

function CodeBlock({ className, variant, size, ...props }: CodeBlockProps) {
  return (
    <div
      data-slot="code-block"
      data-variant={variant ?? "default"}
      data-size={size ?? "md"}
      className={cn(codeBlockVariants({ variant, size }), className)}
      {...props}
    />
  );
}

type CodeBlockHeaderProps = React.ComponentProps<"div">;

function CodeBlockHeader({ className, ...props }: CodeBlockHeaderProps) {
  return (
    <div
      data-slot="code-block-header"
      className={cn(
        "flex min-w-0 shrink-0 items-center gap-2 px-4 pt-3 text-muted-foreground",
        "group-data-[size=sm]/code-block:px-3 group-data-[size=sm]/code-block:pt-2",
        "group-data-[variant=destructive]/code-block:text-destructive",
        className,
      )}
      {...props}
    />
  );
}

type CodeBlockTitleProps = React.ComponentProps<"div">;

// A file name or a label, cut off with an ellipsis when it's too long. An icon inside sits before
// the text.
function CodeBlockTitle({ className, ...props }: CodeBlockTitleProps) {
  return (
    <div
      data-slot="code-block-title"
      className={cn(
        "min-w-0 truncate font-medium text-foreground",
        "group-data-[variant=destructive]/code-block:text-destructive",
        "[&_svg]:pointer-events-none [&_svg]:me-1.5 [&_svg]:inline-block [&_svg]:align-middle [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    />
  );
}

type CodeBlockActionsProps = React.ComponentProps<"div">;

// Buttons at the end of the header. Placed straight in the CodeBlock, with no header, they float
// over the code's top corner instead: shown on hover and focus, and always on touch screens.
function CodeBlockActions({ className, ...props }: CodeBlockActionsProps) {
  return (
    <div
      data-slot="code-block-actions"
      className={cn(
        "-my-1 ms-auto -me-1.5 flex shrink-0 items-center gap-1",
        "[[data-slot=code-block]>&]:absolute [[data-slot=code-block]>&]:end-2 [[data-slot=code-block]>&]:top-2 [[data-slot=code-block]>&]:z-10 [[data-slot=code-block]>&]:m-0",
        "[[data-slot=code-block]>&]:rounded-md [[data-slot=code-block]>&]:border [[data-slot=code-block]>&]:bg-background",
        "[[data-slot=code-block]>&]:opacity-0 [[data-slot=code-block]>&]:transition-opacity [[data-slot=code-block]>&]:duration-(--duration-fast)",
        "[[data-slot=code-block]>&]:group-focus-within/code-block:opacity-100 [[data-slot=code-block]>&]:group-hover/code-block:opacity-100 [[data-slot=code-block]>&]:pointer-coarse:opacity-100",
        "group-data-[size=sm]/code-block:[[data-slot=code-block]>&]:end-1 group-data-[size=sm]/code-block:[[data-slot=code-block]>&]:top-1",
        className,
      )}
      {...props}
    />
  );
}

type CodeBlockCopyButtonProps = Omit<ButtonProps, "value"> & {
  /** The text to copy. */
  value: string;
  /** What screen readers hear after a copy. "Copied" by default. */
  copiedLabel?: string;
};

// Copies `value`, then shows a check for two seconds. The name stays "Copy code" and a live region
// says "Copied", so a screen reader hears it once. For another language, pass `aria-label` and
// `copiedLabel`.
function CodeBlockCopyButton({
  value,
  copiedLabel = "Copied",
  variant = "ghost",
  size = "icon",
  className,
  onClick,
  ...props
}: CodeBlockCopyButtonProps) {
  const [copied, setCopied] = React.useState(false);
  const timeout = React.useRef<ReturnType<typeof setTimeout>>(undefined);

  React.useEffect(() => () => clearTimeout(timeout.current), []);

  async function copy() {
    try {
      // The clipboard is missing outside HTTPS, and the browser can refuse the write.
      await navigator.clipboard.writeText(value);
    } catch {
      return;
    }
    setCopied(true);
    clearTimeout(timeout.current);
    timeout.current = setTimeout(() => setCopied(false), 2000);
  }

  return (
    <>
      <Button
        aria-label="Copy code"
        data-slot="code-block-copy-button"
        data-copied={copied || undefined}
        variant={variant}
        size={size}
        className={cn(
          size === "icon" && "size-7 rounded-md text-muted-foreground hover:text-accent-foreground",
          className,
        )}
        onClick={(event, details) => {
          onClick?.(event, details);
          if (!event.defaultPrevented) copy();
        }}
        {...props}
      >
        {copied ? <CheckIcon /> : <CopyIcon />}
      </Button>
      <span aria-live="polite" className="sr-only">
        {copied ? copiedLabel : ""}
      </span>
    </>
  );
}

type CodeBlockContentProps = React.ComponentProps<"pre"> & {
  /** Wraps long lines instead of scrolling them sideways. */
  wrap?: boolean;
  /** Numbers the lines. Numbers are hidden from screen readers and left out of a copied selection. */
  lineNumbers?: boolean;
  /** The first line's number. */
  startLine?: number;
};

// The code, in a `pre` that takes focus so the keyboard can scroll it. Code reads left to right in
// every language, so it keeps that direction on a right-to-left page.
function CodeBlockContent({
  className,
  children,
  style,
  wrap = false,
  lineNumbers = false,
  startLine = 1,
  ...props
}: CodeBlockContentProps) {
  const start = { "--code-block-start": startLine - 1, ...style } as React.CSSProperties;
  return (
    <pre
      data-slot="code-block-content"
      data-wrap={wrap || undefined}
      data-numbered={lineNumbers || undefined}
      dir="ltr"
      tabIndex={0}
      style={lineNumbers ? start : style}
      className={cn(
        "group/code-block-content min-h-0 min-w-0 overflow-auto p-4 text-start font-mono leading-relaxed outline-none",
        "group-data-[size=sm]/code-block:p-3",
        "group-has-data-[slot=code-block-header]/code-block:pt-2 group-has-data-[slot=code-block-footer]/code-block:pb-2",
        "data-wrap:wrap-break-word data-wrap:whitespace-pre-wrap",
        className,
      )}
      {...props}
    >
      <code
        data-slot="code-block-code"
        className={cn(
          "grid min-h-lh content-start",
          !wrap && "min-w-max",
          lineNumbers && "code-block-numbered",
        )}
      >
        {lineNumbers && typeof children === "string"
          ? children
              .replace(/\n$/, "")
              .split("\n")
              .map((line, index) => <CodeBlockLine key={index}>{line}</CodeBlockLine>)
          : children}
      </code>
    </pre>
  );
}

const codeBlockLineVariants = cva(
  [
    "relative -mx-4 block min-h-lh px-4 group-data-[size=sm]/code-block:-mx-3 group-data-[size=sm]/code-block:px-3",
    "group-data-numbered/code-block-content:col-span-2 group-data-numbered/code-block-content:grid group-data-numbered/code-block-content:grid-cols-subgrid group-data-numbered/code-block-content:gap-x-4",
  ],
  {
    variants: {
      variant: {
        default: "",
        added: "code-block-added bg-muted",
        removed: "code-block-removed bg-destructive/10",
        highlighted: "bg-muted",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

type CodeBlockLineProps = React.ComponentProps<"span"> & VariantProps<typeof codeBlockLineVariants>;

// One line. `added` and `removed` also mark the line with a + or −, so a diff doesn't rely on color.
function CodeBlockLine({ className, variant, children, ...props }: CodeBlockLineProps) {
  const empty = React.Children.count(children) === 0 || children === "" || children === null;
  return (
    <span
      data-slot="code-block-line"
      data-variant={variant ?? "default"}
      className={cn(codeBlockLineVariants({ variant }), className)}
      {...props}
    >
      <span
        aria-hidden
        className="code-block-number hidden min-w-5 text-end text-muted-foreground select-none group-data-numbered/code-block-content:block"
      />
      <span data-slot="code-block-line-content" className="min-w-0">
        {/* A newline, so a copied selection keeps its blank lines. */}
        {empty ? "\n" : children}
      </span>
    </span>
  );
}

type CodeBlockFooterProps = React.ComponentProps<"div">;

function CodeBlockFooter({ className, ...props }: CodeBlockFooterProps) {
  return (
    <div
      data-slot="code-block-footer"
      className={cn(
        "flex min-w-0 shrink-0 items-center gap-2 px-4 pt-2 pb-3 text-muted-foreground",
        "group-data-[size=sm]/code-block:px-3 group-data-[size=sm]/code-block:pb-2",
        className,
      )}
      {...props}
    />
  );
}

function CopyIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export type {
  CodeBlockActionsProps,
  CodeBlockContentProps,
  CodeBlockCopyButtonProps,
  CodeBlockFooterProps,
  CodeBlockHeaderProps,
  CodeBlockLineProps,
  CodeBlockProps,
  CodeBlockTitleProps,
};
export {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockFooter,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
  codeBlockLineVariants,
  codeBlockVariants,
};
