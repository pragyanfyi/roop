import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";
import { cn } from "#/lib/utils";

// A container for one subject: a header with a title, description and optional action, then
// content and a footer. Every part is a plain element that only adds styling, so a card has no
// role of its own. To make it a landmark, give it `role="region"` and point `aria-labelledby` at
// the CardTitle's id (and `aria-describedby` at the CardDescription's).
//
// Spacing comes from the card: it sets the vertical padding and the gap between parts, and each
// part pads itself horizontally. `size="sm"` tightens both, read by the parts through
// `group/card`. Pass `bordered` to a CardHeader or CardFooter to rule it off from the content; it
// adds `border-b` or `border-t`. A bordered header pads that side so the border sits midway between
// it and the content; a bordered footer fills with a muted band down to the card's bottom edge.
// Adding the border class yourself, shadcn-style, works the same way.
const cardVariants = cva(
  "group/card flex flex-col rounded-xl border bg-card text-card-foreground shadow-edge",
  {
    variants: {
      size: {
        md: "gap-6 py-6",
        sm: "gap-4 py-4",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

type CardProps = React.ComponentProps<"div"> & VariantProps<typeof cardVariants>;

function Card({ className, size, ...props }: CardProps) {
  return (
    <div
      data-slot="card"
      data-size={size ?? "md"}
      className={cn(cardVariants({ size }), className)}
      {...props}
    />
  );
}

type CardFrameProps = React.ComponentProps<"div">;

// An optional muted tray around a Card, or a few stacked ones. A CardHeader or CardFooter placed
// straight inside it sits on the tray, outside the card. Its corners are the card's plus the
// tray's padding, so the two curves run parallel.
function CardFrame({ className, ...props }: CardFrameProps) {
  return (
    <div
      data-slot="card-frame"
      className={cn(
        "flex flex-col gap-1 rounded-2xl border bg-muted/50 p-1 text-card-foreground",
        "*:data-[slot=card-footer]:py-3 *:data-[slot=card-header]:py-4",
        className,
      )}
      {...props}
    />
  );
}

type CardHeaderProps = React.ComponentProps<"div"> & {
  /** Draws a border below the header, separating it from the content. */
  bordered?: boolean;
};

// A one-column grid: the title and description stack in it. A CardAction places itself in a
// second, content-sized column spanning both rows, so it sits at the top right.
function CardHeader({ className, bordered, ...props }: CardHeaderProps) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        bordered && "border-b",
        "grid auto-rows-min grid-cols-1 items-start gap-x-4 gap-y-1.5 px-6",
        "group-data-[size=sm]/card:px-4",
        "[.border-b]:pb-6 group-data-[size=sm]/card:[.border-b]:pb-4",
        className,
      )}
      {...props}
    />
  );
}

type CardTitleProps = React.ComponentProps<"div">;

// A div, so it doesn't pick a heading level for you. For a heading, put one inside:
// `<CardTitle><h2>Account</h2></CardTitle>`. Tailwind's preflight leaves the heading unstyled, so
// it takes the title's look.
function CardTitle({ className, ...props }: CardTitleProps) {
  return (
    <div
      data-slot="card-title"
      className={cn(
        "text-base leading-snug font-medium",
        "group-data-[size=sm]/card:text-sm",
        className,
      )}
      {...props}
    />
  );
}

type CardDescriptionProps = React.ComponentProps<"div">;

function CardDescription({ className, ...props }: CardDescriptionProps) {
  return (
    <div
      data-slot="card-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

type CardActionProps = React.ComponentProps<"div">;

// The header's top-right slot, for a button, menu or badge.
function CardAction({ className, ...props }: CardActionProps) {
  return (
    <div
      data-slot="card-action"
      className={cn("col-start-2 row-span-2 row-start-1 self-start justify-self-end", className)}
      {...props}
    />
  );
}

type CardContentProps = React.ComponentProps<"div">;

function CardContent({ className, ...props }: CardContentProps) {
  return (
    <div
      data-slot="card-content"
      className={cn("px-6 group-data-[size=sm]/card:px-4", className)}
      {...props}
    />
  );
}

type CardFooterProps = React.ComponentProps<"div"> & {
  /** Sets the footer apart from the content as a muted band with a border above it. */
  bordered?: boolean;
};

// A row of actions with a small gap between them. Add `flex-col` to stack them, or `justify-end`
// to push them to the end.
function CardFooter({ className, bordered, ...props }: CardFooterProps) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        bordered && "border-t",
        "flex items-center gap-2 px-6",
        "group-data-[size=sm]/card:px-4",
        "[.border-t]:-mb-6 [.border-t]:rounded-b-xl [.border-t]:bg-muted/50 [.border-t]:py-4",
        "group-data-[size=sm]/card:[.border-t]:-mb-4 group-data-[size=sm]/card:[.border-t]:py-3",
        className,
      )}
      {...props}
    />
  );
}

export type {
  CardActionProps,
  CardContentProps,
  CardDescriptionProps,
  CardFooterProps,
  CardFrameProps,
  CardHeaderProps,
  CardProps,
  CardTitleProps,
};
export {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardFrame,
  CardHeader,
  CardTitle,
  cardVariants,
};
