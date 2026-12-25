"use client";

import {
  NumberInputControl as NumberInputControlPrimitive,
  NumberInputDecrement as NumberInputDecrementPrimitive,
  NumberInputGroup as NumberInputGroupPrimitive,
  NumberInputIncrement as NumberInputIncrementPrimitive,
  NumberInput as NumberInputPrimitive,
} from "@ui-sdk/react/number-input";
import type * as React from "react";
import { buttonVariants } from "#/components/button";
import { cn } from "#/lib/utils";

type NumberInputProps = Omit<React.ComponentProps<typeof NumberInputPrimitive>, "className"> & {
  className?: string;
};

// Holds the value, and submits it as a plain number (`1234.5`, never formatted). Inside a Field it
// takes the field's id, name and disabled state, and its control gets the label, description and
// `aria-invalid`.
function NumberInput({ className, ...props }: NumberInputProps) {
  return <NumberInputPrimitive className={cn("w-full min-w-0", className)} {...props} />;
}

type NumberInputGroupProps = Omit<
  React.ComponentProps<typeof NumberInputGroupPrimitive>,
  "className"
> & {
  className?: string;
};

// The bordered box, like InputGroup: it draws the border and the focus ring for the control
// inside. Disabled, it fades its border; the control and buttons fade themselves, so nothing fades
// twice.
function NumberInputGroup({ className, ...props }: NumberInputGroupProps) {
  return (
    <NumberInputGroupPrimitive
      className={cn(
        "flex h-9 w-full min-w-0 items-center gap-1 rounded-lg border border-input bg-clip-padding px-1",
        "text-base shadow-xs md:text-sm dark:bg-input/30",
        "transition duration-(--duration-normal) ease-out",
        "has-[input:focus-visible]:border-ring has-[input:focus-visible]:ring-3 has-[input:focus-visible]:ring-ring/50",
        "has-[input[aria-invalid=true]]:border-destructive",
        "has-[input[aria-invalid=true]:focus-visible]:border-destructive",
        "has-[input[aria-invalid=true]:focus-visible]:ring-destructive/30",
        "data-disabled:cursor-not-allowed data-disabled:border-input/50",
        className,
      )}
      {...props}
    />
  );
}

type NumberInputControlProps = Omit<
  React.ComponentProps<typeof NumberInputControlPrimitive>,
  "className"
> & {
  className?: string;
};

// The text field. It shows the formatted value and takes typing; Enter or leaving it parses,
// clamps and snaps what was typed. Its text centers between the buttons, and starts at the edge
// when it comes first.
function NumberInputControl({ className, ...props }: NumberInputControlProps) {
  return (
    <NumberInputControlPrimitive
      className={cn(
        "h-full w-full min-w-0 flex-1 bg-transparent px-2 text-center text-foreground tabular-nums",
        "outline-none first:text-start",
        "placeholder:text-muted-foreground",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

const stepperClasses = cn(
  buttonVariants({ variant: "ghost", size: "icon" }),
  "size-7 rounded-md text-muted-foreground hover:text-foreground",
);

type NumberInputDecrementProps = Omit<
  React.ComponentProps<typeof NumberInputDecrementPrimitive>,
  "className"
> & {
  className?: string;
};

// A ghost icon Button. Steps down once, then repeats while held; Shift steps by `largeStep`. It
// stays out of the tab order (the arrow keys do the same) and disables at `min`.
function NumberInputDecrement({ className, children, ...props }: NumberInputDecrementProps) {
  return (
    <NumberInputDecrementPrimitive
      aria-label="Decrease"
      className={cn(stepperClasses, className)}
      {...props}
    >
      {children ?? (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M5 12h14" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </NumberInputDecrementPrimitive>
  );
}

type NumberInputIncrementProps = Omit<
  React.ComponentProps<typeof NumberInputIncrementPrimitive>,
  "className"
> & {
  className?: string;
};

// A ghost icon Button. Steps up once, then repeats while held; Shift steps by `largeStep`. It stays
// out of the tab order (the arrow keys do the same) and disables at `max`.
function NumberInputIncrement({ className, children, ...props }: NumberInputIncrementProps) {
  return (
    <NumberInputIncrementPrimitive
      aria-label="Increase"
      className={cn(stepperClasses, className)}
      {...props}
    >
      {children ?? (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M5 12h14M12 5v14" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </NumberInputIncrementPrimitive>
  );
}

export type {
  NumberInputControlProps,
  NumberInputDecrementProps,
  NumberInputGroupProps,
  NumberInputIncrementProps,
  NumberInputProps,
};
export {
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
};
