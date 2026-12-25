"use client";

import {
  TimeInput as TimeInputPrimitive,
  TimeInputSegment as TimeInputSegmentPrimitive,
} from "@ui-sdk/react/time-input";
import type * as React from "react";
import { cn } from "#/lib/utils";

type TimeInputProps = Omit<React.ComponentProps<typeof TimeInputPrimitive>, "className"> & {
  className?: string;
};

// The bordered box, sized like an Input, holding one small input per unit (hour, minute, and
// second and AM/PM when shown) with the locale's separators between them. It submits the time as
// `"14:30"` (or `"14:30:15"`) through a hidden input, whatever the clock it shows. Without
// children it renders every segment styled; pass a function of its state to lay them out
// yourself. Inside a Field it takes the field's name, label, description, invalid and disabled
// state.
function TimeInput({ className, children, ...props }: TimeInputProps) {
  return (
    <TimeInputPrimitive
      className={cn(
        "flex h-9 w-fit min-w-0 items-center rounded-lg border border-input bg-transparent bg-clip-padding px-3",
        "text-foreground tabular-nums",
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
            <TimeInputSegment key={segment.key} segment={segment} />
          )))}
    </TimeInputPrimitive>
  );
}

type TimeInputSegmentProps = Omit<
  React.ComponentProps<typeof TimeInputSegmentPrimitive>,
  "className"
> & {
  className?: string;
};

// One unit, as an input as wide as its text: arrow keys step it, digits fill it and move on, and
// focus fills it with the accent. The text between units renders as a muted span, hidden from
// screen readers, which hear each segment's name instead.
function TimeInputSegment({ className, ...props }: TimeInputSegmentProps) {
  return (
    <TimeInputSegmentPrimitive
      className={cn(
        "data-[type=literal]:px-px data-[type=literal]:text-muted-foreground",
        "data-[type=literal]:pointer-events-none",
        "field-sizing-content min-w-0 rounded-sm bg-transparent px-0.5 text-center caret-transparent",
        "outline-none transition duration-(--duration-fast) ease-out",
        "placeholder:text-muted-foreground",
        "focus:bg-accent focus:text-accent-foreground focus:placeholder:text-accent-foreground",
        "disabled:cursor-not-allowed",
        className,
      )}
      {...props}
    />
  );
}

export type { TimeInputProps, TimeInputSegmentProps };
export { TimeInput, TimeInputSegment };
