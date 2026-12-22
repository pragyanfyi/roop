"use client";

import {
  ProgressIndicator as ProgressIndicatorPrimitive,
  ProgressLabel as ProgressLabelPrimitive,
  Progress as ProgressPrimitive,
  ProgressTrack as ProgressTrackPrimitive,
  ProgressValue as ProgressValuePrimitive,
} from "@ui-sdk/react/progress";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "#/lib/utils";

const progressTrackVariants = cva(
  "relative w-full basis-full overflow-hidden rounded-full bg-input",
  {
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
  },
);

type ProgressSize = NonNullable<VariantProps<typeof progressTrackVariants>["size"]>;

const ProgressSizeContext = React.createContext<ProgressSize>("md");

type ProgressProps = Omit<React.ComponentProps<typeof ProgressPrimitive>, "className"> & {
  className?: string;
  /** How thick the track is. */
  size?: ProgressSize;
};

// How far a task has got, as a `progressbar`. Pass the latest `value` between `min` and `max` (0
// and 100 by default) as the task moves, or `null` while how far it has got is unknown: the bar is
// then indeterminate, and a short fill sweeps along the track, or holds still and faded with
// reduced motion. Name it with a ProgressLabel or `aria-label`. `format` sets how the value reads,
// and `getValueLabel` what screen readers announce when the number alone says too little.
//
// Without children it draws the track and indicator; compose the parts yourself to add a
// ProgressLabel and ProgressValue, which sit on one row above the track. Meter shares this look:
// use it for a reading in a known range, like storage used, rather than a task that will finish.
function Progress({ className, size = "md", children, ...props }: ProgressProps) {
  return (
    <ProgressSizeContext.Provider value={size}>
      <ProgressPrimitive
        className={cn("group/progress flex w-full flex-wrap items-center gap-2", className)}
        {...props}
      >
        {children ?? (
          <ProgressTrack>
            <ProgressIndicator />
          </ProgressTrack>
        )}
      </ProgressPrimitive>
    </ProgressSizeContext.Provider>
  );
}

type ProgressLabelProps = Omit<React.ComponentProps<typeof ProgressLabelPrimitive>, "className"> & {
  className?: string;
};

// The bar's visible name, like "Uploading photos". It names the progressbar for screen readers too.
function ProgressLabel({ className, ...props }: ProgressLabelProps) {
  return (
    <ProgressLabelPrimitive
      className={cn("text-sm leading-none font-medium text-foreground", className)}
      {...props}
    />
  );
}

type ProgressValueProps = Omit<React.ComponentProps<typeof ProgressValuePrimitive>, "className"> & {
  className?: string;
};

// The formatted value, like "40%", at the end of the label's row. Screen readers skip it, since the
// bar already announces its value. Empty, and hidden, while indeterminate. Children, or a function
// of the state, replace the text.
function ProgressValue({ className, ...props }: ProgressValueProps) {
  return (
    <ProgressValuePrimitive
      className={cn(
        "ms-auto text-sm leading-none text-muted-foreground tabular-nums",
        "data-indeterminate:hidden",
        className,
      )}
      {...props}
    />
  );
}

type ProgressTrackProps = Omit<React.ComponentProps<typeof ProgressTrackPrimitive>, "className"> & {
  className?: string;
};

// The rail, input-colored like a Slider's track and as thick as the bar's `size`. It takes a row of
// its own below the label and value.
function ProgressTrack({ className, ...props }: ProgressTrackProps) {
  const size = React.useContext(ProgressSizeContext);
  return (
    <ProgressTrackPrimitive className={cn(progressTrackVariants({ size }), className)} {...props} />
  );
}

type ProgressIndicatorProps = Omit<
  React.ComponentProps<typeof ProgressIndicatorPrimitive>,
  "className"
> & {
  className?: string;
};

// The filled part of the track, as wide as the value and easing to each new one. While
// indeterminate it's a short fill that sweeps across the track on a loop (the
// `progress-indeterminate` utility in styles.css); with reduced motion it fills the track, faded,
// and holds still.
function ProgressIndicator({ className, ...props }: ProgressIndicatorProps) {
  return (
    <ProgressIndicatorPrimitive
      className={cn(
        "h-full rounded-full bg-primary",
        "transition-all duration-(--duration-slow) ease-out motion-reduce:transition-none",
        "data-indeterminate:progress-indeterminate",
        "data-indeterminate:motion-reduce:w-full data-indeterminate:motion-reduce:animate-none",
        "data-indeterminate:motion-reduce:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

export type {
  ProgressIndicatorProps,
  ProgressLabelProps,
  ProgressProps,
  ProgressSize,
  ProgressTrackProps,
  ProgressValueProps,
};
export {
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
  progressTrackVariants,
};
