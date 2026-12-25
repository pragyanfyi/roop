"use client";

import {
  CollapsiblePanel as CollapsiblePanelPrimitive,
  Collapsible as CollapsiblePrimitive,
  CollapsibleTrigger as CollapsibleTriggerPrimitive,
} from "@ui-sdk/react/collapsible";
import type { VariantProps } from "class-variance-authority";
import type * as React from "react";
import { buttonVariants } from "#/components/button";
import { cn } from "#/lib/utils";

// The height animation, shared with anything built on Collapsible's panel (Accordion's panel uses
// it too). The panel measures its content into `--collapsible-panel-height` and grows from 0 to it
// on open (`data-starting-style`), then back to 0 on close (`data-ending-style`). It reads the
// motion tokens, which drop to 0ms under reduced motion. Put padding on a child, not on the panel,
// so a closed panel collapses fully. `panel-clip` (in styles.css) hides overflow only while the
// height moves, so focus rings at the content's edges show in full once it's open.
const collapsiblePanelAnimation = cn(
  "h-(--collapsible-panel-height) panel-clip motion-reduce:transition-none",
);

type CollapsibleProps = Omit<React.ComponentProps<typeof CollapsiblePrimitive>, "className"> & {
  className?: string;
};

// Holds the open state and stacks a CollapsibleTrigger above a CollapsiblePanel. It's uncontrolled
// with `defaultOpen`, or controlled with `open` and `onOpenChange`; `disabled` stops the trigger
// from toggling it; a `controller` from `createCollapsibleController()` opens it from anywhere.
// `onOpenChangeComplete` hears when the panel's animation has finished.
function Collapsible({ className, ...props }: CollapsibleProps) {
  return <CollapsiblePrimitive className={cn("flex flex-col", className)} {...props} />;
}

type CollapsibleTriggerProps = Omit<
  React.ComponentProps<typeof CollapsibleTriggerPrimitive>,
  "className" | "children"
> &
  VariantProps<typeof buttonVariants> & {
    className?: string;
    children?: React.ReactNode;
    chevron?: boolean;
  };

// The button that shows and hides the panel, drawn as a ghost Button; `variant` and `size` take
// Button's. A chevron after the label turns over while the panel is open; pass `chevron={false}`
// to leave it out. Disabled, it stays focusable and reports `aria-disabled`.
function CollapsibleTrigger({
  className,
  variant = "ghost",
  size,
  chevron = true,
  children,
  ...props
}: CollapsibleTriggerProps) {
  return (
    <CollapsibleTriggerPrimitive
      className={cn(
        buttonVariants({ variant, size }),
        "group/collapsible-trigger justify-between",
        className,
      )}
      {...props}
    >
      {children}
      {chevron && (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
          data-slot="collapsible-chevron"
          className={cn(
            "size-4 shrink-0 text-muted-foreground transition-transform duration-(--duration-normal) ease-out",
            "group-data-open/collapsible-trigger:rotate-180",
          )}
        >
          <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </CollapsibleTriggerPrimitive>
  );
}

type CollapsiblePanelProps = Omit<
  React.ComponentProps<typeof CollapsiblePanelPrimitive>,
  "className"
> & {
  className?: string;
};

// The content the trigger shows and hides, animating its height open and closed. Closed, it
// unmounts, unless `keepMounted` keeps it hidden (so fields keep what was typed) or
// `hiddenUntilFound` keeps it findable by the browser's Find, which opens it without animating.
function CollapsiblePanel({ className, ...props }: CollapsiblePanelProps) {
  return (
    <CollapsiblePanelPrimitive
      className={cn(collapsiblePanelAnimation, "text-sm", className)}
      {...props}
    />
  );
}

export {
  type CollapsibleController,
  type CollapsibleOpenChangeReason,
  createCollapsibleController,
} from "@ui-sdk/react/collapsible";
export type { CollapsiblePanelProps, CollapsibleProps, CollapsibleTriggerProps };
export { Collapsible, CollapsiblePanel, CollapsibleTrigger, collapsiblePanelAnimation };
