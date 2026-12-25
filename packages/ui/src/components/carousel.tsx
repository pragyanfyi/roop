"use client";

import {
  CarouselContent as CarouselContentPrimitive,
  CarouselIndicatorGroup as CarouselIndicatorGroupPrimitive,
  CarouselIndicator as CarouselIndicatorPrimitive,
  CarouselItem as CarouselItemPrimitive,
  CarouselNext as CarouselNextPrimitive,
  CarouselPlayToggle as CarouselPlayTogglePrimitive,
  CarouselPrevious as CarouselPreviousPrimitive,
  Carousel as CarouselPrimitive,
  CarouselViewport as CarouselViewportPrimitive,
} from "@ui-sdk/react/carousel";
import type { VariantProps } from "class-variance-authority";
import type * as React from "react";
import { buttonVariants } from "#/components/button";
import { cn } from "#/lib/utils";

type ButtonVariant = VariantProps<typeof buttonVariants>["variant"];
type ButtonSize = VariantProps<typeof buttonVariants>["size"];

type CarouselProps = Omit<React.ComponentProps<typeof CarouselPrimitive>, "className"> & {
  className?: string;
};

// Slides that scroll a page at a time, like product photos or featured stories: a `region`, named
// with `aria-label`, around a CarouselViewport and the controls. Swipes and trackpads scroll it
// natively, a mouse drags it and arrow keys page it. It's uncontrolled with `defaultPage` (1 by
// default), or controlled with `page` and `onPageChange`, whose details carry the reason and can
// `cancel()` the change. `loop` goes round past the ends, `slidesPerPage` moves several slides at
// once ("auto" moves as many as show), `align` lines pages up, and a `controller`, from
// `createCarouselController()`, moves it from anywhere.
//
// `defaultPlaying` rotates it every `interval` ms. Add a CarouselPlayToggle whenever it rotates, so
// people can stop it. Rotation pauses under the mouse, stops when keyboard focus moves in and
// doesn't start on its own with reduced motion, which also makes page changes immediate. If you
// control `playing`, check the preference yourself.
//
// `orientation="vertical"` puts the viewport and the indicators side by side; give the viewport a
// height. `disabled` turns it off, like at a breakpoint where the slides lay out as a grid.
function Carousel({ className, ...props }: CarouselProps) {
  return (
    <CarouselPrimitive
      className={cn(
        "group/carousel flex w-full min-w-0 flex-col gap-4",
        "data-[orientation=vertical]:flex-row data-[orientation=vertical]:items-center",
        className,
      )}
      {...props}
    />
  );
}

type CarouselViewportProps = Omit<
  React.ComponentProps<typeof CarouselViewportPrimitive>,
  "className"
> & {
  className?: string;
};

// The window onto the slides, around a CarouselContent. It takes focus for the arrow keys. It
// reaches half a gap past the slides on every side, so their shadows and focus rings aren't cut
// off; let it stretch or give it `flex-1` rather than `w-full`, which leaves that out.
function CarouselViewport({ className, ...props }: CarouselViewportProps) {
  return (
    <CarouselViewportPrimitive
      className={cn(
        "-m-2 min-h-0 min-w-0 scrollbar-none rounded-xl outline-none",
        "data-[orientation=vertical]:flex-1",
        "focus-visible:outline-1 focus-visible:outline-solid focus-visible:outline-ring focus-visible:ring-3 focus-visible:ring-ring/50",
        "data-dragging:cursor-grabbing data-dragging:select-none",
        className,
      )}
      {...props}
    />
  );
}

type CarouselContentProps = Omit<
  React.ComponentProps<typeof CarouselContentPrimitive>,
  "className"
> & {
  className?: string;
};

// The row of CarouselItems, or the column when vertical. Screen readers hear slides as they come
// into view, except while the carousel rotates.
function CarouselContent({ className, ...props }: CarouselContentProps) {
  return (
    <CarouselContentPrimitive
      className={cn(
        "flex data-[orientation=vertical]:h-full data-[orientation=vertical]:flex-col",
        className,
      )}
      {...props}
    />
  );
}

