"use client";

import { cn } from "@roop/ui";
import * as React from "react";
import { CopyButton } from "@/components/copy-button";

// Inside tabs, a code block drops its own frame and copy button: the tabs draw both.
const BareCodeContext = React.createContext(false);

export function BareCode({ children }: { children: React.ReactNode }) {
  return <BareCodeContext.Provider value>{children}</BareCodeContext.Provider>;
}

// Shiki gives every token both themes' colors as variables; these pick the one for the theme.
const codeClass = cn(
  "overflow-x-auto py-4 font-mono text-sm leading-relaxed outline-none",
  "focus-visible:-outline-offset-1 focus-visible:outline-1 focus-visible:outline-solid focus-visible:outline-ring focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset",
  "[&_.line]:px-4 [&_span]:text-(--shiki-light) dark:[&_span]:text-(--shiki-dark)",
  // MDX styles every `code` as inline code; the one inside a block shouldn't look like it.
  "[&>code]:rounded-none [&>code]:bg-transparent [&>code]:p-0",
);

// A code block from MDX or `highlight()`: a figure with an optional title and a copy button.
export function Pre({
  title,
  icon: _icon,
  className,
  ...props
}: React.ComponentProps<"pre"> & { icon?: React.ReactNode }) {
  const bare = React.useContext(BareCodeContext);
  // Tabs already space their panel from the tab bar, so a bare block starts flush.
  const pre = <pre tabIndex={0} {...props} className={cn(className, codeClass, bare && "pt-0")} />;
  if (bare) return pre;

  return (
    <figure
      data-copy-scope=""
      className="group/code relative my-6 overflow-hidden rounded-lg border border-border bg-muted"
    >
      {title ? (
        <figcaption className="flex items-center justify-between gap-2 border-b border-border py-1 ps-4 pe-1 font-mono text-xs text-muted-foreground">
          {title}
          <CopyButton />
        </figcaption>
      ) : (
        <div className="absolute end-1 top-1">
          <CopyButton />
        </div>
      )}
      {pre}
    </figure>
  );
}
