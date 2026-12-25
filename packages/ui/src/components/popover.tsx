"use client";

import {
  PopoverArrow as PopoverArrowPrimitive,
  PopoverClose as PopoverClosePrimitive,
  PopoverContent as PopoverContentPrimitive,
  PopoverDescription as PopoverDescriptionPrimitive,
  Popover as PopoverPrimitive,
  PopoverShortcut as PopoverShortcutPrimitive,
  PopoverTitle as PopoverTitlePrimitive,
  PopoverTrigger as PopoverTriggerPrimitive,
} from "@ui-sdk/react/popover";
import type { VariantProps } from "class-variance-authority";
import type * as React from "react";
import { buttonVariants } from "#/components/button";
import { cn } from "#/lib/utils";

type PopoverProps = React.ComponentProps<typeof PopoverPrimitive>;

// Holds the open state and renders no element of its own. Put a PopoverTrigger and a
// PopoverContent inside. It's uncontrolled with `defaultOpen`, or controlled with `open` and
// `onOpenChange`. `modal` traps focus (`"trap-focus"`) or also makes the page inert (`true`);
// `openOnHover` opens it on hover as well as on press; `presentation="sheet"` (or `"auto"` on
// small touch screens) slides it up from the bottom; a `controller` from
// `createPopoverController()` opens it from anywhere.
function Popover(props: PopoverProps) {
  return <PopoverPrimitive {...props} />;
}

type PopoverTriggerProps = Omit<React.ComponentProps<typeof PopoverTriggerPrimitive>, "className"> &
  VariantProps<typeof buttonVariants> & {
    className?: string;
  };

// The button that opens and closes the popover, drawn as an outline Button; `variant` and `size`
// take Button's. With `shortcut`, like "mod+i", the keys open it too. A trigger outside the
// Popover connects through `controller`, and its `payload` reaches the content.
function PopoverTrigger({ className, variant = "outline", size, ...props }: PopoverTriggerProps) {
  return (
    <PopoverTriggerPrimitive
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

type PopoverContentProps<Payload = unknown> = Omit<
  React.ComponentProps<typeof PopoverContentPrimitive<Payload>>,
  "className"
> & {
  className?: string;
};

// The panel, a dialog named by its title and described by its description. It opens below the
// trigger, scaling from it, and flips to stay on screen. Focus moves to its first focusable
// element and returns to the trigger on Escape. As a sheet it spans the bottom of the screen.
// Children can be a function of its state, whose `payload` is the opening trigger's (typed by
// `PopoverContent<Payload>`). With a PopoverArrow, pass a larger `sideOffset`, like 10, so the arrow clears the trigger.
function PopoverContent<Payload = unknown>({ className, ...props }: PopoverContentProps<Payload>) {
  return (
    <PopoverContentPrimitive<Payload>
      className={cn(
        "relative z-50 flex w-72 max-w-(--available-width) flex-col gap-4 rounded-xl border bg-popover p-4",
        "text-sm text-popover-foreground shadow-edge-md outline-none",
        "origin-(--transform-origin) transition duration-(--duration-fast) ease-out",
        "data-starting-style:opacity-0 data-ending-style:opacity-0",
        "data-[presentation=popover]:data-starting-style:scale-95",
        "data-[presentation=popover]:data-ending-style:scale-95",
        "data-[presentation=sheet]:w-full data-[presentation=sheet]:max-w-none",
        "data-[presentation=sheet]:rounded-b-none data-[presentation=sheet]:border-b-0",
        "data-[presentation=sheet]:p-6",
        "has-[>[data-corner]]:*:data-[slot=popover-header]:pe-6",
        className,
      )}
      {...props}
    />
  );
}

type PopoverArrowProps = Omit<React.ComponentProps<typeof PopoverArrowPrimitive>, "className"> & {
  className?: string;
};

// A small diamond on the panel's edge that points at the trigger, on whichever side the panel
// landed. It shares the panel's fill and border, so the two read as one shape. Hidden in a sheet.
function PopoverArrow({ className, ...props }: PopoverArrowProps) {
  return (
    <PopoverArrowPrimitive
      className={cn(
        "size-2.5 rotate-45 border-border bg-popover",
        "in-data-[presentation=sheet]:hidden",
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

type PopoverHeaderProps = React.ComponentProps<"div">;

// Stacks the title and description. In a panel with a corner PopoverClose, it leaves room for it.
function PopoverHeader({ className, ...props }: PopoverHeaderProps) {
  return (
    <div data-slot="popover-header" className={cn("flex flex-col gap-1", className)} {...props} />
  );
}

type PopoverTitleProps = Omit<React.ComponentProps<typeof PopoverTitlePrimitive>, "className"> & {
  className?: string;
};

// The popover's name, a level 2 heading by default.
function PopoverTitle({ className, ...props }: PopoverTitleProps) {
  return (
    <PopoverTitlePrimitive
      className={cn("text-base leading-tight font-medium text-popover-foreground", className)}
      {...props}
    />
  );
}

type PopoverDescriptionProps = Omit<
  React.ComponentProps<typeof PopoverDescriptionPrimitive>,
  "className"
> & {
  className?: string;
};

// Muted text that describes the popover.
function PopoverDescription({ className, ...props }: PopoverDescriptionProps) {
  return (
    <PopoverDescriptionPrimitive
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

type PopoverCloseProps = Omit<React.ComponentProps<typeof PopoverClosePrimitive>, "className"> &
  VariantProps<typeof buttonVariants> & {
    className?: string;
  };

// A button that closes the popover. With children it's a Button, outline and small by default,
// for a row of actions. Without them it's a ghost x in the panel's top corner, named "Close";
// pass `aria-label` in another language.
function PopoverClose({ className, variant, size, children, ...props }: PopoverCloseProps) {
  if (children === undefined) {
    return (
      <PopoverClosePrimitive
        aria-label="Close"
        data-corner=""
        className={cn(
          buttonVariants({ variant: variant ?? "ghost", size: size ?? "icon" }),
          "absolute end-2 top-2 size-7 rounded-md text-muted-foreground hover:text-foreground",
          className,
        )}
        {...props}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </PopoverClosePrimitive>
    );
  }
  return (
    <PopoverClosePrimitive
      className={cn(
        buttonVariants({ variant: variant ?? "outline", size: size ?? "sm" }),
        className,
      )}
      {...props}
    >
      {children}
    </PopoverClosePrimitive>
  );
}

type PopoverShortcutProps = Omit<
  React.ComponentProps<typeof PopoverShortcutPrimitive>,
  "className"
> & {
  className?: string;
};

// The trigger's shortcut in the platform's keys, like ⌘I or Ctrl+I, shown inside the trigger.
// Screen readers hear `aria-keyshortcuts` on the trigger instead.
function PopoverShortcut({ className, ...props }: PopoverShortcutProps) {
  return (
    <PopoverShortcutPrimitive
      className={cn("ms-auto text-xs tracking-widest text-muted-foreground", className)}
      {...props}
    />
  );
}

export {
  createPopoverController,
  type PopoverController,
  type PopoverOpenChangeReason,
} from "@ui-sdk/react/popover";
export type {
  PopoverArrowProps,
  PopoverCloseProps,
  PopoverContentProps,
  PopoverDescriptionProps,
  PopoverHeaderProps,
  PopoverProps,
  PopoverShortcutProps,
  PopoverTitleProps,
  PopoverTriggerProps,
};
export {
  Popover,
  PopoverArrow,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverShortcut,
  PopoverTitle,
  PopoverTrigger,
};
