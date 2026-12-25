"use client";

import {
  StepperDescription as StepperDescriptionPrimitive,
  StepperIndicator as StepperIndicatorPrimitive,
  StepperItem as StepperItemPrimitive,
  StepperList as StepperListPrimitive,
  StepperNext as StepperNextPrimitive,
  StepperPanel as StepperPanelPrimitive,
  StepperPrevious as StepperPreviousPrimitive,
  Stepper as StepperPrimitive,
  StepperSeparator as StepperSeparatorPrimitive,
  StepperTitle as StepperTitlePrimitive,
  StepperTrigger as StepperTriggerPrimitive,
} from "@ui-sdk/react/stepper";
import type { VariantProps } from "class-variance-authority";
import type * as React from "react";
import { buttonVariants } from "#/components/button";
import { cn } from "#/lib/utils";

type ButtonVariant = VariantProps<typeof buttonVariants>["variant"];
type ButtonSize = VariantProps<typeof buttonVariants>["size"];

type StepperProps<A extends string = string> = Omit<
  React.ComponentProps<typeof StepperPrimitive<A>>,
  "className"
> & {
  className?: string;
};

// Steps a person takes in order, like a checkout or a setup wizard: a `group`, named with
// `aria-label`, around a StepperList, the current step's StepperPanel and StepperPrevious and
// StepperNext. It's uncontrolled with `defaultValue` (the first step by default), or controlled
// with `value` and `onValueChange`, whose details carry the reason and can `cancel()` the change,
// like while a step's fields are invalid. It's `linear` by default: people go back to any step and
// forward one at a time, or past steps marked `completed`; `linear={false}` reaches any step. A
// `controller`, from `createStepperController()`, moves it from anywhere.
//
// Horizontal by default, the steps spread across the row with their titles under them. With
// `orientation="vertical"` the steps run down a column and Up and Down move between them; from the
// `sm` breakpoint the list sits beside the rest, so wrap the panels and buttons in one element.
function Stepper<A extends string = string>({ className, ...props }: StepperProps<A>) {
  return (
    <StepperPrimitive<A>
      className={cn(
        "flex w-full flex-col gap-6",
        "data-[orientation=vertical]:sm:flex-row data-[orientation=vertical]:sm:gap-10",
        className,
      )}
      {...props}
    />
  );
}

type StepperListProps = Omit<React.ComponentProps<typeof StepperListPrimitive>, "className"> & {
  className?: string;
};

// The steps, as an ordered list. Across, each step takes an equal share of the row; down, they
// stack and the list keeps its own width.
function StepperList({ className, ...props }: StepperListProps) {
  return (
    <StepperListPrimitive
      className={cn(
        "flex w-full items-start",
        "data-[orientation=vertical]:flex-col data-[orientation=vertical]:sm:w-auto data-[orientation=vertical]:sm:shrink-0",
        className,
      )}
      {...props}
    />
  );
}

type StepperItemProps = Omit<React.ComponentProps<typeof StepperItemPrimitive>, "className"> & {
  className?: string;
  /** Marks the step as having a problem, like a declined card: it turns destructive. */
  invalid?: boolean;
};

// One step, named by its `value`. Put a StepperTrigger with its StepperIndicator, a StepperTitle,
// an optional StepperDescription and, on every step but the last, a StepperSeparator inside it.
// `completed` marks a later step as done, so a linear stepper can jump past it, and `disabled`
// keeps it out of reach. `invalid` turns the step destructive and swaps its indicator for an alert
// mark; say what's wrong in its StepperDescription, which screen readers read with the step.
function StepperItem({ className, invalid, ...props }: StepperItemProps) {
  return (
    <StepperItemPrimitive
      data-invalid={invalid ? "" : undefined}
      className={cn(
        "group/step relative flex min-w-0 flex-1 flex-col items-center gap-1 px-1 text-center",
        "data-[orientation=vertical]:w-full data-[orientation=vertical]:flex-none data-[orientation=vertical]:items-start data-[orientation=vertical]:px-0",
        "data-[orientation=vertical]:ps-12 data-[orientation=vertical]:pb-8 data-[orientation=vertical]:text-start",
        "data-[orientation=vertical]:last:pb-0",
        className,
      )}
      {...props}
    />
  );
}

