"use client";

import { useShortcutHint } from "@ui-sdk/react/shortcuts";
import type * as React from "react";
import { cn } from "#/lib/utils";

type KbdProps = Omit<React.ComponentProps<"kbd">, "children"> & {
  children?: React.ReactNode;
  keys?: string;
};

// A key or key combination, drawn as a small muted keycap. Pass the label as children, like
// "Esc", or pass `keys`, like "mod+k", to show them in the platform's keys: ⌘K on Apple platforms
// and Ctrl+K elsewhere. The server and the first client render agree, so hydration matches.
function Kbd({ className, keys, children, ...props }: KbdProps) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "inline-flex h-5 w-fit min-w-5 shrink-0 items-center justify-center gap-1 rounded-sm px-1",
        "bg-muted font-sans text-xs font-medium text-muted-foreground select-none",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3",
        className,
      )}
      {...props}
    >
      {keys === undefined ? children : <KbdHint keys={keys} />}
    </kbd>
  );
}

function KbdHint({ keys }: { keys: string }) {
  return useShortcutHint(keys).text;
}

type KbdGroupProps = React.ComponentProps<"span">;

// Lays out several Kbds in a row, like a sequence or a combination spelled out key by key.
function KbdGroup({ className, ...props }: KbdGroupProps) {
  return (
    <span
      data-slot="kbd-group"
      className={cn("inline-flex items-center gap-1", className)}
      {...props}
    />
  );
}

export type { KbdGroupProps, KbdProps };
export { Kbd, KbdGroup };
