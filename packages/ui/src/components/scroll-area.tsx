"use client";

import {
  ScrollAreaContent as ScrollAreaContentPrimitive,
  ScrollAreaCorner as ScrollAreaCornerPrimitive,
  ScrollArea as ScrollAreaPrimitive,
  ScrollAreaScrollbar as ScrollAreaScrollbarPrimitive,
  ScrollAreaScrollToEnd as ScrollAreaScrollToEndPrimitive,
  ScrollAreaThumb as ScrollAreaThumbPrimitive,
  ScrollAreaViewport as ScrollAreaViewportPrimitive,
} from "@ui-sdk/react/scroll-area";
import type { VariantProps } from "class-variance-authority";
import type * as React from "react";
import { buttonVariants } from "#/components/button";
import { cn } from "#/lib/utils";

type ScrollAreaProps = Omit<React.ComponentProps<typeof ScrollAreaPrimitive>, "className"> & {
  className?: string;
};

// Holds the parts and places the scrollbars against its edges. Give it a size, like `h-72`; put
// a ScrollAreaViewport inside, then a ScrollAreaScrollbar for each axis to style. `type` decides
// when the scrollbars show: on `"hover"` (the default) or while scrolling, only while scrolling
// (`"scroll"`), whenever the content overflows (`"auto"`) or `"always"`; `scrollHideDelay` keeps
// them a while after. `stickToEnd` starts at the bottom and follows new content, like a chat, and
// a `controller` from `createScrollAreaController()` scrolls it from anywhere.
function ScrollArea({ className, ...props }: ScrollAreaProps) {
  return <ScrollAreaPrimitive className={cn("group/scroll-area", className)} {...props} />;
}

type ScrollAreaViewportProps = Omit<
  React.ComponentProps<typeof ScrollAreaViewportPrimitive>,
  "className"
> & {
  className?: string;
};

// The native scroller, filling the root, so the wheel, touch, keyboard and find in page work as
// usual. With nothing focusable inside it's a tab stop, ringed on focus. Give it `role="region"`
// and an `aria-label` when it's worth finding as a landmark.
function ScrollAreaViewport({ className, ...props }: ScrollAreaViewportProps) {
  return (
    <ScrollAreaViewportPrimitive
      className={cn(
        "size-full outline-none",
        "transition-shadow duration-(--duration-fast) focus-visible:-outline-offset-1 focus-visible:outline-1 focus-visible:outline-solid focus-visible:outline-ring focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset",
        className,
      )}
      {...props}
    />
  );
}

type ScrollAreaContentProps = Omit<
  React.ComponentProps<typeof ScrollAreaContentPrimitive>,
  "className"
> & {
  className?: string;
};

// Wraps the content inside the viewport. With a horizontal scrollbar it grows as wide as the
// content instead of wrapping.
function ScrollAreaContent({ className, ...props }: ScrollAreaContentProps) {
  return <ScrollAreaContentPrimitive className={cn(className)} {...props} />;
}

type ScrollAreaScrollbarProps = Omit<
  React.ComponentProps<typeof ScrollAreaScrollbarPrimitive>,
  "className" | "children"
> & {
  className?: string;
  children?: React.ReactNode;
};

// A thin track over the viewport's edge, vertical by default or `orientation="horizontal"`. It
// fades in while it should show, by the root's `type`, and holds a ScrollAreaThumb, which it
// renders itself when given no children. Screen readers skip it; they scroll the viewport.
function ScrollAreaScrollbar({ className, children, ...props }: ScrollAreaScrollbarProps) {
  return (
    <ScrollAreaScrollbarPrimitive
      className={cn(
        "flex p-px opacity-0 transition-opacity duration-(--duration-normal) ease-out",
        "data-visible:opacity-100",
        "data-[orientation=vertical]:w-2.5 data-[orientation=vertical]:flex-col",
        "data-[orientation=horizontal]:h-2.5",
        className,
      )}
      {...props}
    >
      {children ?? <ScrollAreaThumb />}
    </ScrollAreaScrollbarPrimitive>
  );
}

type ScrollAreaThumbProps = Omit<
  React.ComponentProps<typeof ScrollAreaThumbPrimitive>,
  "className"
> & {
  className?: string;
};

