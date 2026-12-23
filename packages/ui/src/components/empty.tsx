import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";
import { cn } from "#/lib/utils";

type EmptyProps = React.ComponentProps<"div"> & {
  /** Draws a dashed outline around the empty state. */
  bordered?: boolean;
};

// What to show where there's nothing to show yet: an EmptyHeader with media, a title and a
// description, then an EmptyContent with what to do next. Everything is centered. It fills its
// container's width, and its height too when the container is a flex column. Pass `bordered` for a
// dashed outline; adding the `border` class yourself, shadcn-style, works the same way.
//
// Every part is a plain element that only adds styling, so an empty state has no role of its own
// and isn't announced when it appears. If it replaces content while someone is on the page, like
// search results, say so in a `role="status"` element that's already there.
function Empty({ className, bordered, ...props }: EmptyProps) {
  return (
    <div
      data-slot="empty"
      className={cn(
        bordered && "border",
        "flex w-full min-w-0 flex-1 flex-col items-center justify-center gap-6 p-6",
        "rounded-xl border-dashed text-center text-balance",
        className,
      )}
      {...props}
    />
  );
}

type EmptyHeaderProps = React.ComponentProps<"div">;

function EmptyHeader({ className, ...props }: EmptyHeaderProps) {
  return (
    <div
      data-slot="empty-header"
      className={cn("flex max-w-sm flex-col items-center gap-1.5", className)}
      {...props}
    />
  );
}

const emptyMediaVariants = cva(
  "mb-2.5 flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        icon: "size-10 rounded-lg bg-muted text-foreground [&_svg:not([class*='size-'])]:size-5",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

type EmptyMediaProps = React.ComponentProps<"div"> & VariantProps<typeof emptyMediaVariants>;

// The picture above the title. `variant="icon"` puts one icon on a muted tile; the default adds no
// look of its own, for an avatar, an avatar group or an illustration. The title already says what
// the picture means, so give a decorative icon `aria-hidden`.
function EmptyMedia({ className, variant, ...props }: EmptyMediaProps) {
  return (
    <div
      data-slot="empty-media"
      data-variant={variant ?? "default"}
      className={cn(emptyMediaVariants({ variant }), className)}
      {...props}
    />
  );
}

type EmptyTitleProps = React.ComponentProps<"div">;

// A div, so it doesn't pick a heading level for you. For a heading, put one inside:
// `<EmptyTitle><h2>No projects yet</h2></EmptyTitle>`. Tailwind's preflight leaves the heading
// unstyled, so it takes the title's look. A long word, like a search query, wraps.
function EmptyTitle({ className, ...props }: EmptyTitleProps) {
  return (
    <div
      data-slot="empty-title"
      className={cn("text-base leading-snug font-semibold wrap-anywhere", className)}
      {...props}
    />
  );
}

type EmptyDescriptionProps = React.ComponentProps<"div">;

// Links inside are underlined.
function EmptyDescription({ className, ...props }: EmptyDescriptionProps) {
  return (
    <div
      data-slot="empty-description"
      className={cn(
        "text-sm text-muted-foreground wrap-anywhere",
        "[&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-foreground",
        className,
      )}
      {...props}
    />
  );
}

type EmptyContentProps = React.ComponentProps<"div">;

// What to do next: a button, an input or a link, stacked. For buttons side by side, wrap them in a
// row, or add `flex-row justify-center`.
function EmptyContent({ className, ...props }: EmptyContentProps) {
  return (
    <div
      data-slot="empty-content"
      className={cn("flex w-full max-w-sm min-w-0 flex-col items-center gap-2 text-sm", className)}
      {...props}
    />
  );
}

export type {
  EmptyContentProps,
  EmptyDescriptionProps,
  EmptyHeaderProps,
  EmptyMediaProps,
  EmptyProps,
  EmptyTitleProps,
};
export {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  emptyMediaVariants,
};
