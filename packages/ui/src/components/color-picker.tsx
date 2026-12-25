"use client";

import {
  ColorPickerAreaCanvas as ColorPickerAreaCanvasPrimitive,
  ColorPickerArea as ColorPickerAreaPrimitive,
  ColorPickerAreaThumb as ColorPickerAreaThumbPrimitive,
  ColorPickerChannelInput as ColorPickerChannelInputPrimitive,
  ColorPickerEyeDropper as ColorPickerEyeDropperPrimitive,
  ColorPickerInput as ColorPickerInputPrimitive,
  ColorPicker as ColorPickerPrimitive,
  ColorPickerSlider as ColorPickerSliderPrimitive,
  ColorPickerSliderThumb as ColorPickerSliderThumbPrimitive,
  ColorPickerSwatches as ColorPickerSwatchesPrimitive,
  ColorPickerSwatchItem as ColorPickerSwatchItemPrimitive,
  ColorPickerSwatch as ColorPickerSwatchPrimitive,
} from "@ui-sdk/react/color-picker";
import type * as React from "react";
import { cn } from "#/lib/utils";

// The ui-sdk parts paint themselves through CSS variables they set on each element:
// `--color-area-background` and `--color-slider-background` are gradients, and
// `--color-picker-color` is the color itself. The classes below read those variables, so no part
// needs an inline style, and a theme still decides every border, radius, ring and shadow.

// What a thumb looks like on the area and the sliders: a ring of the background around the color.
const thumbClasses = [
  "absolute block size-4 shrink-0 cursor-grab rounded-full",
  "border-2 border-background bg-(--color-picker-color) shadow-sm ring-1 ring-foreground/20",
  "outline-none transition-shadow duration-(--duration-fast) ease-out",
  "focus-visible:ring-3 focus-visible:ring-ring",
  "data-disabled:cursor-not-allowed data-readonly:cursor-default",
];

// The text and channel inputs share Input's look.
const inputClasses = [
  "h-9 w-full min-w-0 rounded-lg border border-input bg-transparent bg-clip-padding px-3 text-foreground",
  "text-base shadow-xs md:text-sm dark:bg-input/30",
  "outline-none transition duration-(--duration-normal) ease-out",
  "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
  "group-aria-invalid/color-picker:border-destructive",
  "group-aria-invalid/color-picker:focus-visible:border-destructive",
  "group-aria-invalid/color-picker:focus-visible:ring-destructive/30",
  "disabled:cursor-not-allowed disabled:opacity-50",
];

// The value's format, given `space` and `format` the way ui-sdk reads them, named for the input.
const formatLabels = {
  hex: "Hex",
  srgb: "RGB",
  "srgb-linear": "Linear RGB",
  "display-p3": "Display P3",
  hsl: "HSL",
  hwb: "HWB",
  lab: "Lab",
  lch: "LCH",
  oklab: "OKLab",
  oklch: "OKLCH",
  "xyz-d65": "XYZ",
  "xyz-d50": "XYZ D50",
} as const;

type ColorPickerProps = Omit<React.ComponentProps<typeof ColorPickerPrimitive>, "className"> & {
  className?: string;
};

// A group around the parts, holding the value as a CSS color string, like `#0ea5e9`. `space`
// decides what the parts edit (`hsv` by default: an area for saturation and brightness, and a hue
// slider), and `format` how the value is written. A hidden input submits it under `name`.
//
// Without children it draws the area, a hue slider, and a swatch beside a text input, with a
// canvas in the area for OKLCH, which no gradient can draw. Compose the parts yourself to add an
// alpha slider, channel inputs, an eye dropper or presets. In a Field the group takes the field's
// label, description, invalid state, name and disabled state.
function ColorPicker({ className, children, ...props }: ColorPickerProps) {
  const format = props.format ?? (!props.space || props.space === "hsv" ? "hex" : props.space);
  return (
    <ColorPickerPrimitive
      className={cn(
        "group/color-picker flex w-full max-w-64 flex-col gap-3",
        "data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      {children ?? (
        <>
          <ColorPickerArea>
            {props.space === "oklch" && <ColorPickerAreaCanvas />}
            <ColorPickerAreaThumb />
          </ColorPickerArea>
          <ColorPickerSlider channel="hue">
            <ColorPickerSliderThumb />
          </ColorPickerSlider>
          <div className="flex items-center gap-2">
            <ColorPickerSwatch />
            <ColorPickerInput aria-label={formatLabels[format]} />
          </div>
        </>
      )}
    </ColorPickerPrimitive>
  );
}

type ColorPickerAreaProps = Omit<
  React.ComponentProps<typeof ColorPickerAreaPrimitive>,
  "className"
