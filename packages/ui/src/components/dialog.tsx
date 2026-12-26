"use client";

import {
  DialogBackdrop as DialogBackdropPrimitive,
  DialogClose as DialogClosePrimitive,
  DialogContent as DialogContentPrimitive,
  DialogDescription as DialogDescriptionPrimitive,
  Dialog as DialogPrimitive,
  DialogShortcut as DialogShortcutPrimitive,
  DialogTitle as DialogTitlePrimitive,
  DialogTrigger as DialogTriggerPrimitive,
} from "@ui-sdk/react/dialog";
import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";
import { buttonVariants } from "#/components/button";
import { cn } from "#/lib/utils";

type DialogProps = React.ComponentProps<typeof DialogPrimitive>;

// A window over the page that asks for the user's attention. It renders no element: put a
// DialogTrigger and a DialogContent inside. Open state is uncontrolled with `defaultOpen`, or
// controlled with `open` and `onOpenChange`, whose details give the reason and let you cancel.
// By default it's modal: the page behind is inert and doesn't scroll, focus stays inside, and
// Escape or a press outside closes it. `modal="trap-focus"` keeps the page usable, `modal={false}`
// lets Tab leave too, and `dismissible={false}` refuses Escape and outside presses (Close parts
// still close it). A `controller` from createDialogController opens it from anywhere.
function Dialog(props: DialogProps) {
  return <DialogPrimitive {...props} />;
}

type DialogTriggerProps = Omit<React.ComponentProps<typeof DialogTriggerPrimitive>, "className"> &
  VariantProps<typeof buttonVariants> & {
    className?: string;
  };

