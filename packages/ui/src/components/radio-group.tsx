"use client";

import {
  RadioGroup as RadioGroupPrimitive,
  RadioIndicator as RadioIndicatorPrimitive,
  Radio as RadioPrimitive,
} from "@ui-sdk/react/radio";
import type * as React from "react";
import { useFieldSetGroup } from "#/components/field";
import { cn } from "#/lib/utils";

type RadioGroupProps<T extends string = string> = Omit<
  React.ComponentProps<typeof RadioGroupPrimitive<T>>,
  "className"
> & {
  className?: string;
};

// Radios that share one value and submit it under one `name`. The group is one tab stop, and arrow
// keys move focus and check as they go, wrapping at the ends unless `loop` is false. In a Field or
// a FieldSet the group, not each radio, takes the field's name, label and state; in a FieldSet the
// legend names it and the set's description describes it. Stacks its radios; pass a className like
// `flex-row` to lay them out in a row.
function RadioGroup<T extends string = string>({ className, ...props }: RadioGroupProps<T>) {
  const labelling = useFieldSetGroup(props);
  return (
    <RadioGroupPrimitive
      className={cn("flex flex-col gap-3", className)}
      {...props}
      {...labelling}
    />
  );
}

type RadioGroupItemProps = Omit<React.ComponentProps<typeof RadioPrimitive>, "className"> & {
  className?: string;
};

// A button with role="radio" and a hidden native radio beside it, so the group submits with its
// form. Give each one a `value`. A Label names it by `htmlFor` or by wrapping it, and pressing the
// label checks it. In its own Field it takes that field's label, description and disabled state,
// and it turns destructive inside an invalid group or field. Checked, its border turns primary and
// a primary dot grows in.
function RadioGroupItem({ className, children, ...props }: RadioGroupItemProps) {
  return (
    <RadioPrimitive
      className={cn(
        "peer inline-flex size-4 shrink-0 items-center justify-center rounded-full border border-input bg-transparent text-primary shadow-xs dark:bg-input/30",
        "outline-none transition duration-(--duration-fast) ease-out",
        "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
        "data-checked:border-primary",
        "aria-invalid:border-destructive aria-invalid:focus-visible:border-destructive",
        "aria-invalid:focus-visible:ring-destructive/30",
        "aria-invalid:data-checked:border-destructive",
        "in-aria-invalid:border-destructive in-aria-invalid:focus-visible:border-destructive",
        "in-aria-invalid:focus-visible:ring-destructive/30",
        "in-aria-invalid:data-checked:border-destructive",
        "data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      {children ?? (
        <RadioIndicatorPrimitive
          className={cn(
            "block size-2 rounded-full bg-current",
            "transition duration-(--duration-fast) ease-out",
            "data-starting-style:scale-50 data-starting-style:opacity-0",
          )}
        />
      )}
    </RadioPrimitive>
  );
}

export type { RadioGroupItemProps, RadioGroupProps };
export { RadioGroup, RadioGroupItem };