type StepperTriggerProps = Omit<
  React.ComponentProps<typeof StepperTriggerPrimitive>,
  "className"
> & {
  className?: string;
};

// The button that makes its step current, around the StepperIndicator. Its hit area covers the
// whole step, title and description included. The steps share one tab stop: arrow keys move
// between them, and a step out of reach says it's disabled and stays focusable.
function StepperTrigger({ className, ...props }: StepperTriggerProps) {
  return (
    <StepperTriggerPrimitive
      className={cn(
        "mb-1 shrink-0 cursor-pointer rounded-full outline-none",
        "after:absolute after:inset-0",
        "focus-visible:outline-1 focus-visible:outline-solid focus-visible:outline-ring focus-visible:ring-3 focus-visible:ring-ring/50",
        "data-[orientation=vertical]:absolute data-[orientation=vertical]:start-0 data-[orientation=vertical]:top-0 data-[orientation=vertical]:mb-0",
        "data-disabled:cursor-not-allowed",
        className,
      )}
      {...props}
    />
  );
}

type StepperIndicatorProps = Omit<
  React.ComponentProps<typeof StepperIndicatorPrimitive>,
  "className" | "children"
> & {
  className?: string;
  /** The step's number or icon, shown until the step is done or invalid. */
  children?: React.ReactNode;
};

