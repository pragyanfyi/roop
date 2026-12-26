"use client";

import {
  DrawerBackdrop as DrawerBackdropPrimitive,
  DrawerClose as DrawerClosePrimitive,
  DrawerContent as DrawerContentPrimitive,
  DrawerDescription as DrawerDescriptionPrimitive,
  DrawerHandle as DrawerHandlePrimitive,
  DrawerOutlet as DrawerOutletPrimitive,
  Drawer as DrawerPrimitive,
  DrawerShortcut as DrawerShortcutPrimitive,
  DrawerTitle as DrawerTitlePrimitive,
  DrawerTrigger as DrawerTriggerPrimitive,
} from "@ui-sdk/react/drawer";
import type { VariantProps } from "class-variance-authority";
import * as React from "react";
import { buttonVariants } from "#/components/button";
import { cn } from "#/lib/utils";

// Whether the drawer blocks the page, so DrawerContent only dims it then.
const DrawerModalContext = React.createContext(true);

type DrawerProps = React.ComponentProps<typeof DrawerPrimitive>;

// A dialog presented as a sheet that slides in from an edge: `side` is `"bottom"` (the default),
// `"top"`, `"left"`, `"right"`, or `"start"` and `"end"`, which follow the writing direction. It
// follows a finger, mouse or pen, and a drag or flick toward its edge dismisses it.
// `snapPoints` lets it rest at more than one size, like `[0.4, "content"]`: a fraction of the
// screen, pixels, `"…rem"`, `"…%"`, or `"content"` for its own size, which is the largest it can
// be. Modal by default: the page is inert and focus stays inside until it closes. Pass `open` and
// `onOpenChange` to control it, or a `controller` from `createDrawerController()` to drive it from
// anywhere.
function Drawer(props: DrawerProps) {
  return (
    <DrawerModalContext value={(props.modal ?? true) === true}>
      <DrawerPrimitive {...props} />
    </DrawerModalContext>
  );
}

type DrawerTriggerProps = Omit<React.ComponentProps<typeof DrawerTriggerPrimitive>, "className"> &
  VariantProps<typeof buttonVariants> & {
    className?: string;
  };

