"use client";

import {
  InputClear as InputClearPrimitive,
  InputGroup as InputGroupPrimitive,
  Input as InputPrimitive,
} from "@ui-sdk/react/input";
import type * as React from "react";
import { cn } from "#/lib/utils";

type InputProps = Omit<React.ComponentProps<typeof InputPrimitive>, "className"> & {
  className?: string;
};

function Input({ className, ...props }: InputProps) {
  return (
    <InputPrimitive
      className={cn(
        "h-9 w-full min-w-0 rounded-lg border border-input bg-transparent bg-clip-padding px-3 text-foreground",
        // 16px on phones: iOS Safari zooms the page in on a field with smaller text.
        "text-base shadow-xs md:text-sm dark:bg-input/30",
        "outline-none transition duration-(--duration-normal) ease-out",
        "placeholder:text-muted-foreground",
        "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
        "aria-invalid:border-destructive aria-invalid:focus-visible:border-destructive",
        "aria-invalid:focus-visible:ring-destructive/30",
        "disabled:cursor-not-allowed disabled:opacity-50",
        "file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground",
        className,
      )}
      {...props}
    />
  );
}

type InputGroupProps = Omit<React.ComponentProps<typeof InputGroupPrimitive>, "className"> & {
  className?: string;
};

// The group draws the border and focus ring; the input inside drops its own. The ring follows
// the input only (`:has(input:focus-visible)`), so a focused clear button keeps its own ring.
function InputGroup({ className, ...props }: InputGroupProps) {
  return (
    <InputGroupPrimitive
      className={cn(
        "flex h-9 w-full min-w-0 items-center gap-2 rounded-lg border border-input bg-clip-padding px-3 text-muted-foreground",
        "text-base shadow-xs md:text-sm dark:bg-input/30",
        "transition duration-(--duration-normal) ease-out",
        "has-[input:focus-visible]:border-ring has-[input:focus-visible]:ring-3 has-[input:focus-visible]:ring-ring/50",
        "has-[input[aria-invalid=true]]:border-destructive",
        "has-[input[aria-invalid=true]:focus-visible]:border-destructive",
        "has-[input[aria-invalid=true]:focus-visible]:ring-destructive/30",
        "data-disabled:cursor-not-allowed data-disabled:opacity-50",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        "**:data-[slot=input]:h-full **:data-[slot=input]:flex-1 **:data-[slot=input]:rounded-none",
        "**:data-[slot=input]:border-0 **:data-[slot=input]:px-0 **:data-[slot=input]:ring-0",
        "**:data-[slot=input]:bg-transparent **:data-[slot=input]:shadow-none",
        className,
      )}
      {...props}
    />
  );
}

type InputClearProps = Omit<React.ComponentProps<typeof InputClearPrimitive>, "className"> & {
  className?: string;
};

// Renders only while the input has text. Pressing it, or Escape in the input, empties the field.
function InputClear({ className, children, ...props }: InputClearProps) {
  return (
    <InputClearPrimitive
      aria-label="Clear"
      className={cn(
        "-mr-1.5 inline-flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground",
        "outline-none transition duration-(--duration-fast) ease-out",
        "hover:bg-accent hover:text-accent-foreground",
        "focus-visible:outline-1 focus-visible:outline-solid focus-visible:outline-ring focus-visible:ring-3 focus-visible:ring-ring/50",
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
          aria-hidden="true"
        >
          <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </InputClearPrimitive>
  );
}

export type { InputClearProps, InputGroupProps, InputProps };
export { Input, InputClear, InputGroup };
