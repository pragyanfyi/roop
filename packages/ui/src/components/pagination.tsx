"use client";

import {
  PaginationEllipsis as PaginationEllipsisPrimitive,
  PaginationFirst as PaginationFirstPrimitive,
  PaginationItem as PaginationItemPrimitive,
  PaginationLast as PaginationLastPrimitive,
  PaginationLink as PaginationLinkPrimitive,
  PaginationList as PaginationListPrimitive,
  PaginationNext as PaginationNextPrimitive,
  PaginationPrevious as PaginationPreviousPrimitive,
  Pagination as PaginationPrimitive,
} from "@ui-sdk/react/pagination";
import type { VariantProps } from "class-variance-authority";
import type * as React from "react";
import { buttonVariants } from "#/components/button";
import { cn } from "#/lib/utils";

type ButtonSize = VariantProps<typeof buttonVariants>["size"];

type PaginationProps = Omit<React.ComponentProps<typeof PaginationPrimitive>, "className"> & {
  className?: string;
};

// A navigation landmark around the page links, centered in its row. Name it with `aria-label`,
// like "Pagination". Pass `pageCount`, or `total` and `pageSize` to work it out. It's uncontrolled
// with `defaultPage` (1 by default), or controlled with `page` and `onPageChange`, whose details
// carry the reason and can `cancel()` the change. `siblings` is how many pages show beside the
// current one and `boundaries` how many always show at each end, both 1 by default. With
// `getHref`, pages and steps render as links to their URLs; without it, they're buttons.
// `disabled` stops every page and step, like while results load. A `controller`, from
// `createPaginationController()`, pages it from anywhere.
function Pagination({ className, ...props }: PaginationProps) {
  return (
    <PaginationPrimitive
      className={cn("mx-auto flex w-full justify-center", className)}
      {...props}
    />
  );
}

type PaginationListProps = Omit<
  React.ComponentProps<typeof PaginationListPrimitive>,
  "className"
> & {
  className?: string;
};