// A Button that opens the drawer, `variant="outline"` unless you pick another. A `shortcut` like
// `"mod+k"` opens it from anywhere on the page; put a DrawerShortcut inside to show it. Outside the
// Drawer, like one per table row, connect it with `controller`, and hand the content a `payload`.
function DrawerTrigger({ className, variant = "outline", size, ...props }: DrawerTriggerProps) {
  return (
    <DrawerTriggerPrimitive
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

type DrawerShortcutProps = Omit<
  React.ComponentProps<typeof DrawerShortcutPrimitive>,
  "className"
> & {
  className?: string;
};

// The trigger's shortcut, like `Ctrl+K`, at the trigger's end. Screen readers skip it and hear
// `aria-keyshortcuts` instead. It fades rather than taking a color, so it reads on any variant.
function DrawerShortcut({ className, ...props }: DrawerShortcutProps) {
  return (
    <DrawerShortcutPrimitive
      className={cn("ms-auto text-xs font-normal tracking-widest opacity-60", className)}
      {...props}
    />
  );
}

type DrawerBackdropProps = Omit<
  React.ComponentProps<typeof DrawerBackdropPrimitive>,
  "className"
> & {
  className?: string;
};

// Dims the page behind a modal drawer. The drawer sets its opacity as it moves, so it darkens as the
// sheet rises and lightens under a finger. It's the foreground color, faint, in light mode, and the
// background color, dense, in dark mode, so the page recedes either way. At or below `modalAbove`
// it lets presses through to the page. DrawerContent renders one for a modal drawer; render it
// yourself only with `backdrop={false}` on the content.
function DrawerBackdrop({ className, ...props }: DrawerBackdropProps) {
  return (
    <DrawerBackdropPrimitive
      className={cn("fixed inset-0 z-50 bg-foreground/20 dark:bg-background/70", className)}
      {...props}
    />
  );
}

type DrawerContentProps = Omit<React.ComponentProps<typeof DrawerContentPrimitive>, "className"> & {
  className?: string;
  /** Renders a DrawerBackdrop behind the drawer. On by default when the drawer is modal. */
  backdrop?: boolean;
};

// The sheet, drawn like a Popover, a dialog named by its DrawerTitle and described by its
// DrawerDescription. The drawer
// moves it, so it has no transition of its own; with reduced motion it fades instead of sliding.
// From the bottom or top it spans the width, rounds its inner corners and stops short of the far
// edge; from a side it fills the height, three quarters of the width up to `max-w-sm`. Its height
// along the drawer's axis is the largest it can snap to, so give it one, like `h-5/6`, to snap
// larger than its content. A side drawer pads its inner edge, where the handle sits. Parts inside
// read the side through `group/drawer`.
function DrawerContent({ className, backdrop, ...props }: DrawerContentProps) {
  const modal = React.useContext(DrawerModalContext);
  return (
    <>
      {(backdrop ?? modal) && <DrawerBackdrop />}
      <DrawerContentPrimitive
        className={cn(
          "group/drawer relative flex flex-col bg-popover text-popover-foreground shadow-edge-lg outline-none",
          "data-[side=bottom]:max-h-5/6 data-[side=bottom]:w-full",
          "data-[side=bottom]:rounded-t-2xl data-[side=bottom]:border-t",
          "data-[side=top]:max-h-5/6 data-[side=top]:w-full",
          "data-[side=top]:rounded-b-2xl data-[side=top]:border-b",
          "data-[side=left]:h-full data-[side=left]:w-3/4 data-[side=left]:max-w-sm",
          "data-[side=left]:rounded-r-2xl data-[side=left]:border-r data-[side=left]:pr-4",
          "data-[side=right]:h-full data-[side=right]:w-3/4 data-[side=right]:max-w-sm",
          "data-[side=right]:rounded-l-2xl data-[side=right]:border-l data-[side=right]:pl-4",
          className,
        )}
        {...props}
      />
    </>
  );
}

// The bar a handle or grip draws: across the sheet's inner edge from the bottom or top, along it
// from a side.
const barClasses = cn(
  "shrink-0 self-center rounded-full bg-muted-foreground/30",
  "h-1.5 w-12",
  "group-data-[side=left]/drawer:h-12 group-data-[side=left]/drawer:w-1.5",
  "group-data-[side=right]/drawer:h-12 group-data-[side=right]/drawer:w-1.5",
);

// Where the handle or grip sits: first in a bottom drawer, last in a top one, and pinned to the
// inner edge of a side drawer, beside its content.
const barPlacement = cn(
  "group-data-[side=top]/drawer:order-last",
  "group-data-[side=left]/drawer:absolute group-data-[side=left]/drawer:inset-y-0",
  "group-data-[side=left]/drawer:right-0",
  "group-data-[side=right]/drawer:absolute group-data-[side=right]/drawer:inset-y-0",
  "group-data-[side=right]/drawer:left-0",
);

type DrawerHandleProps = Omit<React.ComponentProps<typeof DrawerHandlePrimitive>, "className"> & {
  className?: string;
};

// The grabber, a button for a drawer with more than one snap point. Pressing it moves to the next
// snap point, wrapping to the smallest; arrow keys along the drawer step, and Home and End go to the
// smallest and largest. It's named "Resize"; pass `aria-label` in another language. The bar is
// drawn inside a larger hit area, and rings on keyboard focus. With one snap point, use DrawerGrip.
function DrawerHandle({ className, children, ...props }: DrawerHandleProps) {
  return (
    <DrawerHandlePrimitive
      aria-label="Resize"
      className={cn(
        "group/handle flex shrink-0 cursor-grab items-center justify-center self-stretch p-3",
        "outline-none active:cursor-grabbing",
        barPlacement,
        className,
      )}
      {...props}
    >
      {children ?? (
        <span
          aria-hidden="true"
          className={cn(
            barClasses,
            "transition duration-(--duration-normal) ease-out",
            "group-hover/handle:bg-muted-foreground/50",
            "group-focus-visible/handle:outline-1 group-focus-visible/handle:outline-solid group-focus-visible/handle:outline-ring group-focus-visible/handle:ring-3 group-focus-visible/handle:ring-ring/50",
          )}
        />
      )}
    </DrawerHandlePrimitive>
  );
}

type DrawerGripProps = React.ComponentProps<"div">;

// The same bar as DrawerHandle, but only a hint that the sheet can be dragged: hidden from screen
// readers and not focusable, for a drawer with a single snap point, where a handle would be a button
// that does nothing. The whole sheet drags either way.
function DrawerGrip({ className, ...props }: DrawerGripProps) {
  return (
    <div
      aria-hidden="true"
      data-slot="drawer-grip"
      className={cn("flex shrink-0 items-center justify-center p-3", barPlacement, className)}
      {...props}
    >
      <div className={barClasses} />
    </div>
  );
}

type DrawerHeaderProps = React.ComponentProps<"div">;

// Stacks the title and description. Put a DrawerClose beside them for a close button at the top.
function DrawerHeader({ className, ...props }: DrawerHeaderProps) {
  return (
    <div
      data-slot="drawer-header"
      className={cn("flex shrink-0 flex-col gap-1.5 p-4", className)}
      {...props}
    />
  );
}

type DrawerTitleProps = Omit<React.ComponentProps<typeof DrawerTitlePrimitive>, "className"> & {
  className?: string;
};

// Names the drawer. A level 2 heading; pass `render={<h3 />}` for another level.
function DrawerTitle({ className, ...props }: DrawerTitleProps) {
  return (
    <DrawerTitlePrimitive
      className={cn("text-base leading-snug font-medium text-popover-foreground", className)}
      {...props}
    />
  );
}

type DrawerDescriptionProps = Omit<
  React.ComponentProps<typeof DrawerDescriptionPrimitive>,
  "className"
> & {
  className?: string;
};

// Describes the drawer to screen readers while it's on the page. A paragraph.
function DrawerDescription({ className, ...props }: DrawerDescriptionProps) {
  return (
    <DrawerDescriptionPrimitive
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

type DrawerBodyProps = React.ComponentProps<"div">;

// The part between header and footer that scrolls when the content is taller than the sheet. A drag
// on it scrolls to the top before it moves the drawer, and below the largest snap point a push grows
// the drawer before it scrolls. Scrolling clips at its edges, so it reaches 4px past its content
// above and below, room for the focus ring of a field sitting there.
function DrawerBody({ className, ...props }: DrawerBodyProps) {
  return (
    <div
      data-slot="drawer-body"
      className={cn("-my-1 min-h-0 flex-1 overflow-y-auto px-4 py-1", className)}
      {...props}
    />
  );
}

type DrawerFooterProps = React.ComponentProps<"div">;

// Actions at the end of the sheet, stacked full width so they're easy to reach with a thumb. Put
// the least risky first: opening from the keyboard focuses it.
function DrawerFooter({ className, ...props }: DrawerFooterProps) {
  return (
    <div
      data-slot="drawer-footer"
      className={cn("mt-auto flex shrink-0 flex-col gap-2 p-4", className)}
      {...props}
    />
  );
}

type DrawerCloseProps = Omit<React.ComponentProps<typeof DrawerClosePrimitive>, "className"> &
  VariantProps<typeof buttonVariants> & {
    className?: string;
  };

// A Button that closes the drawer, reporting its `value` as the close's `returnValue`. An `action`
// runs first; a Promise it returns keeps the drawer open, the button pending, until it settles, and
// a rejection keeps it open. With children it's an outline Button; without, a ghost icon button
// with an ×, named "Close" (pass `aria-label` in another language).
function DrawerClose({ className, variant, size, children, ...props }: DrawerCloseProps) {
  if (children !== undefined) {
    return (
      <DrawerClosePrimitive
        className={cn(buttonVariants({ variant: variant ?? "outline", size }), className)}
        {...props}
      >
        {children}
      </DrawerClosePrimitive>
    );
  }
  return (
    <DrawerClosePrimitive
      aria-label="Close"
      className={cn(
        buttonVariants({ variant: variant ?? "ghost", size: size ?? "icon" }),
        "size-8 rounded-md text-muted-foreground hover:text-foreground",
        className,
      )}
      {...props}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </DrawerClosePrimitive>
  );
}

type DrawerOutletProps = Omit<React.ComponentProps<typeof DrawerOutletPrimitive>, "className"> & {
  className?: string;
};

// An element that follows the drawer, like the page behind it: it plays its `keyframes`, like
// `{ scale: [1, 0.94] }`, from the first while collapsed to the last at the largest snap point, and
// gets the `--drawer-progress`, `--drawer-dim` and `--drawer-expand` variables. Outside the Drawer,
// pass its `controller`. It adds no look of its own: style it from those variables or `data-open`.
function DrawerOutlet(props: DrawerOutletProps) {
  return <DrawerOutletPrimitive {...props} />;
}

export type {
  DrawerApi,
  DrawerBackdropState,
  DrawerContentState,
  DrawerController,
  DrawerDismissAttemptDetails,
  DrawerDismissReason,
  DrawerHandleState,
  DrawerKeyframes,
  DrawerOpenChangeReason,
  DrawerOutletState,
  DrawerPayloadChangeReason,
  DrawerSide,
  DrawerSnapPointChangeReason,
  SheetPhysics,
  SnapPoint,
} from "@ui-sdk/react/drawer";
export { createDrawerController, sheetPhysics } from "@ui-sdk/react/drawer";
export type {
  DrawerBackdropProps,
  DrawerBodyProps,
  DrawerCloseProps,
  DrawerContentProps,
  DrawerDescriptionProps,
  DrawerFooterProps,
  DrawerGripProps,
  DrawerHandleProps,
  DrawerHeaderProps,
  DrawerOutletProps,
  DrawerProps,
  DrawerShortcutProps,
  DrawerTitleProps,
  DrawerTriggerProps,
};
export {
  Drawer,
  DrawerBackdrop,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerGrip,
  DrawerHandle,
  DrawerHeader,
  DrawerOutlet,
  DrawerShortcut,
  DrawerTitle,
  DrawerTrigger,
};