type CarouselItemProps = Omit<React.ComponentProps<typeof CarouselItemPrimitive>, "className"> & {
  className?: string;
};

// One slide, as wide as the viewport, or as tall when vertical. Show several with a basis, like
// `basis-1/2 lg:basis-1/3`. Its padding is half the gap between slides, so the fractions add up.
// It's named by its position, like "1 of 5", unless it has an `aria-label`, and stays out of the
// tab order while it's out of view.
function CarouselItem({ className, ...props }: CarouselItemProps) {
  return (
    <CarouselItemPrimitive
      className={cn("min-h-0 min-w-0 shrink-0 grow-0 basis-full p-2", className)}
      {...props}
    />
  );
}

type CarouselStepProps = Omit<
  React.ComponentProps<typeof CarouselNextPrimitive>,
  "className" | "children"
> & {
  className?: string;
  children?: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
};

// Goes to the previous page, drawn as a round outline icon Button with a chevron, named "Previous
// slide". Pass children to change what it shows, with an `aria-label` for an icon on its own.
// `variant` and `size` take Button's. On the first page, unless it loops, it dims and says it's
// disabled, and stays focusable. Outside the carousel, pass its `controller`.
function CarouselPrevious({
  className,
  variant = "outline",
  size = "icon",
  children,
  ...props
}: CarouselStepProps) {
  return (
    <CarouselPreviousPrimitive
      aria-label={children ? undefined : "Previous slide"}
      className={cn(
        buttonVariants({ variant, size }),
        size === "icon" && "rounded-full",
        className,
      )}
      {...props}
    >
      {children ?? <ChevronIcon direction="start" />}
    </CarouselPreviousPrimitive>
  );
}

// Goes to the next page, drawn as a round outline icon Button with a chevron, named "Next slide".
// It takes the same props as CarouselPrevious. On the last page, unless it loops, it dims and says
// it's disabled, and stays focusable.
function CarouselNext({
  className,
  variant = "outline",
  size = "icon",
  children,
  ...props
}: CarouselStepProps) {
  return (
    <CarouselNextPrimitive
      aria-label={children ? undefined : "Next slide"}
      className={cn(
        buttonVariants({ variant, size }),
        size === "icon" && "rounded-full",
        className,
      )}
      {...props}
    >
      {children ?? <ChevronIcon direction="end" />}
    </CarouselNextPrimitive>
  );
}

type CarouselIndicatorGroupProps = Omit<
  React.ComponentProps<typeof CarouselIndicatorGroupPrimitive>,
  "className"
> & {
  className?: string;
};

// The dots, one CarouselIndicator per page unless it has children, as a `tablist` with one tab stop
// named "Choose a slide". Arrow keys move between them and show their page. They run down a column
// when the carousel is vertical. Children can be a function of `page` and `pageCount`, which is
// null until the slides are measured.
function CarouselIndicatorGroup({ className, children, ...props }: CarouselIndicatorGroupProps) {
  return (
    <CarouselIndicatorGroupPrimitive
      aria-label="Choose a slide"
      className={cn(
        "flex min-h-6 min-w-6 flex-wrap items-center justify-center",
        "group-data-[orientation=vertical]/carousel:flex-col",
        className,
      )}
      {...props}
    >
      {children ??
        (({ pageCount }) =>
          Array.from({ length: pageCount ?? 0 }, (_, index) => (
            <CarouselIndicator key={index} page={index + 1} />
          )))}
    </CarouselIndicatorGroupPrimitive>
  );
}

type CarouselIndicatorProps = Omit<
  React.ComponentProps<typeof CarouselIndicatorPrimitive>,
  "className"
> & {
  className?: string;
};