// The rounded pill that shows where the view is and drags it. It sizes and moves itself along
// its scrollbar's axis, and darkens under the pointer and while dragged.
function ScrollAreaThumb({ className, ...props }: ScrollAreaThumbProps) {
  return (
    <ScrollAreaThumbPrimitive
      className={cn(
        "relative flex-none rounded-full bg-border transition-colors duration-(--duration-fast)",
        "hover:bg-muted-foreground/40 data-dragging:bg-muted-foreground/40",
        "data-[orientation=vertical]:w-full data-[orientation=horizontal]:h-full",
        className,
      )}
      {...props}
    />
  );
}

type ScrollAreaCornerProps = Omit<
  React.ComponentProps<typeof ScrollAreaCornerPrimitive>,
  "className"
> & {
  className?: string;
};

// Fills the corner where a vertical and a horizontal scrollbar meet, only while both show.
function ScrollAreaCorner({ className, ...props }: ScrollAreaCornerProps) {
  return <ScrollAreaCornerPrimitive className={cn(className)} {...props} />;
}

type ScrollAreaFadeProps = React.ComponentProps<"div"> & {
  edge?: "top" | "bottom" | "start" | "end";
  surface?: "background" | "card" | "popover" | "sidebar";
};

const fadeSurfaces = {
  background: "from-background",
  card: "from-card",
  popover: "from-popover",
  sidebar: "from-sidebar",
} as const;

const fadeEdges = {
  top: "inset-x-0 top-0 h-8 bg-linear-to-b group-data-at-y-start/scroll-area:opacity-0",
  bottom: "inset-x-0 bottom-0 h-8 bg-linear-to-t group-data-at-y-end/scroll-area:opacity-0",
  start:
    "inset-y-0 start-0 w-8 bg-linear-to-r rtl:bg-linear-to-l group-data-at-x-start/scroll-area:opacity-0",
  end: "inset-y-0 end-0 w-8 bg-linear-to-l rtl:bg-linear-to-r group-data-at-x-end/scroll-area:opacity-0",
} as const;

// A gradient over one `edge` of the viewport, from the surface to clear, that shows while there's
// more content past that edge and fades out once the view reaches it. Put it inside ScrollArea,
// after the viewport and before the scrollbars. `surface` matches the fill behind the scroll
// area: the page background by default, or a card, popover or sidebar.
function ScrollAreaFade({
  className,
  edge = "top",
  surface = "background",
  ...props
}: ScrollAreaFadeProps) {
  return (
    <div
      aria-hidden="true"
      data-slot="scroll-area-fade"
      data-edge={edge}
      className={cn(
        "pointer-events-none absolute to-transparent",
        "transition-opacity duration-(--duration-normal) ease-out",
        fadeSurfaces[surface],
        fadeEdges[edge],
        className,
      )}
      {...props}
    />
  );
}

type ScrollAreaScrollToEndProps = Omit<
  React.ComponentProps<typeof ScrollAreaScrollToEndPrimitive>,
  "className"
> &
  VariantProps<typeof buttonVariants> & {
    className?: string;
  };

// A button, like "Jump to latest", that scrolls to the end. It floats at the bottom center, drawn
// as a small outline Button, and fades in only while the view is away from the end; while hidden
// it's inert. Name it with its content.
function ScrollAreaScrollToEnd({
  className,
  variant = "outline",
  size = "sm",
  ...props
}: ScrollAreaScrollToEndProps) {
  return (
    <ScrollAreaScrollToEndPrimitive
      className={cn(
        buttonVariants({ variant, size }),
        "absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-background shadow-md",
        "translate-y-1 opacity-0 transition duration-(--duration-normal) ease-out",
        "data-visible:translate-y-0 data-visible:opacity-100",
        className,
      )}
      {...props}
    />
  );
}

export {
  createScrollAreaController,
  type ScrollAreaController,
  type ScrollAreaType,
} from "@ui-sdk/react/scroll-area";
export type {
  ScrollAreaContentProps,
  ScrollAreaCornerProps,
  ScrollAreaFadeProps,
  ScrollAreaProps,
  ScrollAreaScrollbarProps,
  ScrollAreaScrollToEndProps,
  ScrollAreaThumbProps,
  ScrollAreaViewportProps,
};
export {
  ScrollArea,
  ScrollAreaContent,
  ScrollAreaCorner,
  ScrollAreaFade,
  ScrollAreaScrollbar,
  ScrollAreaScrollToEnd,
  ScrollAreaThumb,
  ScrollAreaViewport,
};
