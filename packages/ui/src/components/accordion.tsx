"use client";

import {
  AccordionHeader as AccordionHeaderPrimitive,
  AccordionItem as AccordionItemPrimitive,
  AccordionPanel as AccordionPanelPrimitive,
  Accordion as AccordionPrimitive,
  AccordionTrigger as AccordionTriggerPrimitive,
} from "@ui-sdk/react/accordion";
import type * as React from "react";
import { cn } from "#/lib/utils";

// The height animation, Collapsible's `collapsiblePanelAnimation` on the accordion's own variable.
// The panel measures its content into `--accordion-panel-height` (it doesn't set Collapsible's
// `--collapsible-panel-height`) and grows from 0 to it on open (`data-starting-style`), then back
// to 0 on close (`data-ending-style`). It reads the motion tokens, which drop to 0ms under reduced
// motion. Put padding on a child, not on the panel, so a closed panel collapses fully.
const accordionPanelAnimation = cn(
  "h-(--accordion-panel-height) overflow-hidden",
  "transition-all duration-(--duration-normal) ease-out motion-reduce:transition-none",
  "data-starting-style:h-0 data-ending-style:h-0",
);

type AccordionProps<Value extends string = string> = Omit<
  React.ComponentProps<typeof AccordionPrimitive<Value>>,
  "className"
> & {
  className?: string;
};

// Holds which items are open and stacks AccordionItems. Its value is always an array of open
// item values: uncontrolled with `defaultValue`, or controlled with `value` and `onValueChange`.
// One item is open at a time unless `multiple` is set; `collapsible={false}` keeps the open item
// open until another replaces it. `disabled` disables every item; `keepMounted` and
// `hiddenUntilFound` apply to every panel; a `controller` from `createAccordionController()` opens,
// closes, expands or collapses items from anywhere.
function Accordion<Value extends string = string>({ className, ...props }: AccordionProps<Value>) {
  return <AccordionPrimitive<Value> className={cn("flex w-full flex-col", className)} {...props} />;
}

type AccordionItemProps = Omit<React.ComponentProps<typeof AccordionItemPrimitive>, "className"> & {
  className?: string;
};

// One section: an AccordionHeader with its trigger, then the AccordionPanel it opens. Give each a
// unique `value`. Items are separated by a bottom border, left off the last one. `disabled` stops
// it from opening or closing; `onOpenChange` can cancel a change and `onOpenChangeComplete` hears
// when the panel's animation has finished.
function AccordionItem({ className, ...props }: AccordionItemProps) {
  return (
    <AccordionItemPrimitive className={cn("border-b last:border-b-0", className)} {...props} />
  );
}

type AccordionHeaderProps = Omit<
  React.ComponentProps<typeof AccordionHeaderPrimitive>,
  "className"
> & {
  className?: string;
};

// The heading around the trigger, an `h3` by default, so screen readers can move between items by
// heading. Pick a level that fits the page with `render`, like `render={<h4 />}`.
function AccordionHeader({ className, ...props }: AccordionHeaderProps) {
  return <AccordionHeaderPrimitive className={cn("flex", className)} {...props} />;
}

type AccordionTriggerProps = Omit<
  React.ComponentProps<typeof AccordionTriggerPrimitive>,
  "className"
> & {
  className?: string;
};

// The button that opens and closes its item's panel, put inside the item's AccordionHeader. Its
// label is medium text-sm, underlined on hover, with a chevron at the end that turns over while
// the panel is open. Disabled, it stays focusable, dims and reports `aria-disabled`. The open
// trigger of a `collapsible={false}` accordion reports `aria-disabled` too, since pressing it
// does nothing.
function AccordionTrigger({ className, children, ...props }: AccordionTriggerProps) {
  return (
    <AccordionTriggerPrimitive
      className={cn(
        "group/accordion-trigger flex flex-1 items-start justify-between gap-4 rounded-md py-4",
        "text-left text-sm font-medium outline-none hover:underline",
        "focus-visible:ring-3 focus-visible:ring-ring",
        "data-disabled:cursor-not-allowed data-disabled:opacity-50 data-disabled:no-underline",
        className,
      )}
      {...props}
    >
      {(state) => (
        <>
          {typeof children === "function" ? children(state) : children}
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
            data-slot="accordion-chevron"
            className={cn(
              "size-4 shrink-0 translate-y-0.5 text-muted-foreground",
              "transition-transform duration-(--duration-normal) ease-out motion-reduce:transition-none",
              "group-data-open/accordion-trigger:rotate-180",
            )}
          >
            <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </>
      )}
    </AccordionTriggerPrimitive>
  );
}

type AccordionPanelProps = Omit<
  React.ComponentProps<typeof AccordionPanelPrimitive>,
  "className"
> & {
  className?: string;
};

// The content its item's trigger shows and hides, a region named by the trigger, in text-sm. Its
// height animates open and closed; `className` styles the inner wrapper that holds the padding,
// so the panel itself can close to 0. Closed, it unmounts, unless `keepMounted` keeps it hidden
// (so fields keep what was typed) or `hiddenUntilFound` keeps it findable by the browser's Find,
// which opens it without animating.
function AccordionPanel({ className, children, ...props }: AccordionPanelProps) {
  return (
    <AccordionPanelPrimitive className={cn(accordionPanelAnimation, "text-sm")} {...props}>
      {(state) => (
        <div data-slot="accordion-panel-content" className={cn("pb-4", className)}>
          {typeof children === "function" ? children(state) : children}
        </div>
      )}
    </AccordionPanelPrimitive>
  );
}

export {
  type AccordionController,
  type AccordionValueChangeReason,
  createAccordionController,
} from "@ui-sdk/react/accordion";
export type {
  AccordionHeaderProps,
  AccordionItemProps,
  AccordionPanelProps,
  AccordionProps,
  AccordionTriggerProps,
};
export {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
  accordionPanelAnimation,
};
