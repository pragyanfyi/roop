"use client";

import {
  ImageCropperFlip as ImageCropperFlipPrimitive,
  ImageCropperGrid as ImageCropperGridPrimitive,
  type ImageCropperHandlePosition,
  ImageCropperHandle as ImageCropperHandlePrimitive,
  ImageCropperImage as ImageCropperImagePrimitive,
  ImageCropper as ImageCropperPrimitive,
  ImageCropperRotate as ImageCropperRotatePrimitive,
  ImageCropperSelection as ImageCropperSelectionPrimitive,
  ImageCropperViewport as ImageCropperViewportPrimitive,
  ImageCropperZoom as ImageCropperZoomPrimitive,
} from "@ui-sdk/react/image-cropper";
import type { VariantProps } from "class-variance-authority";
import * as React from "react";
import { buttonVariants } from "#/components/button";
import { cn } from "#/lib/utils";

type ButtonVariant = VariantProps<typeof buttonVariants>["variant"];
type ButtonSize = VariantProps<typeof buttonVariants>["size"];

type ImageCropperProps = Omit<React.ComponentProps<typeof ImageCropperPrimitive>, "className"> & {
  className?: string;
};

// Picks a region of an image: a `group`, named with `aria-label`, around an ImageCropperViewport
// and any zoom, rotate and flip controls. `src` is the image's URL, like an object URL for a file
// someone picked. The crop is in the image's own pixels and carries its rotation and flips, so it
// goes straight to `cropImage(src, crop)`, which returns a new image file. It's uncontrolled with
// `defaultCrop`, or controlled with `crop` and `onCropChange`, whose details carry the reason and
// can `cancel()` the change; `onCropCommit` runs once an interaction ends. A `controller`, from
// `createImageCropperController()`, crops, turns, flips and zooms it from anywhere.
//
// In `mode="box"`, the default, the crop moves and resizes over the whole image. In `mode="frame"`
// the crop stays put while the image pans and zooms under it, like an avatar editor. `aspectRatio`
// keeps the crop's shape; without it, hold Shift while resizing to keep the current one.
// `shape="circle"` draws the crop round, but it's still a box: pass `shape: "circle"` to
// `cropImage` too.
function ImageCropper({ className, ...props }: ImageCropperProps) {
  return (
    <ImageCropperPrimitive
      className={cn("flex w-full min-w-0 flex-col gap-4", className)}
      {...props}
    />
  );
}

type ImageCropperViewportProps = Omit<
  React.ComponentProps<typeof ImageCropperViewportPrimitive>,
  "className"
> & {
  className?: string;
};

