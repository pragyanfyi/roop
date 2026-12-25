"use client";

import {
  SegmentedControlIndicator as SegmentedControlIndicatorPrimitive,
  SegmentedControlItem as SegmentedControlItemPrimitive,
  SegmentedControl as SegmentedControlPrimitive,
} from "@ui-sdk/react/segmented-control";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { useFieldSetGroup } from "#/components/field";
import { cn } from "#/lib/utils";

// The items' heights leave room for the track's padding, so the whole control is Button's height
// at each size.
const segmentedControlItemVariants = cva(
  [
    "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium",
    "text-muted-foreground outline-none select-none",
    "transition duration-(--duration-fast) ease-out",
    "hover:text-foreground focus-visible:outline-1 focus-visible:outline-solid focus-visible:outline-ring focus-visible:ring-3 focus-visible:ring-ring/50",
    "data-checked:text-foreground",
    "data-disabled:cursor-not-allowed data-disabled:opacity-50 data-disabled:hover:text-muted-foreground",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  ],
  {
    variants: {
      size: {
        sm: "h-7 min-w-7 px-2.5 text-sm",
        md: "h-8 min-w-8 px-3 text-sm",
        lg: "h-9 min-w-9 px-4 text-sm",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

type SegmentedControlVariants = VariantProps<typeof segmentedControlItemVariants>;

// A SegmentedControl hands its size to the items inside, so they match.
const SegmentedControlContext = React.createContext<SegmentedControlVariants>({});

type SegmentedControlProps<T extends string = string> = Omit<
  React.ComponentProps<typeof SegmentedControlPrimitive<T>>,
  "className"
> &
  SegmentedControlVariants & {
    className?: string;
  };

// A muted track of items where exactly one is checked, a radio group drawn as buttons. Put a
// SegmentedControlIndicator first, then a SegmentedControlItem per option. It's one tab stop, and
// arrow keys move and check as they go, wrapping unless `loop` is false. Uncontrolled with
// `defaultValue`, or controlled with `value` and `onValueChange`; a `controller` from
// `createSegmentedControlController()` checks an item from anywhere. Name it with `aria-label`, or
// put it in a Field or FieldSet, which names it like a RadioGroup. `size` is Button's `sm`, `md` or
// `lg`, and `orientation="vertical"` stacks the items.
function SegmentedControl<T extends string = string>({
  className,
  size,
  ...props
}: SegmentedControlProps<T>) {
  const labelling = useFieldSetGroup(props);
  const context = React.useMemo(() => ({ size }), [size]);
  return (
    <SegmentedControlContext.Provider value={context}>
      <SegmentedControlPrimitive<T>
        className={cn(
          "relative isolate inline-flex w-fit items-center gap-0.5 rounded-lg bg-muted p-0.5",
          "data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch",
          "aria-invalid:ring-3 aria-invalid:ring-destructive/30",
          "data-disabled:cursor-not-allowed",
          className,
        )}
        {...props}
        {...labelling}
      />
    </SegmentedControlContext.Provider>
  );
}

type SegmentedControlIndicatorProps = Omit<
  React.ComponentProps<typeof SegmentedControlIndicatorPrimitive>,
  "className"
> & {
  className?: string;
};

// The raised background behind the checked item, which slides to each new choice on the motion
// tokens. It appears in place on its first placement, and stays hidden while nothing is checked.
// With `followHover` it follows the pointer and goes back to the checked item when it leaves.
function SegmentedControlIndicator({ className, ...props }: SegmentedControlIndicatorProps) {
  return (
    <SegmentedControlIndicatorPrimitive
      className={cn(
        "absolute -z-1 rounded-md bg-background shadow-xs",
        "top-(--segmented-control-indicator-top) left-(--segmented-control-indicator-left)",
        "h-(--segmented-control-indicator-height) w-(--segmented-control-indicator-width)",
        "transition-all duration-(--duration-normal) ease-out",
        "data-[activation-direction=none]:transition-none",
        "not-data-visible:invisible",
        className,
      )}
      {...props}
    />
  );
}

type SegmentedControlItemProps = Omit<
  React.ComponentProps<typeof SegmentedControlItemPrimitive>,
  "className"
> &
  SegmentedControlVariants & {
    className?: string;
  };

// A button with role="radio" and a hidden native radio beside it, so the control submits with its
// form. Give each one a `value`. Its text is muted until it's checked. An icon-only item needs an
// `aria-label`, and comes out square: one element with a label is taken as an icon, so it drops
// the padding text needs. It takes the control's size unless it sets its own.
function SegmentedControlItem({ className, size, ...props }: SegmentedControlItemProps) {
  const control = React.useContext(SegmentedControlContext);
  const iconOnly = Boolean(props["aria-label"]) && isOneElement(props.children);
  return (
    <SegmentedControlItemPrimitive
      className={cn(
        segmentedControlItemVariants({ size: size ?? control.size }),
        iconOnly && "px-0",
        className,
      )}
      {...props}
    />
  );
}

function isOneElement(children: SegmentedControlItemProps["children"]) {
  if (typeof children === "function") return false;
  const nodes = React.Children.toArray(children);
  return nodes.length === 1 && React.isValidElement(nodes[0]);
}

export {
  createSegmentedControlController,
  type SegmentedControlController,
  type SegmentedControlValueChangeReason,
} from "@ui-sdk/react/segmented-control";
export type { SegmentedControlIndicatorProps, SegmentedControlItemProps, SegmentedControlProps };
export {
  SegmentedControl,
  SegmentedControlIndicator,
  SegmentedControlItem,
  segmentedControlItemVariants,
};
