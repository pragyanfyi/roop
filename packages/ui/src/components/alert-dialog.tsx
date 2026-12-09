"use client";

import {
  AlertDialogBackdrop as AlertDialogBackdropPrimitive,
  AlertDialogClose as AlertDialogClosePrimitive,
  AlertDialogContent as AlertDialogContentPrimitive,
  AlertDialogDescription as AlertDialogDescriptionPrimitive,
  AlertDialog as AlertDialogPrimitive,
  AlertDialogShortcut as AlertDialogShortcutPrimitive,
  AlertDialogTitle as AlertDialogTitlePrimitive,
  AlertDialogTrigger as AlertDialogTriggerPrimitive,
  createAlertDialogController,
  createConfirm,
} from "@ui-sdk/react/alert-dialog";
import type * as React from "react";
import { type ButtonProps, buttonVariants } from "#/components/button";
import { cn } from "#/lib/utils";

type ButtonLookProps = Pick<ButtonProps, "variant" | "size">;

type AlertDialogProps = React.ComponentProps<typeof AlertDialogPrimitive>;

// A modal dialog that interrupts with something important and waits for an answer, like "Delete
// this project?". It renders no element of its own. It's always modal: the page goes inert, focus
// is trapped, and an outside press never closes it. Escape does, unless `dismissible={false}`.
// Control it with `open` and `onOpenChange`, whose `details.returnValue` is the `value` of the
// Close part that closed it, or from anywhere with `createAlertDialogController()`, or ask with
// `createConfirm()` and `await` the answer.
function AlertDialog(props: AlertDialogProps) {
  return <AlertDialogPrimitive {...props} />;
}

type AlertDialogTriggerProps = Omit<
  React.ComponentProps<typeof AlertDialogTriggerPrimitive>,
  "className"
> &
  ButtonLookProps & {
    className?: string;
  };

