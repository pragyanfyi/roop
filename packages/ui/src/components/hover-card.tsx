"use client";

import {
  createHoverCardController,
  type HoverCardApi,
  HoverCardArrow as HoverCardArrowPrimitive,
  type HoverCardArrowState,
  HoverCardContent as HoverCardContentPrimitive,
  type HoverCardContentState,
  type HoverCardController,
  type HoverCardOpenChangeReason,
  type HoverCardPayloadChangeReason,
  HoverCard as HoverCardPrimitive,
  type HoverCardProps,
  HoverCardTrigger as HoverCardTriggerPrimitive,
  type HoverCardTriggerState,
} from "@ui-sdk/react/hover-card";
import type * as React from "react";
import { cn } from "#/lib/utils";

// A preview of where a link goes, like a person's profile, shown when the pointer rests on the
// link for `delay` (600ms by default) or keyboard focus stays on it. It closes `closeDelay` (300ms)
// after the pointer leaves the link and the card, on Escape, or when focus leaves the card. It
// renders no element of its own. `open` and `onOpenChange` control it, `disabled` leaves a plain
// link, and a `controller` from `createHoverCardController()` shares one card between many links.
// Touch and screen reader users may never open it, so keep everything in it on the linked page.
function HoverCard(props: HoverCardProps) {
  return <HoverCardPrimitive {...props} />;
}

type HoverCardTriggerProps = Omit<
  React.ComponentProps<typeof HoverCardTriggerPrimitive>,
  "className"
> & {
  className?: string;
};

// The link the card previews. It's an `<a>`, so give it an `href`: pressing it follows the link.
// It's drawn as an inline link that underlines on hover and while its card is open, and stays as
// wide as its text even in a flex or grid column, so the card centers on the link rather than on
// the row. Give it another look with `className` or `render`. A trigger outside the HoverCard
// connects through `controller`, and its `payload` reaches the content.
function HoverCardTrigger({ className, ...props }: HoverCardTriggerProps) {
  return (
    <HoverCardTriggerPrimitive
      className={cn(
        "w-fit rounded-xs font-medium text-foreground underline-offset-4 outline-none",
        "hover:underline data-open:underline",
        "focus-visible:outline-1 focus-visible:outline-solid focus-visible:outline-ring focus-visible:ring-3 focus-visible:ring-ring/50",
        className,
      )}
      {...props}
    />
  );
}

type HoverCardContentProps<Payload = unknown> = Omit<
  React.ComponentProps<typeof HoverCardContentPrimitive<Payload>>,
  "className"
> & {
  className?: string;
};

// The card, on the Popover surface. It opens below the link, scaling from it, and flips and shifts
// to stay on screen; `side`, `align`, the offsets and `anchor` place it elsewhere. The pointer can
// cross the gap from the link without closing it, and Tab from the link moves into it. Children
// can be a function of its state, whose `payload` is the opening trigger's (typed by
// `HoverCardContent<Payload>`). With a HoverCardArrow, pass a larger `sideOffset`, like 10, so the
// arrow clears the link.
function HoverCardContent<Payload = unknown>({
  className,
  ...props
}: HoverCardContentProps<Payload>) {
  return (
    <HoverCardContentPrimitive<Payload>
      className={cn(
        "relative z-50 flex w-64 max-w-(--available-width) flex-col gap-4 rounded-xl border",
        "bg-popover p-4 text-sm text-popover-foreground shadow-edge-md outline-none",
        "origin-(--transform-origin) transition duration-(--duration-fast) ease-out",
        "data-starting-style:scale-95 data-starting-style:opacity-0",
        "data-ending-style:scale-95 data-ending-style:opacity-0",
        className,
      )}
      {...props}
    />
  );
}

type HoverCardArrowProps = Omit<
  React.ComponentProps<typeof HoverCardArrowPrimitive>,
  "className"
> & {
  className?: string;
};

// A small diamond on the card's edge that points at the link, on whichever side the card landed,
// even after a flip. It shares the card's fill and border, so the two read as one shape.
function HoverCardArrow({ className, ...props }: HoverCardArrowProps) {
  return (
    <HoverCardArrowPrimitive
      className={cn(
        "size-2.5 rotate-45 border-border bg-popover",
        "data-[side=bottom]:-top-1.5 data-[side=bottom]:border-t data-[side=bottom]:border-l",
        "data-[side=top]:-bottom-1.5 data-[side=top]:border-r data-[side=top]:border-b",
        "data-[side=left]:-right-1.5 data-[side=left]:border-t data-[side=left]:border-r",
        "data-[side=right]:-left-1.5 data-[side=right]:border-b data-[side=right]:border-l",
        className,
      )}
      {...props}
    />
  );
}

export type {
  HoverCardApi,
  HoverCardArrowProps,
  HoverCardArrowState,
  HoverCardContentProps,
  HoverCardContentState,
  HoverCardController,
  HoverCardOpenChangeReason,
  HoverCardPayloadChangeReason,
  HoverCardProps,
  HoverCardTriggerProps,
  HoverCardTriggerState,
};
export { createHoverCardController, HoverCard, HoverCardArrow, HoverCardContent, HoverCardTrigger };