// The circle that marks its step, around its number or icon. It's outlined while the step is ahead,
// outlined in primary while it's current and filled with primary and a check once it's done. An
// invalid step fills it with destructive and an alert mark, and a step out of reach dims it.
function StepperIndicator({ className, children, ...props }: StepperIndicatorProps) {
  return (
    <StepperIndicatorPrimitive
      className={cn(
        "flex size-8 items-center justify-center rounded-full border-2 text-sm font-medium",
        "transition duration-(--duration-normal) ease-out",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        "border-border bg-background text-muted-foreground",
        "data-current:border-primary data-current:text-foreground",
        "data-complete:border-primary data-complete:bg-primary data-complete:text-primary-foreground",
        "group-data-invalid/step:border-destructive group-data-invalid/step:bg-destructive group-data-invalid/step:text-destructive-foreground",
        "group-hover/step:not-data-disabled:not-data-current:border-primary",
        "data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <span className="contents group-data-invalid/step:hidden in-data-complete:hidden">
        {children}
      </span>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="hidden in-data-complete:block group-data-invalid/step:hidden"
      >
        <path d="M20 6 9 17l-5-5" />
      </svg>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        aria-hidden="true"
        className="hidden group-data-invalid/step:block"
      >
        <path d="M12 7v6" />
        <path d="M12 17h.01" />
      </svg>
    </StepperIndicatorPrimitive>
  );
}

type StepperTitleProps = Omit<React.ComponentProps<typeof StepperTitlePrimitive>, "className"> & {
  className?: string;
};

// What the step is. It names its trigger. Muted while the step is ahead, destructive while invalid.
function StepperTitle({ className, ...props }: StepperTitleProps) {
  return (
    <StepperTitlePrimitive
      className={cn(
        "max-w-full text-sm leading-snug font-medium wrap-break-word hyphens-auto text-foreground",
        "data-upcoming:text-muted-foreground group-data-invalid/step:text-destructive",
        "data-[orientation=vertical]:pt-1.5",
        "data-disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

type StepperDescriptionProps = Omit<
  React.ComponentProps<typeof StepperDescriptionPrimitive>,
  "className"
> & {
  className?: string;
};

// More about the step, in a smaller muted line under its title. It describes its trigger, so put
// what's wrong with an invalid step here.
function StepperDescription({ className, ...props }: StepperDescriptionProps) {
  return (
    <StepperDescriptionPrimitive
      className={cn(
        "max-w-full text-xs wrap-break-word hyphens-auto text-muted-foreground group-data-invalid/step:text-destructive",
        "data-disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

type StepperSeparatorProps = Omit<
  React.ComponentProps<typeof StepperSeparatorPrimitive>,
  "className"
> & {
  className?: string;
};

// The line from its step to the next, primary once the step is done. Across, it runs from this
// step's indicator to the next one's; down, it runs under the indicator to the next step. Leave it
// off the last step.
function StepperSeparator({ className, ...props }: StepperSeparatorProps) {
  return (
    <StepperSeparatorPrimitive
      className={cn(
        "pointer-events-none absolute bg-border bg-clip-content transition-colors duration-(--duration-normal) ease-out",
        "data-complete:bg-primary",
        "data-[orientation=horizontal]:start-1/2 data-[orientation=horizontal]:top-3.75 data-[orientation=horizontal]:h-0.5 data-[orientation=horizontal]:w-full data-[orientation=horizontal]:px-6",
        "data-[orientation=vertical]:start-3.75 data-[orientation=vertical]:top-8 data-[orientation=vertical]:bottom-0 data-[orientation=vertical]:w-0.5 data-[orientation=vertical]:py-1.5",
        className,
      )}
      {...props}
    />
  );
}

type StepperPanelProps = Omit<React.ComponentProps<typeof StepperPanelPrimitive>, "className"> & {
  className?: string;
};

// The content of the step its `value` names, in the page while that step is current and labelled
// by the step's title. Set `keepMounted` to keep it in the page, hidden, so what people typed in it
// stays.
function StepperPanel({ className, ...props }: StepperPanelProps) {
  return <StepperPanelPrimitive className={cn("min-w-0 text-sm", className)} {...props} />;
}

type StepperStepProps = Omit<
  React.ComponentProps<typeof StepperNextPrimitive>,
  "className" | "children"
> & {
  className?: string;
  children?: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
};

// Moves to the previous enabled step, drawn as an outline Button reading "Back". `variant` and
// `size` take Button's. At the first step it dims and says it's disabled.
function StepperPrevious({
  className,
  variant = "outline",
  size = "md",
  children,
  ...props
}: StepperStepProps) {
  return (
    <StepperPreviousPrimitive
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    >
      {children ?? "Back"}
    </StepperPreviousPrimitive>
  );
}

// Moves to the next enabled step, drawn as a default Button reading "Next". `variant` and `size`
// take Button's. At the last step it dims and says it's disabled; render your own Button to finish
// there, reading `hasNext` from the Stepper's children function.
function StepperNext({
  className,
  variant = "default",
  size = "md",
  children,
  ...props
}: StepperStepProps) {
  return (
    <StepperNextPrimitive className={cn(buttonVariants({ variant, size }), className)} {...props}>
      {children ?? "Next"}
    </StepperNextPrimitive>
  );
}

export {
  createStepperController,
  type StepperChangeOptions,
  type StepperController,
  type StepperOrientation,
  type StepperState,
  type StepperStatus,
  type StepperValueChangeReason,
} from "@ui-sdk/react/stepper";
export type {
  StepperDescriptionProps,
  StepperIndicatorProps,
  StepperItemProps,
  StepperListProps,
  StepperPanelProps,
  StepperProps,
  StepperSeparatorProps,
  StepperStepProps,
  StepperTitleProps,
  StepperTriggerProps,
};
export {
  Stepper,
  StepperDescription,
  StepperIndicator,
  StepperItem,
  StepperList,
  StepperNext,
  StepperPanel,
  StepperPrevious,
  StepperSeparator,
  StepperTitle,
  StepperTrigger,
};
