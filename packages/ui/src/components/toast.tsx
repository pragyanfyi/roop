"use client";

import {
  createToaster,
  ToastAction as ToastActionPrimitive,
  ToastClose as ToastClosePrimitive,
  type ToastData,
  ToastDescription as ToastDescriptionPrimitive,
  Toast as ToastPrimitive,
  ToastRegion as ToastRegionPrimitive,
  ToastTitle as ToastTitlePrimitive,
  type ToastType,
  toast,
} from "@ui-sdk/react/toast";
import * as React from "react";
import { buttonVariants } from "#/components/button";
import { cn } from "#/lib/utils";

type ToastRegionProps = Omit<
  React.ComponentProps<typeof ToastRegionPrimitive>,
  "className" | "children"
> & {
  className?: string;
  children?: React.ComponentProps<typeof ToastRegionPrimitive>["children"];
  /** Gives each default toast a close button at its end, as well as swiping and Escape. */
  closeButton?: boolean;
};

// Where toasts show. Place it once, near the app's root, and call `toast()` from anywhere. It sits
// on the viewport's `side` and `align` edge as a stack of up to `maxVisible` toasts: collapsed, the
// newest in front and two peeking behind it, smaller; expanded, while the pointer or focus is in it
// or with `expanded`, one above the other. It's a landmark named "Notifications" while it has toasts,
// and F6 (the `shortcut`) moves focus to the newest toast and back. Without children each toast
// renders its icon, title, description, cancel and action buttons; pass a function of the toast to
// render your own with the parts below.
function ToastRegion({ className, children, closeButton = false, ...props }: ToastRegionProps) {
  return (
    <ToastRegionPrimitive className={cn("toast-stack w-sm p-4", className)} {...props}>
      {(data, item) =>
        children ? children(data, item) : <DefaultToast toast={data} closeButton={closeButton} />
      }
    </ToastRegionPrimitive>
  );
}

function DefaultToast({
  toast: data,
  closeButton,
}: {
  toast: ToastData<React.ReactNode>;
  closeButton: boolean;
}) {
  return (
    <Toast>
      <ToastIcon />
      <ToastContent>
        <ToastTitle />
        <ToastDescription />
      </ToastContent>
      {(data.cancel || data.action) && (
        <div data-slot="toast-actions" className="flex shrink-0 items-center gap-2">
          {data.cancel && (
            <ToastClose action={data.cancel.onCancel}>{data.cancel.label}</ToastClose>
          )}
          <ToastAction />
        </div>
      )}
      {closeButton && data.dismissible !== false && <ToastClose />}
    </Toast>
  );
}

const ToastTypeContext = React.createContext<ToastType>("default");

type ToastProps = Omit<React.ComponentProps<typeof ToastPrimitive>, "className" | "children"> & {
  className?: string;
  children?: React.ReactNode;
};

// One toast, drawn like a Popover: a bordered card with a shadow. It slides in from the region's
// side and out the way it's swiped. Swipe it toward the side, or toward the aligned edge, to dismiss
// it, or focus it and press Escape. Its timer pauses while the pointer or focus is in the region.
function Toast({ className, children, ...props }: ToastProps) {
  return (
    <ToastPrimitive
      className={cn(
        "flex w-full items-center gap-3 rounded-xl border bg-popover p-4 text-popover-foreground shadow-lg",
        "outline-none select-none focus-visible:ring-3 focus-visible:ring-ring",
        className,
      )}
      {...props}
    >
      {(state) => <ToastTypeContext value={state.type}>{children}</ToastTypeContext>}
    </ToastPrimitive>
  );
}

type ToastIconProps = Omit<React.ComponentProps<"span">, "children"> & {
  /** The type whose icon it shows. Defaults to the toast's. */
  type?: ToastType;
  /** Your own icon, in place of the type's. */
  children?: React.ReactNode;
};

// The icon for the toast's type: a check for success, a circled i for info, a triangle for a
// warning, a circled cross in the destructive color for an error, and a spinner while loading. A
// default toast has none, unless you pass your own. Hidden from screen readers.
function ToastIcon({ type, className, children, ...props }: ToastIconProps) {
  const contextType = React.useContext(ToastTypeContext);
  const shown = type ?? contextType;
  const icon = children ?? icons[shown];
  if (!icon) return null;
  return (
    <span
      data-slot="toast-icon"
      data-type={shown}
      aria-hidden="true"
      className={cn(
        "flex size-5 shrink-0 items-center justify-center self-start",
        shown === "error" ? "text-destructive" : "text-foreground",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
        className,
      )}
      {...props}
    >
      {icon}
    </span>
  );
}

