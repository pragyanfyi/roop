"use client";

import {
  createTooltipController,
  type TooltipApi,
  TooltipArrow as TooltipArrowPrimitive,
  type TooltipArrowState,
  TooltipContent as TooltipContentPrimitive,
  type TooltipContentState,
  type TooltipController,
  type TooltipOpenChangeReason,
  type TooltipPayloadChangeReason,
  Tooltip as TooltipPrimitive,
  type TooltipProps,
  TooltipShortcut as TooltipShortcutPrimitive,
  type TooltipShortcutState,
  TooltipTrigger as TooltipTriggerPrimitive,
  type TooltipTriggerState,
} from "@ui-sdk/react/tooltip";
import type * as React from "react";
import { cn } from "#/lib/utils";

// A short label or hint that appears when the pointer rests on its trigger for `delay` (600ms by
// default) or keyboard focus reaches it, and closes on Escape, a press or when focus leaves. It
// renders no element of its own. Tooltips group themselves: while one is open, or just closed,
// the next opens at once, and only one is open at a time, so there's no provider to add. It names
// a trigger that has no name of its own, like an icon button, and describes any other; `type`
// picks. `open` and `onOpenChange` control it, `toggleable` lets a press or tap open it, and
// `shortcut` shows keys in a TooltipShortcut.
function Tooltip(props: TooltipProps) {
  return <TooltipPrimitive {...props} />;
}

type TooltipTriggerProps = React.ComponentProps<typeof TooltipTriggerPrimitive>;

// The element the tooltip names or describes. It's a plain button, so give it a look with
// `render`, like `render={<Button variant="outline" />}`. Tell users why an action is unavailable
// with `aria-disabled` rather than `disabled`, which takes the button out of focus and hover.
function TooltipTrigger(props: TooltipTriggerProps) {
  return <TooltipTriggerPrimitive {...props} />;
}

type TooltipContentProps<Payload = unknown> = Omit<
  React.ComponentProps<typeof TooltipContentPrimitive<Payload>>,
  "className"
> & {
  className?: string;
};

// The tooltip, in the foreground color on the background, like shadcn's. It sits above the trigger,
// centered, scaling from it, and flips and shifts to stay on screen; `side`, `align`, the offsets
// and `anchor` place it elsewhere. A tooltip that opens at once, because another was just open,
// skips the animation. Keep it to plain text: nothing inside can take focus. Its children can be a
// function of `{ open, instant, payload }`, for one tooltip shared by several triggers.
function TooltipContent<Payload = unknown>({
  className,
  sideOffset = 4,
  ...props
}: TooltipContentProps<Payload>) {
  return (
    <TooltipContentPrimitive<Payload>
      sideOffset={sideOffset}
      className={cn(
        "z-50 flex w-fit max-w-xs items-center gap-2 overflow-visible rounded-md",
        "bg-foreground px-3 py-1.5 text-xs text-balance text-background",
        "origin-(--transform-origin) transition duration-(--duration-fast) ease-out",
        "data-starting-style:scale-95 data-starting-style:opacity-0",
        "data-ending-style:scale-95 data-ending-style:opacity-0",
        "data-instant:transition-none",
        className,
      )}
      {...props}
    />
  );
}

type TooltipArrowProps = Omit<React.ComponentProps<typeof TooltipArrowPrimitive>, "className"> & {
  className?: string;
};

// A small square turned on its edge, pointing at the trigger from whichever side the tooltip
// landed on, even after a flip. Put it inside TooltipContent. `arrowPadding` on the content keeps
// it off the corners.
function TooltipArrow({ className, ...props }: TooltipArrowProps) {
  return (
    <TooltipArrowPrimitive
      className={cn(
        "size-2 rotate-45 rounded-xs bg-foreground",
        "data-[side=top]:top-full data-[side=top]:-translate-y-1/2",
        "data-[side=bottom]:bottom-full data-[side=bottom]:translate-y-1/2",
        "data-[side=left]:left-full data-[side=left]:-translate-x-1/2",
        "data-[side=right]:right-full data-[side=right]:translate-x-1/2",
        className,
      )}
      {...props}
    />
  );
}

type TooltipShortcutProps = Omit<
  React.ComponentProps<typeof TooltipShortcutPrimitive>,
  "className"
> & {
  className?: string;
};

// The tooltip's `shortcut`, or its own, formatted for the platform, like `⌘S` or `Ctrl+S`, in a
// muted key cap at the end. It's a hint only and doesn't bind the keys; screen readers get the
// shortcut from the trigger's `aria-keyshortcuts` instead.
function TooltipShortcut({ className, ...props }: TooltipShortcutProps) {
  return (
    <TooltipShortcutPrimitive
      className={cn(
        "-me-1 inline-flex h-5 items-center rounded-sm bg-background/20 px-1",
        "font-sans text-xs font-medium text-background/80",
        className,
      )}
      {...props}
    />
  );
}

export type {
  TooltipApi,
  TooltipArrowProps,
  TooltipArrowState,
  TooltipContentProps,
  TooltipContentState,
  TooltipController,
  TooltipOpenChangeReason,
  TooltipPayloadChangeReason,
  TooltipProps,
  TooltipShortcutProps,
  TooltipShortcutState,
  TooltipTriggerProps,
  TooltipTriggerState,
};
export {
  createTooltipController,
  Tooltip,
  TooltipArrow,
  TooltipContent,
  TooltipShortcut,
  TooltipTrigger,
};
