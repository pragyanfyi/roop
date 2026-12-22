"use client";

import {
  MeterIndicator as MeterIndicatorPrimitive,
  MeterLabel as MeterLabelPrimitive,
  Meter as MeterPrimitive,
  MeterTrack as MeterTrackPrimitive,
  MeterValue as MeterValuePrimitive,
} from "@ui-sdk/react/meter";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "#/lib/utils";

const meterTrackVariants = cva("relative w-full basis-full overflow-hidden rounded-full bg-input", {
  variants: {
    size: {
      sm: "h-1",
      md: "h-1.5",
      lg: "h-2.5",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

type MeterSize = NonNullable<VariantProps<typeof meterTrackVariants>["size"]>;

/**
 * How good the reading is, from where it sits against `low`, `high` and `optimum`, the way a native
 * `<meter>` works it out: in the optimum's region it's `optimum`, one region away `suboptimum`, and
 * at the far end `critical`.
 */
type MeterStatus = "optimum" | "suboptimum" | "critical";

const MeterSizeContext = React.createContext<MeterSize>("md");

type MeterProps = Omit<React.ComponentProps<typeof MeterPrimitive>, "className"> & {
  className?: string;
  /** How thick the track is. */
  size?: MeterSize;
  /** Where the low region ends: a value below it is low. Defaults to `min`. */
  low?: number;
  /** Where the high region starts: a value above it is high. Defaults to `max`. */
  high?: number;
  /**
   * The best value. The region it's in (below `low`, between `low` and `high`, or above `high`)
   * is the good one. Defaults to the middle of the range.
   */
  optimum?: number;
};

type Region = 0 | 1 | 2;

function regionOf(value: number, low: number, high: number): Region {
  if (value < low) {
    return 0;
  }
  return value > high ? 2 : 1;
}

/** Works out a Meter's status as a native `<meter>` does, clamping `low` and `high` to the range. */
function getMeterStatus({
  value,
  min = 0,
  max = 100,
  low,
  high,
  optimum,
}: {
  value: number;
  min?: number;
  max?: number;
  low?: number;
  high?: number;
  optimum?: number;
}): MeterStatus {
  const top = Math.max(min, max);
  const lowBound = Math.min(Math.max(low ?? min, min), top);
  const highBound = Math.min(Math.max(high ?? top, lowBound), top);
  const best = optimum ?? (min + top) / 2;
  const distance = Math.abs(
    regionOf(value, lowBound, highBound) - regionOf(best, lowBound, highBound),
  );
  return distance === 0 ? "optimum" : distance === 1 ? "suboptimum" : "critical";
}

// A reading within a known range, like storage used or a quota, as a `meter`. Pass the `value`
// between `min` and `max` (0 and 100 by default). Set `low`, `high` and `optimum` to say which
// readings are good: the fill stays primary in the optimum's region, turns a soft destructive one
// region away and destructive at the far end, and the root carries the result as `data-status`.
// Name it with a MeterLabel or `aria-label`. `format` sets how the value reads, and
// `getValueLabel` what screen readers announce when the number alone says too little.
//
// Without children it draws the track and indicator; compose the parts yourself to add a
// MeterLabel and MeterValue, which sit on one row above the track. It shares Progress's look: use
// Progress for a task that will finish, like an upload.
function Meter({ className, size = "md", low, high, optimum, children, ...props }: MeterProps) {
  const status = getMeterStatus({
    value: props.value,
    min: props.min,
    max: props.max,
    low,
    high,
    optimum,
  });
  return (
    <MeterSizeContext.Provider value={size}>
      <MeterPrimitive
        data-status={status}
        className={cn("group/meter flex w-full flex-wrap items-center gap-2", className)}
        {...props}
      >
        {children ?? (
          <MeterTrack>
            <MeterIndicator />
          </MeterTrack>
        )}
      </MeterPrimitive>
    </MeterSizeContext.Provider>
  );
}

type MeterLabelProps = Omit<React.ComponentProps<typeof MeterLabelPrimitive>, "className"> & {
  className?: string;
};

// The meter's visible name, like "Storage used". It names the meter for screen readers too.
function MeterLabel({ className, ...props }: MeterLabelProps) {
  return (
    <MeterLabelPrimitive
      className={cn("text-sm leading-none font-medium text-foreground", className)}
      {...props}
    />
  );
}

type MeterValueProps = Omit<React.ComponentProps<typeof MeterValuePrimitive>, "className"> & {
  className?: string;
};

// The formatted value, like "68%", at the end of the label's row. Screen readers skip it, since the
// meter already announces its value. Children, or a function of the state, replace the text.
function MeterValue({ className, ...props }: MeterValueProps) {
  return (
    <MeterValuePrimitive
      className={cn("ms-auto text-sm leading-none text-muted-foreground tabular-nums", className)}
      {...props}
    />
  );
}

type MeterTrackProps = Omit<React.ComponentProps<typeof MeterTrackPrimitive>, "className"> & {
  className?: string;
};

// The rail, input-colored like a Slider's track and as thick as the meter's `size`. It takes a row
// of its own below the label and value.
function MeterTrack({ className, ...props }: MeterTrackProps) {
  const size = React.useContext(MeterSizeContext);
  return <MeterTrackPrimitive className={cn(meterTrackVariants({ size }), className)} {...props} />;
}

type MeterIndicatorProps = Omit<
  React.ComponentProps<typeof MeterIndicatorPrimitive>,
  "className"
> & {
  className?: string;
};

// The filled part of the track, as wide as the value and easing to each new one. Its color follows
// the meter's status: primary when optimum, a soft destructive when suboptimum, and destructive
// when critical.
function MeterIndicator({ className, ...props }: MeterIndicatorProps) {
  return (
    <MeterIndicatorPrimitive
      className={cn(
        "h-full rounded-full bg-primary",
        "transition-all duration-(--duration-slow) ease-out motion-reduce:transition-none",
        "group-data-[status=suboptimum]/meter:bg-destructive/60",
        "group-data-[status=critical]/meter:bg-destructive",
        className,
      )}
      {...props}
    />
  );
}

export type {
  MeterIndicatorProps,
  MeterLabelProps,
  MeterProps,
  MeterSize,
  MeterStatus,
  MeterTrackProps,
  MeterValueProps,
};
export {
  getMeterStatus,
  Meter,
  MeterIndicator,
  MeterLabel,
  MeterTrack,
  MeterValue,
  meterTrackVariants,
};