// The area the image shows in, around the ImageCropperImage, ImageCropperSelection and
// ImageCropperHandles. It keeps one size, so turning the image doesn't move the controls below it,
// and the image fits inside its padding. Size it with `className`; once the image loads,
// `h-auto aspect-(--image-cropper-aspect-ratio)` makes it follow the image's own shape.
function ImageCropperViewport({ className, ref, ...props }: ImageCropperViewportProps) {
  const viewport = React.useRef<HTMLDivElement>(null);

  // WORKAROUND for a ui-sdk bug (0.1.0-beta.26): https://github.com/vercel-labs/ui/issues/2451
  // Escape during a pan in `mode="frame"` should only cancel the pan, but ui-sdk doesn't mark the
  // key as handled, so a Dialog around the cropper closes too. Marking it here, before the Dialog
  // sees it, keeps the Dialog open. It must not stop the event, because ui-sdk still needs it to
  // put the crop back.
  // TODO: once roop is on a ui-sdk release that fixes the issue, delete this effect, the `viewport`
  // ref and useImperativeHandle, and pass `ref` through with the other props again. Keep the test.
  React.useEffect(() => {
    const view = viewport.current?.ownerDocument.defaultView;
    if (!view) return;
    const markHandled = (event: KeyboardEvent) => {
      if (event.key === "Escape" && viewport.current?.hasAttribute("data-dragging")) {
        event.preventDefault();
      }
    };
    view.addEventListener("keydown", markHandled, true);
    return () => view.removeEventListener("keydown", markHandled, true);
  }, []);
  React.useImperativeHandle(ref, () => viewport.current as HTMLDivElement, []);

  return (
    <ImageCropperViewportPrimitive
      ref={viewport}
      className={cn(
        "h-80 w-full rounded-lg bg-muted p-4",
        "data-loading:animate-pulse",
        "data-error:flex data-error:items-center data-error:justify-center",
        "data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

type ImageCropperImageProps = Omit<
  React.ComponentProps<typeof ImageCropperImagePrimitive>,
  "className"
> & {
  className?: string;
};

// The image from the cropper's `src`. Give it an `alt`, which also shows if the image can't load.
function ImageCropperImage({ className, ...props }: ImageCropperImageProps) {
  return (
    <ImageCropperImagePrimitive
      className={cn(
        "data-loading:opacity-0 data-error:text-sm data-error:text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}

type ImageCropperSelectionProps = Omit<
  React.ComponentProps<typeof ImageCropperSelectionPrimitive>,
  "className"
> & {
  className?: string;
};

// The crop, with the image shaded outside it. Without children it draws an ImageCropperGrid. It
// takes focus: arrow keys move it (Shift moves ten times as far), plus and minus zoom, and R turns
// the image. Its light line has a dark one around it, in light and dark themes, so one of the two
// stands out from any image.
function ImageCropperSelection({ className, children, ...props }: ImageCropperSelectionProps) {
  return (
    <ImageCropperSelectionPrimitive
      className={cn(
        "border border-background outline-1 outline-foreground/60 dark:border-foreground dark:outline-background/60",
        // The shade is a ring wide enough to pass the viewport's edges, which clip it.
        "ring-9999 ring-foreground/50 dark:ring-background/60",
        "focus-visible:border-2 focus-visible:outline-3 focus-visible:outline-ring",
        "data-[shape=circle]:rounded-full",
        className,
      )}
      {...props}
    >
      {children ?? <ImageCropperGrid />}
    </ImageCropperSelectionPrimitive>
  );
}

type ImageCropperGridProps = Omit<
  React.ComponentProps<typeof ImageCropperGridPrimitive>,
  "className" | "children"
> & {
  className?: string;
  /** Keeps the lines showing, instead of only during a drag or while the crop has keyboard focus. */
  alwaysVisible?: boolean;
};

// Lines that split the crop in thirds. ImageCropperSelection draws one, so only add your own to
// keep it `alwaysVisible`.
function ImageCropperGrid({ className, alwaysVisible, ...props }: ImageCropperGridProps) {
  return (
    <ImageCropperGridPrimitive
      className={cn(
        "overflow-hidden transition-opacity duration-(--duration-normal) ease-out",
        "data-[shape=circle]:rounded-full",
        !alwaysVisible && "opacity-0 data-dragging:opacity-100 in-focus-visible:opacity-100",
        "*:absolute *:border-background/70 *:outline-1 *:outline-foreground/20",
        "dark:*:border-foreground/70 dark:*:outline-background/20",
        className,
      )}
      {...props}
    >
      <span className="inset-y-0 left-1/3 w-1/3 border-x" />
      <span className="inset-x-0 top-1/3 h-1/3 border-y" />
    </ImageCropperGridPrimitive>
  );
}

type ImageCropperHandleProps = Omit<
  React.ComponentProps<typeof ImageCropperHandlePrimitive>,
  "className" | "children"
> & {
  className?: string;
};

// Resizes the crop from the edge or corner its `position` names. Put it beside the
// ImageCropperSelection, not inside it. The mark is small, but what you press is 24px, or 44px on
// a touch screen. It takes focus, and arrow keys move its edges. A `mode="frame"` cropper hides it.
function ImageCropperHandle({ className, ...props }: ImageCropperHandleProps) {
  return (
    <ImageCropperHandlePrimitive
      className={cn(
        "group/handle flex size-6 -translate-1/2 items-center justify-center outline-none pointer-coarse:size-11",
        className,
      )}
      {...props}
    >
      <span
        className={cn(
          "size-3 rounded-full bg-background shadow-sm outline-1 outline-foreground/60 dark:bg-foreground dark:outline-background/60",
          "transition duration-(--duration-fast) ease-out",
          "group-data-[position=e]/handle:h-6 group-data-[position=e]/handle:w-1.5",
          "group-data-[position=n]/handle:h-1.5 group-data-[position=n]/handle:w-6",
          "group-data-[position=s]/handle:h-1.5 group-data-[position=s]/handle:w-6",
          "group-data-[position=w]/handle:h-6 group-data-[position=w]/handle:w-1.5",
          "group-not-data-disabled/handle:group-hover/handle:scale-125 group-data-dragging/handle:scale-125",
          "group-focus-visible/handle:outline-3 group-focus-visible/handle:outline-ring",
        )}
      />
    </ImageCropperHandlePrimitive>
  );
}

const handlePositions = ["n", "e", "s", "w", "nw", "ne", "se", "sw"] as const;

type ImageCropperHandlesProps = {
  /**
   * Which edges and corners get a handle.
   * @defaultValue all eight
   */
  positions?: readonly ImageCropperHandlePosition[];
};

// An ImageCropperHandle on every edge and corner, or on just the `positions` you list. Use the four
// corners when the crop is small on screen, so the handles leave room to drag the crop itself. For
// translated names, render each ImageCropperHandle yourself with an `aria-label`.
function ImageCropperHandles({ positions = handlePositions }: ImageCropperHandlesProps) {
  return positions.map((position) => <ImageCropperHandle key={position} position={position} />);
}

type ImageCropperZoomProps = Omit<
  React.ComponentProps<typeof ImageCropperZoomPrimitive>,
  "className" | "children" | "render"
> & {
  className?: string;
};

// Zooms from 1, the largest crop the image allows, to the cropper's `maxZoom`. It's a native range
// input drawn like a Slider, named "Zoom" unless you pass an `aria-label`. `className` goes on the
// box around it.
function ImageCropperZoom({ className, ...props }: ImageCropperZoomProps) {
  return (
    <ImageCropperZoomPrimitive
      {...props}
      render={(input, { zoom }) => {
        const range = Number(input.max) - 1;
        const filled = range > 0 ? Math.min(1, Math.max(0, (zoom - 1) / range)) : 0;
        return (
          <span
            className={cn(
              "relative flex w-full min-w-0 items-center has-disabled:opacity-50",
              className,
            )}
          >
            <svg
              aria-hidden="true"
              className="absolute inset-x-0 h-1.5 w-full rounded-full bg-input rtl:-scale-x-100"
            >
              <rect width={`${filled * 100}%`} height="100%" className="fill-primary" />
            </svg>
            <input
              {...input}
              className={cn(
                "relative h-8 w-full cursor-pointer appearance-none bg-transparent outline-none pointer-coarse:h-11",
                "[&::-webkit-slider-thumb]:size-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full",
                "[&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-primary [&::-webkit-slider-thumb]:bg-background [&::-webkit-slider-thumb]:shadow-sm",
                "[&::-moz-range-thumb]:box-border [&::-moz-range-thumb]:size-4 [&::-moz-range-thumb]:rounded-full",
                "[&::-moz-range-thumb]:border [&::-moz-range-thumb]:border-primary [&::-moz-range-thumb]:bg-background [&::-moz-range-thumb]:shadow-sm",
                "enabled:hover:[&::-webkit-slider-thumb]:ring-3 enabled:hover:[&::-webkit-slider-thumb]:ring-ring/50",
                "enabled:hover:[&::-moz-range-thumb]:ring-3 enabled:hover:[&::-moz-range-thumb]:ring-ring/50",
                "focus-visible:[&::-webkit-slider-thumb]:outline-1 focus-visible:[&::-webkit-slider-thumb]:outline-solid focus-visible:[&::-webkit-slider-thumb]:outline-ring focus-visible:[&::-webkit-slider-thumb]:ring-3 focus-visible:[&::-webkit-slider-thumb]:ring-ring/50",
                "focus-visible:[&::-moz-range-thumb]:outline-1 focus-visible:[&::-moz-range-thumb]:outline-solid focus-visible:[&::-moz-range-thumb]:outline-ring focus-visible:[&::-moz-range-thumb]:ring-3 focus-visible:[&::-moz-range-thumb]:ring-ring/50",
                "disabled:cursor-not-allowed",
              )}
            />
          </span>
        );
      }}
    />
  );
}

type ImageCropperRotateProps = Omit<
  React.ComponentProps<typeof ImageCropperRotatePrimitive>,
  "className" | "children"
> & {
  className?: string;
  children?: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
};

// Turns the image a quarter clockwise. An outline icon Button named "Rotate"; `variant`, `size` and
// children change that. To turn it back, call the controller's `rotate(-1)`.
function ImageCropperRotate({
  className,
  variant = "outline",
  size = "icon",
  children,
  ...props
}: ImageCropperRotateProps) {
  return (
    <ImageCropperRotatePrimitive
      aria-label={children == null ? "Rotate" : undefined}
      className={cn(buttonVariants({ variant, size }), className)}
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
          <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
          <path d="M21 3v5h-5" />
        </svg>
      )}
    </ImageCropperRotatePrimitive>
  );
}

type ImageCropperFlipProps = Omit<
  React.ComponentProps<typeof ImageCropperFlipPrimitive>,
  "className" | "children"
> & {
  className?: string;
  children?: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
};

// Mirrors the image left to right, or top to bottom with `direction="vertical"`. An outline icon
// Button named "Flip horizontally" or "Flip vertically"; `variant`, `size` and children change that.
function ImageCropperFlip({
  className,
  variant = "outline",
  size = "icon",
  direction = "horizontal",
  children,
  ...props
}: ImageCropperFlipProps) {
  const vertical = direction === "vertical";
  return (
    <ImageCropperFlipPrimitive
      direction={direction}
      aria-label={
        children == null ? (vertical ? "Flip vertically" : "Flip horizontally") : undefined
      }
      className={cn(buttonVariants({ variant, size }), className)}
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
          className={vertical ? "rotate-90" : undefined}
        >
          <path d="m3 7 5 5-5 5V7" />
          <path d="m21 7-5 5 5 5V7" />
          <path d="M12 20v2M12 14v2M12 8v2M12 2v2" />
        </svg>
      )}
    </ImageCropperFlipPrimitive>
  );
}

export {
  type CropImageOptions,
  cropImage,
  type ImageSource,
} from "@ui-sdk/react/image";
export {
  createImageCropperController,
  type ImageCrop,
  type ImageCropperChangeOptions,
  type ImageCropperController,
  type ImageCropperCropChangeDetails,
  type ImageCropperCropChangeReason,
  type ImageCropperCropCommitDetails,
  type ImageCropperFlipDirection,
  type ImageCropperHandlePosition,
  type ImageCropperHandleState,
  type ImageCropperMode,
  type ImageCropperShape,
  type ImageCropperState,
  type ImageRotation,
} from "@ui-sdk/react/image-cropper";
export type {
  ImageCropperFlipProps,
  ImageCropperGridProps,
  ImageCropperHandleProps,
  ImageCropperHandlesProps,
  ImageCropperImageProps,
  ImageCropperProps,
  ImageCropperRotateProps,
  ImageCropperSelectionProps,
  ImageCropperViewportProps,
  ImageCropperZoomProps,
};
export {
  ImageCropper,
  ImageCropperFlip,
  ImageCropperGrid,
  ImageCropperHandle,
  ImageCropperHandles,
  ImageCropperImage,
  ImageCropperRotate,
  ImageCropperSelection,
  ImageCropperViewport,
  ImageCropperZoom,
};
