"use client";

import {
  ToggleGroup as ToggleGroupPrimitive,
  ToggleIcon as ToggleIconPrimitive,
  Toggle as TogglePrimitive,
} from "@ui-sdk/react/toggle";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { buttonVariants } from "#/components/button";
import { cn } from "#/lib/utils";

// Button's feel (focus ring, press scale, disabled look, icon size) and heights, with a minimum
// width instead of a fixed one so an icon-only toggle comes out square. Unpressed it hovers muted;
// pressed it fills with the accent.
const toggleVariants = cva(
  [
    "hover:bg-muted hover:text-muted-foreground",
    "data-pressed:bg-accent data-pressed:text-accent-foreground",
  ],
  {
    variants: {
      variant: {
        default: "bg-transparent",
        outline: "border border-input bg-transparent shadow-xs",
      },
      size: {
        sm: "h-8 min-w-8 px-2",
        md: "h-10 min-w-10 px-2.5",
        lg: "h-12 min-w-12 px-3",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  },
);

type ToggleVariants = VariantProps<typeof toggleVariants>;

// A ToggleGroup hands its variant and size to the toggles inside, so they match.
const ToggleGroupContext = React.createContext<ToggleVariants>({});

type ToggleProps = Omit<React.ComponentProps<typeof TogglePrimitive>, "className"> &
  ToggleVariants & {
    className?: string;
  };

// A button that stays pressed until it's pressed again, reporting it with `aria-pressed`. It's
// uncontrolled with `defaultPressed`, or controlled with `pressed` and `onPressedChange`; a
// `controller` from `createToggleController()` presses it from anywhere. Keep its label the same in
// both states, and give an icon-only toggle an `aria-label`. `variant` is `default` (transparent)
// or `outline`; `size` is Button's `sm`, `md` or `lg`. Inside a ToggleGroup it takes a `value`, and
// the group's variant and size unless it sets its own.
function Toggle({ className, variant, size, ...props }: ToggleProps) {
  const group = React.useContext(ToggleGroupContext);
  const resolved = { variant: variant ?? group.variant, size: size ?? group.size };
  return (
    <TogglePrimitive
      className={cn(
        buttonVariants({ variant: "ghost", size: resolved.size }),
        toggleVariants(resolved),
        className,
      )}
      {...props}
    />
  );
}

type ToggleIconProps = Omit<React.ComponentProps<typeof ToggleIconPrimitive>, "className"> & {
  className?: string;
};

// Holds an icon beside the label, or alone, and hides it from screen readers. With `mirror` it
// flips in right-to-left text, for icons like align start or end.
function ToggleIcon({ className, ...props }: ToggleIconProps) {
  return (
    <ToggleIconPrimitive
      className={cn("inline-flex shrink-0 data-mirror:rtl:-scale-x-100", className)}
      {...props}
    />
  );
}

type ToggleGroupProps<T extends string = string> = Omit<
  React.ComponentProps<typeof ToggleGroupPrimitive<T>>,
  "className"
> &
  ToggleVariants & {
    className?: string;
  };

// Toggles that share one value, the pressed toggles' values in document order, with one tab stop
// and arrow keys between them. Give it an `aria-label` and each Toggle a `value`. One toggle stays
// pressed at a time unless `multiple`; `deselectable={false}` keeps the last one pressed.
// `orientation="vertical"` stacks the toggles and moves with Up and Down. Its `variant` and `size`
// pass to the toggles inside.
function ToggleGroup<T extends string = string>({
  className,
  variant,
  size,
  ...props
}: ToggleGroupProps<T>) {
  const context = React.useMemo(() => ({ variant, size }), [variant, size]);
  return (
    <ToggleGroupContext.Provider value={context}>
      <ToggleGroupPrimitive<T>
        className={cn(
          "flex w-fit items-center gap-1",
          "data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch",
          className,
        )}
        {...props}
      />
    </ToggleGroupContext.Provider>
  );
}

export {
  createToggleController,
  createToggleGroupController,
  type ToggleController,
  type ToggleGroupController,
  type ToggleGroupValueChangeReason,
  type TogglePressedChangeReason,
} from "@ui-sdk/react/toggle";
export type { ToggleGroupProps, ToggleIconProps, ToggleProps };
export { Toggle, ToggleGroup, ToggleIcon, toggleVariants };