> & {
  className?: string;
};

// The surface for two channels: saturation across and brightness up, by default. A press moves
// the thumb there and starts a drag. Gradients draw it for saturation by brightness or lightness;
// for other channels, put a ColorPickerAreaCanvas inside.
function ColorPickerArea({ className, ...props }: ColorPickerAreaProps) {
  return (
    <ColorPickerAreaPrimitive
      className={cn(
        "aspect-square w-full shrink-0 rounded-lg bg-(image:--color-area-background)",
        "shadow-xs ring-1 ring-foreground/10 ring-inset",
        "data-disabled:pointer-events-none",
        className,
      )}
      {...props}
    />
  );
}

type ColorPickerAreaCanvasProps = Omit<
  React.ComponentProps<typeof ColorPickerAreaCanvasPrimitive>,
  "className"
> & {
  className?: string;
};

// Paints the area pixel by pixel, for channels no gradient can draw, like OKLCH's chroma by
// lightness. Colors outside the gamut stay clear.
function ColorPickerAreaCanvas({ className, ...props }: ColorPickerAreaCanvasProps) {
  return <ColorPickerAreaCanvasPrimitive className={cn("rounded-lg", className)} {...props} />;
}

type ColorPickerAreaThumbProps = Omit<
  React.ComponentProps<typeof ColorPickerAreaThumbPrimitive>,
  "className"
> & {
  className?: string;
};

// Where the color sits in the area, centered on its point. A slider that screen readers hear as
// both channels: arrows move it across and up, Shift ten steps.
function ColorPickerAreaThumb({ className, ...props }: ColorPickerAreaThumbProps) {
  return (
    <ColorPickerAreaThumbPrimitive
      className={cn(
        thumbClasses,
        "-translate-x-1/2 -translate-y-1/2 rtl:translate-x-1/2",
        "group-aria-invalid/color-picker:ring-destructive",
        className,
      )}
      {...props}
    />
  );
}

type ColorPickerSliderProps = Omit<
  React.ComponentProps<typeof ColorPickerSliderPrimitive>,
  "className"
> & {
  className?: string;
};

// A track for one `channel`, like `hue` or `alpha`, drawn by a gradient through it. Vertical
// sliders grow upward and fill their container's height.
function ColorPickerSlider({ className, ...props }: ColorPickerSliderProps) {
  return (
    <ColorPickerSliderPrimitive
      className={cn(
        "h-3 w-full shrink-0 rounded-full bg-(image:--color-slider-background)",
        "shadow-xs ring-1 ring-foreground/10 ring-inset",
        "data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-40",
        "data-[orientation=vertical]:w-3",
        "data-disabled:pointer-events-none",
        className,
      )}
      {...props}
    />
  );
}

type ColorPickerSliderThumbProps = Omit<
  React.ComponentProps<typeof ColorPickerSliderThumbPrimitive>,
  "className"
> & {
  className?: string;
};

// What you drag along a slider, centered on its point. Arrows step it, Shift ten steps, Page
// Up/Down a tenth of the range, and Home/End go to the ends.
function ColorPickerSliderThumb({ className, ...props }: ColorPickerSliderThumbProps) {
  return (
    <ColorPickerSliderThumbPrimitive
      className={cn(
        thumbClasses,
        "data-[orientation=horizontal]:top-1/2 data-[orientation=horizontal]:-translate-x-1/2",
        "data-[orientation=horizontal]:-translate-y-1/2",
        "rtl:data-[orientation=horizontal]:translate-x-1/2",
        "data-[orientation=vertical]:left-1/2 data-[orientation=vertical]:-translate-x-1/2",
        "data-[orientation=vertical]:translate-y-1/2",
        className,
      )}
      {...props}
    />
  );
}

type ColorPickerSwatchProps = Omit<
  React.ComponentProps<typeof ColorPickerSwatchPrimitive>,
  "className"
> & {
  className?: string;
};

// The color itself, named for screen readers, like "vivid blue".
function ColorPickerSwatch({ className, ...props }: ColorPickerSwatchProps) {
  return (
    <ColorPickerSwatchPrimitive
      className={cn(
        "size-9 shrink-0 rounded-lg bg-(--color-picker-color)",
        "shadow-xs ring-1 ring-foreground/10 ring-inset",
        className,
      )}
      {...props}
    />
  );
}

type ColorPickerInputProps = Omit<
  React.ComponentProps<typeof ColorPickerInputPrimitive>,
  "className"
> & {
  className?: string;
};