// The row of pages and steps. Its children can be a function of the state, whose `items` are the
// page numbers to show and "ellipsis-start" or "ellipsis-end" for each gap; key each entry by the
// item. Without children it renders Previous, the pages with their ellipses, and Next.
function PaginationList({ className, children, ...props }: PaginationListProps) {
  return (
    <PaginationListPrimitive
      className={cn("flex flex-row items-center gap-1", className)}
      {...props}
    >
      {children ??
        (({ items }) => (
          <>
            <PaginationItem>
              <PaginationPrevious />
            </PaginationItem>
            {items.map((item) => (
              <PaginationItem key={item}>
                {typeof item === "number" ? <PaginationLink page={item} /> : <PaginationEllipsis />}
              </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationNext />
            </PaginationItem>
          </>
        ))}
    </PaginationListPrimitive>
  );
}

type PaginationItemProps = Omit<
  React.ComponentProps<typeof PaginationItemPrimitive>,
  "className"
> & {
  className?: string;
};

// One entry in the row, around a link, a step or an ellipsis.
function PaginationItem({ className, ...props }: PaginationItemProps) {
  return <PaginationItemPrimitive className={className} {...props} />;
}

type PaginationLinkProps = Omit<
  React.ComponentProps<typeof PaginationLinkPrimitive>,
  "className"
> & {
  className?: string;
  size?: ButtonSize;
};

// A page, drawn as a ghost Button, and the current one as an outline Button with
// `aria-current="page"`. It shows its page number unless it has children. `size` takes Button's,
// `icon` by default so each page is square.
function PaginationLink({ className, size = "icon", ...props }: PaginationLinkProps) {
  return (
    <PaginationLinkPrimitive
      className={(state) =>
        cn(buttonVariants({ variant: state.current ? "outline" : "ghost", size }), className)
      }
      {...props}
    />
  );
}

type PaginationStepProps = Omit<
  React.ComponentProps<typeof PaginationPreviousPrimitive>,
  "className"
> & {
  className?: string;
  size?: ButtonSize;
};

// Goes to the previous page, drawn as a ghost Button with a chevron and "Previous". Pass children
// to change what it shows; give an icon on its own an `aria-label`. At the first page it dims and
// says it's disabled, and stays focusable as a button.
function PaginationPrevious({ className, size = "md", children, ...props }: PaginationStepProps) {
  return (
    <PaginationPreviousPrimitive
      className={cn(
        buttonVariants({ variant: "ghost", size }),
        size !== "icon" && "ps-2.5",
        className,
      )}
      {...props}
    >
      {children ?? (
        <>
          <ChevronIcon direction="start" />
          <span>Previous</span>
        </>
      )}
    </PaginationPreviousPrimitive>
  );
}

// Goes to the next page, drawn as a ghost Button with "Next" and a chevron. Pass children to change
// what it shows; give an icon on its own an `aria-label`. At the last page it dims and says it's
// disabled, and stays focusable as a button.
function PaginationNext({ className, size = "md", children, ...props }: PaginationStepProps) {
  return (
    <PaginationNextPrimitive
      className={cn(
        buttonVariants({ variant: "ghost", size }),
        size !== "icon" && "pe-2.5",
        className,
      )}
      {...props}
    >
      {children ?? (
        <>
          <span>Next</span>
          <ChevronIcon direction="end" />
        </>
      )}
    </PaginationNextPrimitive>
  );
}

// Goes to the first page, drawn as a square ghost Button with a double chevron, named "First
// page". It says it's disabled on the first page.
function PaginationFirst({ className, size = "icon", children, ...props }: PaginationStepProps) {
  return (
    <PaginationFirstPrimitive
      aria-label="First page"
      className={cn(buttonVariants({ variant: "ghost", size }), className)}
      {...props}
    >
      {children ?? <ChevronIcon direction="start" double />}
    </PaginationFirstPrimitive>
  );
}

// Goes to the last page, drawn as a square ghost Button with a double chevron, named "Last page".
// It says it's disabled on the last page.
function PaginationLast({ className, size = "icon", children, ...props }: PaginationStepProps) {
  return (
    <PaginationLastPrimitive
      aria-label="Last page"
      className={cn(buttonVariants({ variant: "ghost", size }), className)}
      {...props}
    >
      {children ?? <ChevronIcon direction="end" double />}
    </PaginationLastPrimitive>
  );
}

type PaginationEllipsisProps = Omit<
  React.ComponentProps<typeof PaginationEllipsisPrimitive>,
  "className"
> & {
  className?: string;
};

// A gap in the range, a page-sized box with three dots. It's hidden from screen readers, since the
// pages around it say which ones there are.
function PaginationEllipsis({ className, children, ...props }: PaginationEllipsisProps) {
  return (
    <PaginationEllipsisPrimitive
      className={cn(
        "flex size-10 items-center justify-center text-muted-foreground [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      {children ?? <EllipsisIcon />}
    </PaginationEllipsisPrimitive>
  );
}

// A chevron toward the start or the end of the row, flipped in right-to-left text.
function ChevronIcon({ direction, double }: { direction: "start" | "end"; double?: boolean }) {
  const start = direction === "start";
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="rtl:-scale-x-100"
    >
      {double ? (
        <>
          <path d={start ? "m11 17-5-5 5-5" : "m6 17 5-5-5-5"} />
          <path d={start ? "m18 17-5-5 5-5" : "m13 17 5-5-5-5"} />
        </>
      ) : (
        <path d={start ? "m15 18-6-6 6-6" : "m9 18 6-6-6-6"} />
      )}
    </svg>
  );
}

function EllipsisIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="1" />
      <circle cx="19" cy="12" r="1" />
      <circle cx="5" cy="12" r="1" />
    </svg>
  );
}

export {
  createPaginationController,
  type PaginationChangeOptions,
  type PaginationController,
  type PaginationPageChangeReason,
  type PaginationRangeItem,
  type PaginationRangeOptions,
  type PaginationState,
  type PaginationStepState,
  paginationRange,
} from "@ui-sdk/react/pagination";
export type {
  PaginationEllipsisProps,
  PaginationItemProps,
  PaginationLinkProps,
  PaginationListProps,
  PaginationProps,
  PaginationStepProps,
};
export {
  Pagination,
  PaginationEllipsis,
  PaginationFirst,
  PaginationItem,
  PaginationLast,
  PaginationLink,
  PaginationList,
  PaginationNext,
  PaginationPrevious,
};