// The button that opens it, drawn like Button: outline by default, any Button `variant` and
// `size`. A `shortcut` like "mod+backspace" presses it from anywhere on the page; put an
// AlertDialogShortcut inside to show it. Outside the AlertDialog, connect it with `controller`.
function AlertDialogTrigger({
  className,
  variant = "outline",
  size,
  ...props
}: AlertDialogTriggerProps) {
  return (
    <AlertDialogTriggerPrimitive
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

type AlertDialogBackdropProps = Omit<
  React.ComponentProps<typeof AlertDialogBackdropPrimitive>,
  "className"
> & {
  className?: string;
};

// The dim behind the dialog, a blurred wash of the background. Pressing it does nothing.
// AlertDialogContent renders one for you; render this yourself only with `backdrop={false}` on it.
function AlertDialogBackdrop({ className, ...props }: AlertDialogBackdropProps) {
  return (
    <AlertDialogBackdropPrimitive
      className={cn(
        "fixed inset-0 z-50 bg-background/80 backdrop-blur-xs",
        "transition duration-(--duration-normal) ease-out",
        "data-starting-style:opacity-0 data-ending-style:opacity-0",
        className,
      )}
      {...props}
    />
  );
}

type AlertDialogContentProps<Payload = unknown> = Omit<
  React.ComponentProps<typeof AlertDialogContentPrimitive<Payload>>,
  "className"
> & {
  className?: string;
  /** Renders an AlertDialogBackdrop behind the dialog. */
  backdrop?: boolean;
};

// The dialog, drawn like a Card, centered on the screen and no wider than `max-w-md`, with the
// screen's gutter on small ones. It scales up from the middle as it opens. Its AlertDialogTitle
// names it and its AlertDialogDescription describes it. Focus starts on the first Close part, so
// put the least destructive answer, Cancel, first. Children may be a function of its state, to
// show the `payload` a trigger or `createConfirm()` opened it with.
function AlertDialogContent<Payload = unknown>({
  className,
  backdrop = true,
  ...props
}: AlertDialogContentProps<Payload>) {
  return (
    <>
      {backdrop && <AlertDialogBackdrop />}
      <AlertDialogContentPrimitive<Payload>
        className={cn(
          "fixed inset-x-4 top-1/2 z-50 mx-auto flex max-w-md -translate-y-1/2 flex-col gap-6",
          "max-h-(--visual-viewport-height) overflow-y-auto overscroll-contain",
          "rounded-xl border bg-card p-6 text-card-foreground shadow-lg outline-none",
          "transition duration-(--duration-normal) ease-out",
          "data-starting-style:scale-95 data-starting-style:opacity-0",
          "data-ending-style:scale-95 data-ending-style:opacity-0 data-ending-style:duration-(--duration-fast)",
          className,
        )}
        {...(props as React.ComponentProps<typeof AlertDialogContentPrimitive<Payload>>)}
      />
    </>
  );
}

type AlertDialogHeaderProps = React.ComponentProps<"div">;

// Stacks an optional AlertDialogMedia, the title and the description. Centered on small screens,
// start-aligned from `sm` up.
function AlertDialogHeader({ className, ...props }: AlertDialogHeaderProps) {
  return (
    <div
      data-slot="alert-dialog-header"
      className={cn(
        "flex flex-col items-center gap-2 text-center",
        "sm:items-start sm:text-start",
        className,
      )}
      {...props}
    />
  );
}

type AlertDialogMediaProps = React.ComponentProps<"div"> & {
  /** Tints the tile with the destructive color, for a question that deletes or can't be undone. */
  variant?: "default" | "destructive";
};

// An icon tile above the title. Decorative, so mark its icon `aria-hidden`.
function AlertDialogMedia({ className, variant = "default", ...props }: AlertDialogMediaProps) {
  return (
    <div
      data-slot="alert-dialog-media"
      data-variant={variant}
      className={cn(
        "mb-2 flex size-10 shrink-0 items-center justify-center rounded-lg",
        variant === "destructive"
          ? "bg-destructive/10 text-destructive"
          : "bg-muted text-foreground",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
        className,
      )}
      {...props}
    />
  );
}

type AlertDialogTitleProps = Omit<
  React.ComponentProps<typeof AlertDialogTitlePrimitive>,
  "className"
> & {
  className?: string;
};

// The question, which names the dialog. A level 2 heading.
function AlertDialogTitle({ className, ...props }: AlertDialogTitleProps) {
  return (
    <AlertDialogTitlePrimitive
      className={cn("text-lg leading-snug font-semibold tracking-tight", className)}
      {...props}
    />
  );
}

type AlertDialogDescriptionProps = Omit<
  React.ComponentProps<typeof AlertDialogDescriptionPrimitive>,
  "className"
> & {
  className?: string;
};

// What answering does, muted. Screen readers read it with the title when the dialog opens.
function AlertDialogDescription({ className, ...props }: AlertDialogDescriptionProps) {
  return (
    <AlertDialogDescriptionPrimitive
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

type AlertDialogFooterProps = React.ComponentProps<"div">;

// The answers. Stacked full width on small screens, with the first (Cancel) at the bottom, and in
// a row at the end from `sm` up. Order them Cancel first in the markup either way, so focus
// starts there.
function AlertDialogFooter({ className, ...props }: AlertDialogFooterProps) {
  return (
    <div
      data-slot="alert-dialog-footer"
      className={cn("flex flex-col-reverse gap-2", "sm:flex-row sm:justify-end", className)}
      {...props}
    />
  );
}

type AlertDialogCloseProps = Omit<
  React.ComponentProps<typeof AlertDialogClosePrimitive>,
  "className"
> &
  ButtonLookProps & {
    className?: string;
  };

// A button that answers and closes the dialog, drawn like Button. Its `value` is reported as
// `returnValue`. An `action` runs first; a Promise it returns keeps the dialog open, with this
// button `data-pending` and the others disabled, until it settles. A rejection keeps it open and
// puts the error in the part's state, for children given as a function of `{ pending, error }`.
function AlertDialogClose({ className, variant, size, ...props }: AlertDialogCloseProps) {
  return (
    <AlertDialogClosePrimitive
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

type AlertDialogCancelProps = AlertDialogCloseProps;

// The answer that backs out: an outline AlertDialogClose. Put it first, so focus starts on it.
function AlertDialogCancel({ variant = "outline", ...props }: AlertDialogCancelProps) {
  return <AlertDialogClose variant={variant} {...props} />;
}

type AlertDialogActionProps = AlertDialogCloseProps;

// The answer that agrees: an AlertDialogClose with `value="confirm"`, so `createConfirm()`
// resolves `true` for it. Pass `variant="destructive"` when it deletes or can't be undone.
function AlertDialogAction({ value = "confirm", ...props }: AlertDialogActionProps) {
  return <AlertDialogClose value={value} {...props} />;
}

type AlertDialogShortcutProps = Omit<
  React.ComponentProps<typeof AlertDialogShortcutPrimitive>,
  "className"
> & {
  className?: string;
};

// Shows the trigger's `shortcut` inside it, formatted for the platform (⌘⌫ or Ctrl+Backspace),
// faded at the end of the label. Hidden from screen readers, which hear `aria-keyshortcuts`.
function AlertDialogShortcut({ className, ...props }: AlertDialogShortcutProps) {
  return (
    <AlertDialogShortcutPrimitive
      className={cn("ms-auto text-xs tracking-widest opacity-60", className)}
      {...props}
    />
  );
}

export type {
  AlertDialogActionProps,
  AlertDialogBackdropProps,
  AlertDialogCancelProps,
  AlertDialogCloseProps,
  AlertDialogContentProps,
  AlertDialogDescriptionProps,
  AlertDialogFooterProps,
  AlertDialogHeaderProps,
  AlertDialogMediaProps,
  AlertDialogProps,
  AlertDialogShortcutProps,
  AlertDialogTitleProps,
  AlertDialogTriggerProps,
};
export {
  AlertDialog,
  AlertDialogAction,
  AlertDialogBackdrop,
  AlertDialogCancel,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogShortcut,
  AlertDialogTitle,
  AlertDialogTrigger,
  createAlertDialogController,
  createConfirm,
};