// A text input that reads any CSS color, like `rebeccapurple`, on Enter or blur. Text that isn't
// a color goes back to the value, and Escape puts it back too. Name it with `aria-label`.
function ColorPickerInput({ className, ...props }: ColorPickerInputProps) {
  return (
    <ColorPickerInputPrimitive
      className={cn(inputClasses, "font-mono tabular-nums", className)}
      {...props}
    />
  );
}

type ColorPickerChannelInputProps = Omit<
  React.ComponentProps<typeof ColorPickerChannelInputPrimitive>,
  "className"
> & {
  className?: string;
};

// A number input for one `channel`, in the units people read it in: 0 to 255 for red, degrees
// for hue, percentages for the rest. It sets the channel on Enter, blur or a step of its arrows.
function ColorPickerChannelInput({ className, ...props }: ColorPickerChannelInputProps) {
  return (
    <ColorPickerChannelInputPrimitive
      className={cn(inputClasses, "tabular-nums", className)}
      {...props}
    />
  );
}

type ColorPickerEyeDropperProps = Omit<
  React.ComponentProps<typeof ColorPickerEyeDropperPrimitive>,
  "className"
> & {
  className?: string;
};

// Picks a color from anywhere on the screen, in browsers with the EyeDropper API. Elsewhere it's
// hidden. It draws a pipette when it has no children; name it with `aria-label`.
function ColorPickerEyeDropper({ className, children, ...props }: ColorPickerEyeDropperProps) {
  return (
    <ColorPickerEyeDropperPrimitive
      aria-label="Pick a color from the screen"
      className={cn(
        "inline-flex size-9 shrink-0 items-center justify-center rounded-lg",
        "border border-input bg-background bg-clip-padding text-foreground shadow-xs hover:bg-accent",
        "dark:bg-input/30 dark:hover:bg-input/50",
        "outline-none transition duration-(--duration-normal) ease-out",
        "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
        "disabled:cursor-not-allowed disabled:opacity-50 data-unsupported:hidden",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      {children ?? (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m2 22 1-1h3l9-9" />
          <path d="M3 21v-3l9-9" />
          <path d="m15 6 3.4-3.4a2.1 2.1 0 1 1 3 3L18 9l.4.4a2.1 2.1 0 1 1-3 3l-3.8-3.8a2.1 2.1 0 1 1 3-3l.4.4Z" />
        </svg>
      )}
    </ColorPickerEyeDropperPrimitive>
  );
}

type ColorPickerSwatchesProps = Omit<
  React.ComponentProps<typeof ColorPickerSwatchesPrimitive>,
  "className"
> & {
  className?: string;
};

// A list of preset colors, one tab stop; the arrow keys move between them. Name it with
// `aria-label`.
function ColorPickerSwatches({ className, ...props }: ColorPickerSwatchesProps) {
  return (
    <ColorPickerSwatchesPrimitive className={cn("flex flex-wrap gap-2", className)} {...props} />
  );
}

type ColorPickerSwatchItemProps = Omit<
  React.ComponentProps<typeof ColorPickerSwatchItemPrimitive>,
  "className"
> & {
  className?: string;
};

// A preset `value`, as any CSS color. It's selected while the picker holds that color, however
// either is written, and shows a ring around it.
function ColorPickerSwatchItem({ className, ...props }: ColorPickerSwatchItemProps) {
  return (
    <ColorPickerSwatchItemPrimitive
      className={cn(
        "size-7 shrink-0 rounded-md bg-(--color-picker-color) ring-1 ring-foreground/10 ring-inset",
        "outline-none transition-shadow duration-(--duration-fast) ease-out",
        "ring-offset-background focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-0",
        "data-selected:ring-2 data-selected:ring-foreground data-selected:ring-offset-2",
        "data-disabled:cursor-not-allowed data-readonly:cursor-default",
        className,
      )}
      {...props}
    />
  );
}

export type {
  ColorPickerAreaCanvasProps,
  ColorPickerAreaProps,
  ColorPickerAreaThumbProps,
  ColorPickerChannelInputProps,
  ColorPickerEyeDropperProps,
  ColorPickerInputProps,
  ColorPickerProps,
  ColorPickerSliderProps,
  ColorPickerSliderThumbProps,
  ColorPickerSwatchesProps,
  ColorPickerSwatchItemProps,
  ColorPickerSwatchProps,
};
export {
  ColorPicker,
  ColorPickerArea,
  ColorPickerAreaCanvas,
  ColorPickerAreaThumb,
  ColorPickerChannelInput,
  ColorPickerEyeDropper,
  ColorPickerInput,
  ColorPickerSlider,
  ColorPickerSliderThumb,
  ColorPickerSwatch,
  ColorPickerSwatches,
  ColorPickerSwatchItem,
};