function Icon({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {children}
    </svg>
  );
}

const icons: Record<ToastType, React.ReactNode> = {
  default: null,
  success: (
    <Icon>
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </Icon>
  ),
  info: (
    <Icon>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4" />
      <path d="M12 8h.01" />
    </Icon>
  ),
  warning: (
    <Icon>
      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
      <path d="M12 9v4" />
      <path d="M12 17h.01" />
    </Icon>
  ),
  error: (
    <Icon>
      <circle cx="12" cy="12" r="10" />
      <path d="m15 9-6 6" />
      <path d="m9 9 6 6" />
    </Icon>
  ),
  loading: (
    <Icon className="animate-spin">
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    </Icon>
  ),
};

type ToastContentProps = React.ComponentProps<"div">;

// Stacks the title over the description and takes the room the icon and buttons leave.
function ToastContent({ className, ...props }: ToastContentProps) {
  return (
    <div
      data-slot="toast-content"
      className={cn("flex min-w-0 flex-1 flex-col gap-0.5", className)}
      {...props}
    />
  );
}

type ToastTitleProps = Omit<React.ComponentProps<typeof ToastTitlePrimitive>, "className"> & {
  className?: string;
};

// The main message, which names the toast. Without children it shows the toast's `title`, and it
// renders nothing when there's neither.
function ToastTitle({ className, ...props }: ToastTitleProps) {
  return (
    <ToastTitlePrimitive
      className={cn("text-sm font-medium text-popover-foreground", className)}
      {...props}
    />
  );
}

type ToastDescriptionProps = Omit<
  React.ComponentProps<typeof ToastDescriptionPrimitive>,
  "className"
> & {
  className?: string;
};

// More detail under the title, muted, which describes the toast. Without children it shows the
// toast's `description`, and it renders nothing when there's neither.
function ToastDescription({ className, ...props }: ToastDescriptionProps) {
  return (
    <ToastDescriptionPrimitive
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

type ToastActionProps = Omit<React.ComponentProps<typeof ToastActionPrimitive>, "className"> & {
  className?: string;
};

// The toast's action, like Undo, as a small primary button, or a link when the action has an
// `href`. Without children it shows the action's `label`, and it renders nothing for a toast with
// no action and no `onAction`. A Promise from the handler marks it pending and keeps the toast
// open until it settles.
function ToastAction({ className, ...props }: ToastActionProps) {
  return (
    <ToastActionPrimitive
      className={cn(
        buttonVariants({ size: "sm" }),
        "h-7 rounded-md px-2.5 text-xs data-pending:opacity-70",
        className,
      )}
      {...props}
    />
  );
}

type ToastCloseProps = Omit<React.ComponentProps<typeof ToastClosePrimitive>, "className"> & {
  className?: string;
};

// Dismisses the toast. With children it's a small outline button, like Cancel; without, an icon
// button named "Close". `action` runs first, and a returned Promise keeps the toast open, with the
// button pending, until it settles. Disabled on a toast that isn't `dismissible`.
function ToastClose({ className, children, ...props }: ToastCloseProps) {
  if (children == null) {
    return (
      <ToastClosePrimitive
        aria-label="Close"
        className={cn(
          buttonVariants({ variant: "ghost", size: "icon" }),
          "size-6 self-start rounded-md text-muted-foreground hover:text-foreground",
          "aria-disabled:pointer-events-none aria-disabled:opacity-50",
          className,
        )}
        {...props}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        </svg>
      </ToastClosePrimitive>
    );
  }
  return (
    <ToastClosePrimitive
      className={cn(
        buttonVariants({ variant: "outline", size: "sm" }),
        "h-7 rounded-md px-2.5 text-xs data-pending:opacity-70",
        className,
      )}
      {...props}
    >
      {children}
    </ToastClosePrimitive>
  );
}

export type {
  ToastAction as ToastActionData,
  ToastActionDetails,
  ToastCancel,
  ToastData,
  ToastDismissDetails,
  ToastDismissReason,
  Toaster,
  ToastOptions,
  ToastType,
} from "@ui-sdk/react/toast";
export type {
  ToastActionProps,
  ToastCloseProps,
  ToastContentProps,
  ToastDescriptionProps,
  ToastIconProps,
  ToastProps,
  ToastRegionProps,
  ToastTitleProps,
};
export {
  createToaster,
  Toast,
  ToastAction,
  ToastClose,
  ToastContent,
  ToastDescription,
  ToastIcon,
  ToastRegion,
  ToastTitle,
  toast,
};
