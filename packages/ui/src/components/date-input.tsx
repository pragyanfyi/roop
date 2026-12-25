"use client";

import {
  DateInput as DateInputPrimitive,
  DateInputSegment as DateInputSegmentPrimitive,
} from "@ui-sdk/react/date-input";
import type * as React from "react";
import { cn } from "#/lib/utils";

type DateInputProps = Omit<React.ComponentProps<typeof DateInputPrimitive>, "className"> & {
  className?: string;
};

// The bordered box, sized like an Input, holding a segment for each part of the date in the
// locale's order (month, day and year in `en-US`) and the text between them. The value is an ISO
// date (`"2026-11-02"`, or `"2026-11-02T14:30"` with a time `granularity`), and it submits that way
// through a hidden input. Without children it renders every segment; pass a function of its state
// to render `state.segments` yourself. Clicking the box focuses the nearest segment. Inside a Field
// it takes the field's label, description, name and disabled state. It turns invalid, like a
// Field, when the value falls outside `min` and `max` or on an `unavailable` date.
function DateInput({ className, children, ...props }: DateInputProps) {
  return (
    <DateInputPrimitive
      className={cn(
        "flex h-9 w-full min-w-0 cursor-text items-center rounded-lg border border-input bg-clip-padding px-3 text-foreground",
        "text-base shadow-xs md:text-sm dark:bg-input/30",
        "transition duration-(--duration-normal) ease-out",
        "has-[input:focus-visible]:border-ring has-[input:focus-visible]:ring-3 has-[input:focus-visible]:ring-ring/50",
        "aria-invalid:border-destructive data-invalid:border-destructive",
        "aria-invalid:has-[input:focus-visible]:border-destructive",
        "data-invalid:has-[input:focus-visible]:border-destructive",
        "aria-invalid:has-[input:focus-visible]:ring-destructive/30",
        "data-invalid:has-[input:focus-visible]:ring-destructive/30",
        "data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      {children ??
        ((state) =>
          state.segments.map((segment) => (
            <DateInputSegment key={segment.key} segment={segment} />
          )))}
    </DateInputPrimitive>
  );
}

type DateInputSegmentProps = Omit<
  React.ComponentProps<typeof DateInputSegmentPrimitive>,
  "className"
> & {
  className?: string;
};

// One part of the date, like the month: a real input that digits fill and the arrow keys step,
// named by its unit. It's as wide as what it shows, a dash per digit while empty, and highlights
// while focused. The text between segments renders as a muted span hidden from screen readers.
function DateInputSegment({ className, ...props }: DateInputSegmentProps) {
  return (
    <DateInputSegmentPrimitive
      className={cn(
        "rounded-xs bg-transparent px-0.5 text-center tabular-nums field-sizing-content",
        "caret-transparent outline-none",
        "data-[type=literal]:text-muted-foreground placeholder:text-muted-foreground",
        "focus:bg-accent focus:text-accent-foreground focus:placeholder:text-accent-foreground",
        "selection:bg-transparent",
        "disabled:cursor-not-allowed",
        className,
      )}
      {...props}
    />
  );
}

export type { DateInputProps, DateInputSegmentProps };
export { DateInput, DateInputSegment };
