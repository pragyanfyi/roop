import { type RenderProp, renderElement } from "@ui-sdk/react/primitive";
import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";
import { cn } from "#/lib/utils";

// Hover styles sit behind `[a,button]`, which matches only when the badge itself is a link or a
// button, so a badge that does nothing doesn't look like it can be pressed.
const badgeVariants = cva(
  [
    "inline-flex h-5 w-fit max-w-full shrink-0 items-center justify-center-safe gap-1 px-2",
    "overflow-hidden rounded-4xl border border-transparent text-xs font-medium whitespace-nowrap",
    "outline-none transition duration-(--duration-normal) ease-out",
    "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
    "has-data-[icon=inline-start]:ps-1.5 has-data-[icon=inline-end]:pe-1.5",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3",
  ],
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground [a,button]:hover:bg-primary/90",
        secondary: "bg-secondary text-secondary-foreground [a,button]:hover:bg-secondary/80",
        destructive:
          "bg-destructive text-destructive-foreground [a,button]:hover:bg-destructive/90",
        outline: "border-border text-foreground [a,button]:hover:bg-accent",
        ghost: "text-foreground [a,button]:hover:bg-accent",
        link: "text-foreground underline-offset-4 [a,button]:hover:underline",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

type BadgeProps = React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & {
    /** Renders your own element in place of the span, like a link: `render={<a href="/new" />}`. */
    render?: RenderProp;
  };

// A short label for a status, a category or a count. It's a plain span that only adds styling, so
// when a bare count isn't clear without seeing it, add visually hidden text, like "unread".
// `render` makes it a link or a button, which adds hover styles.
//
// Icons are sized to fit. Mark one with `data-icon="inline-start"` or `data-icon="inline-end"` to
// tighten the padding on its side. A badge never grows wider than its container; to end long text
// with an ellipsis, wrap it in `<span className="truncate">`.
function Badge({ className, variant, render, ...props }: BadgeProps) {
  const badgeProps = {
    "data-slot": "badge",
    "data-variant": variant ?? "default",
    className: cn(badgeVariants({ variant }), className),
    ...props,
  };
  return renderElement("span", badgeProps, render);
}

export type { BadgeProps };
export { Badge, badgeVariants };
