"use client";

import {
  createTokenInputController,
  defaultCodec,
  fromText,
  type Token,
  type TokenCodec,
  type TokenDeletion,
  type TokenInputController,
  TokenInputEditor as TokenInputEditorPrimitive,
  TokenInput as TokenInputPrimitive,
  type TokenInputProps as TokenInputPrimitiveProps,
  type TokenInputSubmitDetails,
  TokenInputToken as TokenInputTokenPrimitive,
  TokenInputTokenRemove as TokenInputTokenRemovePrimitive,
  type TokenInputValue,
  type TokenInputValueChangeDetails,
  toLabel,
  toText,
} from "@ui-sdk/react/token-input";
import type * as React from "react";
import { cn } from "#/lib/utils";

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const defaultRenderToken = (token: Token) => <TokenInputToken>{token.label}</TokenInputToken>;

type TokenInputProps = TokenInputPrimitiveProps;

// Holds the value: text and tokens, like people, files or tags, that move, delete and copy as one
// unit. It renders no element of its own; put a TokenInputEditor inside it, and a Trigger Menu
// beside the editor to suggest tokens as people type `@` or `/`. Every child passes through.
//
// Each token renders through `renderToken`, usually a TokenInputToken with an icon and a
// TokenInputTokenRemove. Without it, each token is a plain TokenInputToken chip with its label.
function TokenInput({ renderToken = defaultRenderToken, ...props }: TokenInputProps) {
  return <TokenInputPrimitive renderToken={renderToken} {...props} />;
}

type TokenInputEditorProps = Omit<
  React.ComponentProps<typeof TokenInputEditorPrimitive>,
  "className"
> & {
  className?: string;
};

// The editable text, drawn like Textarea: same border, radius, focus ring and invalid and disabled
// styles, two lines tall to start. It grows with its text; cap it with a `max-h-*` class and it
// scrolls past that. The placeholder shows while it's empty, from the `token-input-placeholder`
// utility in styles.css. Inside a Field it takes the field's label, description and invalid state.
function TokenInputEditor({ className, ...props }: TokenInputEditorProps) {
  return (
    <TokenInputEditorPrimitive
      className={cn(
        "min-h-16 w-full min-w-0 cursor-text overflow-y-auto rounded-lg border border-input bg-transparent bg-clip-padding px-3 py-2 text-foreground",
        "text-base shadow-xs md:text-sm dark:bg-input/30",
        "outline-none transition duration-(--duration-normal) ease-out",
        "token-input-placeholder",
        "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
        "aria-invalid:border-destructive aria-invalid:focus-visible:border-destructive",
        "aria-invalid:focus-visible:ring-destructive/30",
        "data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

type TokenInputTokenProps = Omit<
  React.ComponentProps<typeof TokenInputTokenPrimitive>,
  "className"
> & {
  className?: string;
};

// A token's chip, inside `renderToken`: a compact secondary pill one line tall, so tokens sit in
// the text without moving it. Put an icon first and a TokenInputTokenRemove last. It rings while
// selected (a selection covers it, or Backspace selected it under `tokenDeletion="select"`),
// pulses while pending, and turns dashed while unresolved, like an ambiguous mention.
function TokenInputToken({ className, ...props }: TokenInputTokenProps) {
  return (
    <TokenInputTokenPrimitive
      className={cn(
        "mx-px inline-flex h-5 max-w-full items-center gap-1 rounded-sm border border-transparent bg-secondary px-1.5 align-bottom text-xs font-medium whitespace-nowrap text-secondary-foreground",
        "transition duration-(--duration-fast) ease-out",
        "[&_svg]:size-3 [&_svg]:shrink-0",
        "has-data-[slot=token-input-token-remove]:pe-0.5",
        "data-selected:border-ring data-selected:ring-2 data-selected:ring-ring/50 selection:bg-transparent",
        "data-pending:animate-pulse data-pending:text-muted-foreground motion-reduce:data-pending:animate-none",
        "data-unresolved:border-dashed data-unresolved:border-muted-foreground data-unresolved:bg-transparent",
        className,
      )}
      {...props}
    />
  );
}

type TokenInputTokenRemoveProps = Omit<
  React.ComponentProps<typeof TokenInputTokenRemovePrimitive>,
  "className"
> & {
  className?: string;
};

// The small x inside a token that removes it. Pointers only: it's hidden from assistive
// technology, since the keyboard's way is Backspace. Hidden while the input is disabled or
// read-only.
function TokenInputTokenRemove({ className, children, ...props }: TokenInputTokenRemoveProps) {
  return (
    <TokenInputTokenRemovePrimitive
      className={cn(
        "inline-flex size-4 shrink-0 cursor-default items-center justify-center rounded-xs text-muted-foreground",
        "transition duration-(--duration-fast) ease-out",
        "hover:bg-foreground/10 hover:text-foreground",
        "data-disabled:hidden data-readonly:hidden",
        className,
      )}
      {...props}
    >
      {children ?? <XIcon />}
    </TokenInputTokenRemovePrimitive>
  );
}

export type {
  Token,
  TokenCodec,
  TokenDeletion,
  TokenInputController,
  TokenInputEditorProps,
  TokenInputProps,
  TokenInputSubmitDetails,
  TokenInputTokenProps,
  TokenInputTokenRemoveProps,
  TokenInputValue,
  TokenInputValueChangeDetails,
};
export {
  createTokenInputController,
  defaultCodec,
  fromText,
  TokenInput,
  TokenInputEditor,
  TokenInputToken,
  TokenInputTokenRemove,
  toLabel,
  toText,
};
