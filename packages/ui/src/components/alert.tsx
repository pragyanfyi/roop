import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";
import { cn } from "#/lib/utils";

// A message set into the page: an optional icon, a title, a description and an optional action.
// For a question that interrupts and waits for an answer, use AlertDialog instead.
//
// It has `role="alert"`, so a screen reader interrupts to read it when it appears. That suits an
// error or a warning that shows up while someone is working, like a failed payment. Change the role
// for anything else:
// - `role="status"` for news that can wait its turn, like "Changes saved". It's read politely, and
//   most reliably when the element is already on the page and only its content changes.
// - `role={undefined}` for a message that's part of the page from the start, like a tip or a notice
//   above a form. Nothing changed, so there's nothing to announce.
//
// The icon is an svg directly inside the Alert. The columns live in the `alert-layout` utility in
// styles.css: icon, text and action, where a missing icon or action takes no room.
const alertVariants = cva(
  [
    "group/alert alert-layout w-full rounded-lg border px-4 py-3 text-start text-sm wrap-break-word",
    "*:[svg]:col-start-1 *:[svg]:row-span-2 *:[svg]:row-start-1 *:[svg]:me-2 *:[svg]:mt-0.5",
    "*:[svg]:pointer-events-none *:[svg:not([class*='size-'])]:size-4",
  ],
  {
    variants: {
      variant: {
        default: "bg-card text-card-foreground",
        destructive:
          "border-destructive/30 bg-destructive/5 text-foreground *:[svg]:text-destructive",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

type AlertProps = React.ComponentProps<"div"> & VariantProps<typeof alertVariants>;

function Alert({ className, variant, ...props }: AlertProps) {
  return (
    <div
      data-slot="alert"
      data-variant={variant ?? "default"}
      role="alert"
      className={cn(alertVariants({ variant }), className)}
      {...props}
    />
  );
}

type AlertTitleProps = React.ComponentProps<"div">;

// A div, so it doesn't pick a heading level for you. For a heading, put one inside:
// `<AlertTitle><h2>Payment failed</h2></AlertTitle>`.
function AlertTitle({ className, ...props }: AlertTitleProps) {
  return (
    <div
      data-slot="alert-title"
      className={cn(
        "col-start-2 font-medium",
        "[&_a]:underline [&_a]:underline-offset-4",
        className,
      )}
      {...props}
    />
  );
}

type AlertDescriptionProps = React.ComponentProps<"div">;

// Holds text, paragraphs, a list or links. The gap above it is its own, so a title without a
// description leaves no space behind.
function AlertDescription({ className, ...props }: AlertDescriptionProps) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        "col-start-2 text-pretty text-muted-foreground",
        "[[data-slot=alert-title]~&]:mt-0.5",
        "[&_a]:underline [&_a]:underline-offset-4 [&_a]:hover:text-foreground",
        "[&_p:not(:last-child)]:mb-4",
        className,
      )}
      {...props}
    />
  );
}

type AlertActionProps = React.ComponentProps<"div">;

// The end slot, for a small button or two. It has a column of its own, so it never covers the text,
// and several buttons wrap when they'd take more room than the text can spare. Its negative margin
// lets a small button line up with the first line without making the alert taller.
function AlertAction({ className, ...props }: AlertActionProps) {
  return (
    <div
      data-slot="alert-action"
      className={cn(
        "col-start-3 row-span-2 row-start-1 ms-4 -my-1.5 min-h-8 self-start",
        "flex flex-wrap items-center justify-end gap-2",
        className,
      )}
      {...props}
    />
  );
}

export type { AlertActionProps, AlertDescriptionProps, AlertProps, AlertTitleProps };
export { Alert, AlertAction, AlertDescription, AlertTitle, alertVariants };