// One page's dot, which stretches into a primary pill while its page shows. Its hit area is larger
// than the dot. With a `page` it's named "Page 2"; otherwise its page comes from its order, and it
// needs an `aria-label`.
function CarouselIndicator({ className, page, ...props }: CarouselIndicatorProps) {
  return (
    <CarouselIndicatorPrimitive
      page={page}
      aria-label={page === undefined ? undefined : `Page ${page}`}
      className={cn(
        "flex min-h-6 min-w-6 shrink-0 cursor-pointer items-center justify-center rounded-full outline-none",
        "before:size-2 before:rounded-full before:bg-muted-foreground/80 before:transition-all before:duration-(--duration-normal) before:ease-out",
        "hover:before:bg-muted-foreground",
        "data-selected:before:w-5 data-selected:before:bg-primary",
        "group-data-[orientation=vertical]/carousel:data-selected:before:h-5 group-data-[orientation=vertical]/carousel:data-selected:before:w-2",
        "data-selected:px-0.5 group-data-[orientation=vertical]/carousel:data-selected:px-0 group-data-[orientation=vertical]/carousel:data-selected:py-0.5",
        "focus-visible:outline-1 focus-visible:outline-solid focus-visible:outline-ring focus-visible:ring-3 focus-visible:ring-ring/50",
        className,
      )}
      {...props}
    />
  );
}

type CarouselPlayToggleProps = Omit<
  React.ComponentProps<typeof CarouselPlayTogglePrimitive>,
  "className"
> & {
  className?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
};

// Starts and stops rotation, drawn as a round ghost icon Button that shows pause while the carousel
// rotates and play while it doesn't, named "Stop slide rotation" or "Start slide rotation". Put it
// before the slides, so keyboards and screen readers reach it first. Children can be a function of
// `playing` and `paused`; name an icon of your own with `sr-only` text that says which it does.
// `variant` and `size` take Button's.
function CarouselPlayToggle({
  className,
  variant = "ghost",
  size = "icon",
  children,
  ...props
}: CarouselPlayToggleProps) {
  return (
    <CarouselPlayTogglePrimitive
      className={cn(
        buttonVariants({ variant, size }),
        size === "icon" && "rounded-full",
        className,
      )}
      {...props}
    >
      {children ??
        (({ playing }) => (
          <>
            {playing ? <PauseIcon /> : <PlayIcon />}
            <span className="sr-only">
              {playing ? "Stop slide rotation" : "Start slide rotation"}
            </span>
          </>
        ))}
    </CarouselPlayTogglePrimitive>
  );
}

// A chevron toward the start or the end of the slides: flipped in right-to-left text, and turned to
// point up or down inside a vertical carousel.
function ChevronIcon({ direction }: { direction: "start" | "end" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="rtl:-scale-x-100 group-data-[orientation=vertical]/carousel:scale-x-100 group-data-[orientation=vertical]/carousel:rotate-90"
    >
      <path d={direction === "start" ? "m15 18-6-6 6-6" : "m9 18 6-6-6-6"} />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <rect x="6" y="5" width="4" height="14" rx="1" />
      <rect x="14" y="5" width="4" height="14" rx="1" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m8 6 10 6-10 6z" />
    </svg>
  );
}

export {
  type CarouselAlign,
  type CarouselController,
  type CarouselIndicatorGroupState,
  type CarouselIndicatorState,
  type CarouselItemState,
  type CarouselOrientation,
  type CarouselPageChangeReason,
  type CarouselPageOptions,
  type CarouselPlayingChangeReason,
  type CarouselPlayingOptions,
  type CarouselPlayToggleState,
  type CarouselSlidesPerPage,
  type CarouselState,
  type CarouselStepState,
  type CarouselViewportState,
  createCarouselController,
} from "@ui-sdk/react/carousel";
export type {
  CarouselContentProps,
  CarouselIndicatorGroupProps,
  CarouselIndicatorProps,
  CarouselItemProps,
  CarouselPlayToggleProps,
  CarouselProps,
  CarouselStepProps,
  CarouselViewportProps,
};
export {
  Carousel,
  CarouselContent,
  CarouselIndicator,
  CarouselIndicatorGroup,
  CarouselItem,
  CarouselNext,
  CarouselPlayToggle,
  CarouselPrevious,
  CarouselViewport,
};