// A Button that opens the dialog, outline by default. `shortcut="mod+k"` opens it from anywhere on
// the page; put a DialogShortcut inside to show the keys. Outside the Dialog, like one per table
// row, it connects through `controller` and can pass a `payload` to the content.
function DialogTrigger({ className, variant = "outline", size, ...props }: DialogTriggerProps) {
  return (
    <DialogTriggerPrimitive
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

type DialogShortcutProps = Omit<
  React.ComponentProps<typeof DialogShortcutPrimitive>,
  "className"
> & {
  className?: string;
};

// The trigger's shortcut, like `⌘K` or `Ctrl+K`, shown inside it. Screen readers skip it and hear
// the trigger's `aria-keyshortcuts` instead.
function DialogShortcut({ className, ...props }: DialogShortcutProps) {
  return (
    <DialogShortcutPrimitive
      className={cn("ms-auto text-xs font-normal tracking-widest opacity-60", className)}
      {...props}
    />
  );
}

type DialogBackdropProps = Omit<
  React.ComponentProps<typeof DialogBackdropPrimitive>,
  "className"
> & {
  className?: string;
};

// Dims the page behind the dialog, the same as Drawer's: the foreground color, faint, in light mode,
// and the background color, dense, in dark mode, so the page recedes either way. DialogContent renders one for you; render it yourself only with
// `backdrop={false}` on the content. A nested dialog's backdrop stays clear, so layers don't stack.
function DialogBackdrop({ className, ...props }: DialogBackdropProps) {
  return (
    <DialogBackdropPrimitive
      className={cn(
        "fixed inset-0 z-50 bg-foreground/20 dark:bg-background/70",
        "transition duration-(--duration-normal) ease-out",
        "data-starting-style:opacity-0 data-ending-style:opacity-0",
        "data-nested:bg-transparent dark:data-nested:bg-transparent",
        className,
      )}
      {...props}
    />
  );
}

// Each width is the Tailwind max-width of the same name, so `md` is `max-w-md`, except `xl`, which
// takes `max-w-2xl` for a step big enough to tell apart: 384, 448, 512 and 672px. `lg` (512px) is
// the default, a form's width, and `md` (448px) matches Alert Dialog. `full` fills the screen but
// for a gutter. The content spans the
// screen less a gutter and is centered across it by auto margins once a width caps it.
// `dialog-position` (in styles.css) centers it in the visible part of the page, above an on-screen
// keyboard, and caps its height a gutter short of that, so a short dialog is as tall as its content
// and a long one stops at the gutter, with DialogBody scrolling. `full` asks for the whole height,
// which the same cap trims to the gutter.
const dialogContentVariants = cva(
  [
    "group/dialog dialog-position fixed inset-x-4 z-50 mx-auto flex flex-col gap-4 overflow-hidden",
    "rounded-xl border bg-popover py-6 text-popover-foreground shadow-edge-lg outline-none",
    "transition duration-(--duration-normal) ease-out",
    "data-starting-style:scale-95 data-starting-style:opacity-0",
    "data-ending-style:scale-95 data-ending-style:opacity-0",
    "data-nested-open:scale-95 data-nested-open:opacity-80",
  ],
  {
    variants: {
      size: {
        sm: "max-w-sm",
        md: "max-w-md",
        lg: "max-w-lg",
        xl: "max-w-2xl",
        full: "h-dvh",
      },
    },
    defaultVariants: {
      size: "lg",
    },
  },
);

type DialogContentProps<Payload = unknown> = Omit<
  React.ComponentProps<typeof DialogContentPrimitive<Payload>>,
  "className"
> &
  VariantProps<typeof dialogContentVariants> & {
    className?: string;
    /** Renders a DialogBackdrop behind the content. Turn it off for a non-modal dialog, or to render your own. */
    backdrop?: boolean;
    /** Renders an X button in the top corner that closes the dialog. Its name is "Close"; pass `closeLabel` in another language. */
    showCloseButton?: boolean;
    /** The X button's accessible name. */
    closeLabel?: string;
  };

// The dialog itself, drawn like a Popover and scaled in from the middle. It's named by its
// DialogTitle and described by its DialogDescription. Lay it out with DialogHeader, DialogBody and
// DialogFooter; each pads itself across, and the content pads above and below and spaces them, like
// a Card. Focus moves inside on open (`initialFocus` picks where) and back to the trigger on close
// (`finalFocus`). Children can be a function of the state, to read a trigger's `payload`.
function DialogContent<Payload = unknown>({
  className,
  size,
  backdrop = true,
  showCloseButton = true,
  closeLabel = "Close",
  children,
  ...props
}: DialogContentProps<Payload>) {
  return (
    <>
      {backdrop && <DialogBackdrop />}
      <DialogContentPrimitive<Payload>
        data-size={size ?? "lg"}
        data-closable={showCloseButton ? "" : undefined}
        className={cn(dialogContentVariants({ size }), className)}
        {...props}
      >
        {(state) => (
          <>
            {typeof children === "function" ? children(state) : children}
            {showCloseButton && (
              <DialogClose
                aria-label={closeLabel}
                variant="ghost"
                size="icon-sm"
                className="absolute end-3 top-3 rounded-md text-muted-foreground hover:text-foreground"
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
              </DialogClose>
            )}
          </>
        )}
      </DialogContentPrimitive>
    </>
  );
}

type DialogHeaderProps = React.ComponentProps<"div"> & {
  /** Draws a border below the header, separating it from a scrolling body. */
  bordered?: boolean;
};

// The title and description, stacked. It leaves room on the end side for the close button.
function DialogHeader({ className, bordered, ...props }: DialogHeaderProps) {
  return (
    <div
      data-slot="dialog-header"
      className={cn(
        bordered && "border-b pb-4",
        "flex shrink-0 flex-col gap-1.5 px-6 group-data-closable/dialog:pe-12",
        className,
      )}
      {...props}
    />
  );
}

type DialogTitleProps = Omit<React.ComponentProps<typeof DialogTitlePrimitive>, "className"> & {
  className?: string;
};

// Names the dialog. A level 2 heading; pass `render={<h3 />}` for another level.
function DialogTitle({ className, ...props }: DialogTitleProps) {
  return (
    <DialogTitlePrimitive
      className={cn("text-base leading-snug font-medium", className)}
      {...props}
    />
  );
}

type DialogDescriptionProps = Omit<
  React.ComponentProps<typeof DialogDescriptionPrimitive>,
  "className"
> & {
  className?: string;
};

// Describes the dialog. The content points `aria-describedby` at it only while it's rendered.
function DialogDescription({ className, ...props }: DialogDescriptionProps) {
  return (
    <DialogDescriptionPrimitive
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

type DialogBodyProps = React.ComponentProps<"div">;

// The dialog's main content. When the dialog reaches the screen's edge it scrolls on its own, so the
// header and footer stay put. Scrolling clips at its edges, so it reaches 4px past its content above
// and below, room for the focus ring of a field sitting there.
function DialogBody({ className, ...props }: DialogBodyProps) {
  return (
    <div
      data-slot="dialog-body"
      className={cn(
        "-my-1 min-h-0 flex-auto overflow-y-auto overscroll-contain px-6 py-1 text-sm",
        "group-data-closable/dialog:first:pe-12",
        className,
      )}
      {...props}
    />
  );
}

type DialogFooterProps = React.ComponentProps<"div"> & {
  /** Sets the footer apart from the body as a muted band with a border above it. */
  bordered?: boolean;
};

// The actions, at the end of the row; on narrow screens they stack with the first action at the
// bottom, so put the main action last. `bordered` fills it with
// a muted band down to the dialog's bottom edge.
function DialogFooter({ className, bordered, ...props }: DialogFooterProps) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn(
        bordered && "-mb-6 border-t bg-muted/50 py-4",
        "flex shrink-0 flex-col-reverse gap-2 px-6 sm:flex-row sm:justify-end",
        className,
      )}
      {...props}
    />
  );
}

type DialogCloseProps = Omit<React.ComponentProps<typeof DialogClosePrimitive>, "className"> &
  VariantProps<typeof buttonVariants> & {
    className?: string;
  };

// A Button that closes the dialog, outline by default; use as many as you like. Its `value` comes
// back as `returnValue` in `onOpenChange`. An `action` runs first: a Promise it returns keeps the
// dialog open and the button pending until it settles, and a rejection keeps it open.
function DialogClose({ className, variant = "outline", size, ...props }: DialogCloseProps) {
  return (
    <DialogClosePrimitive className={cn(buttonVariants({ variant, size }), className)} {...props} />
  );
}

export type {
  DialogBackdropState,
  DialogCloseState,
  DialogContentState,
  DialogController,
  DialogDismissAttemptDetails,
  DialogOpenChangeDetails,
  DialogOpenChangeReason,
  DialogTriggerState,
} from "@ui-sdk/react/dialog";
export { createDialogController } from "@ui-sdk/react/dialog";
export type {
  DialogBackdropProps,
  DialogBodyProps,
  DialogCloseProps,
  DialogContentProps,
  DialogDescriptionProps,
  DialogFooterProps,
  DialogHeaderProps,
  DialogProps,
  DialogShortcutProps,
  DialogTitleProps,
  DialogTriggerProps,
};
export {
  Dialog,
  DialogBackdrop,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogShortcut,
  DialogTitle,
  DialogTrigger,
  dialogContentVariants,
};
