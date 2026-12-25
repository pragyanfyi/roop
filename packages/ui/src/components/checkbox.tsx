"use client";

import {
  CheckboxGroup as CheckboxGroupPrimitive,
  CheckboxIndicator as CheckboxIndicatorPrimitive,
  Checkbox as CheckboxPrimitive,
} from "@ui-sdk/react/checkbox";
import type * as React from "react";
import { useFieldSetGroup } from "#/components/field";
import { cn } from "#/lib/utils";

type CheckboxProps = Omit<React.ComponentProps<typeof CheckboxPrimitive>, "className"> & {
  className?: string;
};

// A button with role="checkbox" and a hidden native input beside it, so it submits with its form
// under `name`. A Label names it by `htmlFor` or by wrapping it, and pressing the label toggles it.
// In a Field it takes the field's label, description, invalid and disabled state, and it turns
// destructive inside an invalid group or field. Checked and indeterminate fill it with primary;
// indeterminate shows a dash, and a press makes it checked.
function Checkbox({ className, children, ...props }: CheckboxProps) {
  return (
    <CheckboxPrimitive
      className={cn(
        "peer inline-flex size-4 shrink-0 items-center justify-center rounded-xs border border-input bg-transparent text-primary-foreground shadow-xs dark:bg-input/30",
        "outline-none transition duration-(--duration-fast) ease-out",
        "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
        "data-checked:border-primary data-checked:bg-primary",
        "data-indeterminate:border-primary data-indeterminate:bg-primary",
        "aria-invalid:border-destructive aria-invalid:focus-visible:border-destructive",
        "aria-invalid:focus-visible:ring-destructive/30",
        "aria-invalid:data-checked:border-destructive aria-invalid:data-indeterminate:border-destructive",
        "in-aria-invalid:border-destructive in-aria-invalid:focus-visible:border-destructive",
        "in-aria-invalid:focus-visible:ring-destructive/30",
        "in-aria-invalid:data-checked:border-destructive in-aria-invalid:data-indeterminate:border-destructive",
        "data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      {children ?? (
        <CheckboxIndicatorPrimitive
          className={cn(
            "flex items-center justify-center",
            "transition duration-(--duration-fast) ease-out",
            "data-starting-style:scale-50 data-starting-style:opacity-0",
          )}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            aria-hidden="true"
            className="size-3.5 in-data-indeterminate:hidden"
          >
            <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            aria-hidden="true"
            className="hidden size-3.5 in-data-indeterminate:block"
          >
            <path d="M5 12h14" strokeLinecap="round" />
          </svg>
        </CheckboxIndicatorPrimitive>
      )}
    </CheckboxPrimitive>
  );
}

type CheckboxGroupProps<T extends string = string> = Omit<
  React.ComponentProps<typeof CheckboxGroupPrimitive<T>>,
  "className"
> & {
  className?: string;
};

// Checkboxes that submit under one `name` and share a list of checked `value`s. Give each
// Checkbox a `value`. In a Field or a FieldSet the group, not each checkbox, takes the field's
// name, label and state; in a FieldSet the legend names it and the set's description describes it.
function CheckboxGroup<T extends string = string>({ className, ...props }: CheckboxGroupProps<T>) {
  const labelling = useFieldSetGroup(props);
  return (
    <CheckboxGroupPrimitive
      className={cn("flex flex-col gap-3", className)}
      {...props}
      {...labelling}
    />
  );
}

export type { CheckboxGroupProps, CheckboxProps };
export { Checkbox, CheckboxGroup };
