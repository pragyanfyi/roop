"use client";

import {
  SliderControl as SliderControlPrimitive,
  SliderIndicator as SliderIndicatorPrimitive,
  Slider as SliderPrimitive,
  SliderThumb as SliderThumbPrimitive,
  SliderTrack as SliderTrackPrimitive,
  SliderValue as SliderValuePrimitive,
} from "@ui-sdk/react/slider";
import type * as React from "react";
import { cn } from "#/lib/utils";

type SliderProps<Value extends number | number[] = number | number[]> = Omit<
  React.ComponentProps<typeof SliderPrimitive<Value>>,
  "className"
> & {
  className?: string;
  /**
   * Names for the thumbs Slider draws when it has no children, one per value, like
   * `["Minimum price", "Maximum price"]`. A single thumb in a Field takes the field's label instead.
   */
  thumbLabels?: string[];
};

// A group around one thumb per value: a number gives one thumb, an array like `[20, 80]` a range,
// and thumbs never pass each other. Each thumb holds a native range input that takes focus and the
// keys (arrows step, Page Up/Down and Shift+arrow take a large step, Home/End go to the ends), and
// a hidden input submits the value under `name`: the number, or a range as `"start/end"`.
//
// Without children it draws the control, track, indicator and a thumb per value; compose the
// parts yourself to add a SliderValue or lay it out differently. In a Field a single thumb takes the
// field's label, description and invalid state, and a range's group does; both take its name and
// disabled state. Invalid, the indicator and thumbs turn destructive. Vertical sliders grow upward
// and fill their container's height.
function Slider<Value extends number | number[] = number | number[]>({
  className,
  children,
  thumbLabels,
  ...props
}: SliderProps<Value>) {
  const shape = props.value ?? props.defaultValue;
  const count = Array.isArray(shape) ? Math.max(shape.length, 1) : 1;
  return (
    <SliderPrimitive<Value>
      className={cn(
        "group/slider relative flex w-full touch-none flex-col gap-2 select-none",
        "data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-40",
        "data-[orientation=vertical]:w-auto data-[orientation=vertical]:items-center",
        "data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      {children ?? (
        <SliderControl>
          <SliderTrack>
            <SliderIndicator />
            {Array.from({ length: count }, (_, index) => (
              <SliderThumb key={index} index={index} aria-label={thumbLabels?.[index]} />
            ))}
          </SliderTrack>
        </SliderControl>
      )}
    </SliderPrimitive>
  );
}

type SliderControlProps = Omit<React.ComponentProps<typeof SliderControlPrimitive>, "className"> & {
  className?: string;
};

// Where presses land: a press anywhere on it moves the nearest thumb there and starts a drag. It's
// taller than the track, so the thin track is easy to hit.
function SliderControl({ className, ...props }: SliderControlProps) {
  return (
    <SliderControlPrimitive
      className={cn(
        "flex w-full grow items-center py-2",
        "data-[orientation=vertical]:h-full data-[orientation=vertical]:w-auto",
        "data-[orientation=vertical]:justify-center data-[orientation=vertical]:px-2",
        "data-[orientation=vertical]:py-0",
        className,
      )}
      {...props}
    />
  );
}

type SliderTrackProps = Omit<React.ComponentProps<typeof SliderTrackPrimitive>, "className"> & {
  className?: string;
};

// The rail, input-colored like an off Switch. Thumbs and the indicator are placed along it.
function SliderTrack({ className, ...props }: SliderTrackProps) {
  return (
    <SliderTrackPrimitive
      className={cn(
        "h-1.5 w-full grow rounded-full bg-input",
        "data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1.5",
        className,
      )}
      {...props}
    />
  );
}

type SliderIndicatorProps = Omit<
  React.ComponentProps<typeof SliderIndicatorPrimitive>,
  "className"
> & {
  className?: string;
};

// The filled part of the track: up to a single thumb, or between a range's thumbs.
function SliderIndicator({ className, ...props }: SliderIndicatorProps) {
  return (
    <SliderIndicatorPrimitive
      className={cn(
        "rounded-full bg-primary",
        "group-aria-invalid/slider:bg-destructive",
        "group-has-[input[aria-invalid=true]]/slider:bg-destructive",
        className,
      )}
      {...props}
    />
  );
}

type SliderThumbProps = Omit<React.ComponentProps<typeof SliderThumbPrimitive>, "className"> & {
  className?: string;
};

// What you drag. The range input inside it takes focus, so the ring shows while that input has
// keyboard focus, and a softer ring shows on hover and while dragging. Give each thumb of a range
// its `index` and its own `aria-label`.
function SliderThumb({ className, ...props }: SliderThumbProps) {
  return (
    <SliderThumbPrimitive
      className={cn(
        "block size-4 shrink-0 cursor-grab rounded-full border border-primary bg-background shadow-sm",
        "transition duration-(--duration-fast) ease-out",
        "not-data-disabled:hover:ring-3 not-data-disabled:hover:ring-ring/50",
        "data-dragging:cursor-grabbing data-dragging:ring-3 data-dragging:ring-ring/50",
        "has-[input:focus-visible]:outline-1 has-[input:focus-visible]:outline-solid has-[input:focus-visible]:outline-ring has-[input:focus-visible]:ring-3 has-[input:focus-visible]:ring-ring/50",
        "group-aria-invalid/slider:border-destructive group-aria-invalid/slider:ring-destructive/30",
        "group-has-[input[aria-invalid=true]]/slider:border-destructive",
        "group-has-[input[aria-invalid=true]]/slider:ring-destructive/30",
        "data-disabled:cursor-not-allowed data-disabled:shadow-none",
        className,
      )}
      {...props}
    />
  );
}

type SliderValueProps = Omit<React.ComponentProps<typeof SliderValuePrimitive>, "className"> & {
  className?: string;
};

// The formatted value, a range joined with an en dash. It isn't announced as it changes, since each
// thumb already says its value. Children, or a function of the state, replace the text.
function SliderValue({ className, ...props }: SliderValueProps) {
  return (
    <SliderValuePrimitive
      className={cn("text-sm text-muted-foreground tabular-nums", className)}
      {...props}
    />
  );
}

export type {
  SliderControlProps,
  SliderIndicatorProps,
  SliderProps,
  SliderThumbProps,
  SliderTrackProps,
  SliderValueProps,
};
export { Slider, SliderControl, SliderIndicator, SliderThumb, SliderTrack, SliderValue };
