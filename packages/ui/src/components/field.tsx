"use client";

import {
  FieldDescription as FieldDescriptionPrimitive,
  FieldError as FieldErrorPrimitive,
  FieldGroup as FieldGroupPrimitive,
  FieldLabel as FieldLabelPrimitive,
  FieldLegend as FieldLegendPrimitive,
  Field as FieldPrimitive,
  FieldSet as FieldSetPrimitive,
} from "@ui-sdk/react/field";
import type * as React from "react";
import { Label } from "#/components/label";
import { cn } from "#/lib/utils";

type FieldProps = Omit<React.ComponentProps<typeof FieldPrimitive>, "className"> & {
  className?: string;
  /**
   * `vertical` stacks the label above the control. `horizontal` puts a small control like a
   * Checkbox first with its label beside it, and moves the description and error to lines below,
   * indented to line up with the label beside a `size-4` control.
   */
  orientation?: "vertical" | "horizontal";
};

// Ties a control to its label, description and error. roop controls like Input join the field on
// their own: they take its id, name and disabled state, and get `aria-labelledby`,
// `aria-describedby` and `aria-invalid`. The root is the `group` Label dims from when disabled.
function Field({ className, orientation = "vertical", ...props }: FieldProps) {
  return (
    <FieldPrimitive
      data-orientation={orientation}
      className={cn(
        "group flex w-full flex-col gap-2",
        "data-[orientation=horizontal]:flex-row data-[orientation=horizontal]:flex-wrap",
        "data-[orientation=horizontal]:items-center data-[orientation=horizontal]:gap-x-2",
        className,
      )}
      {...props}
    />
  );
}

type FieldLabelProps = Omit<React.ComponentProps<typeof FieldLabelPrimitive>, "className"> & {
  className?: string;
};

// Renders roop's Label, so it looks and dims like one, and turns destructive with its field.
function FieldLabel({ className, ...props }: FieldLabelProps) {
  return (
    <FieldLabelPrimitive
      render={<Label />}
      className={cn("w-fit group-data-invalid:text-destructive", className)}
      {...props}
    />
  );
}

type FieldDescriptionProps = Omit<
  React.ComponentProps<typeof FieldDescriptionPrimitive>,
  "className"
> & {
  className?: string;
};

// Describes its Field, or, right inside a FieldSet, the whole set.
function FieldDescription({ className, ...props }: FieldDescriptionProps) {
  return (
    <FieldDescriptionPrimitive
      className={cn(
        "text-sm leading-normal font-normal text-muted-foreground",
        "group-data-[orientation=horizontal]:basis-full group-data-[orientation=horizontal]:pl-6",
        "data-disabled:opacity-50",
        "[&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-foreground",
        className,
      )}
      {...props}
    />
  );
}

type FieldErrorProps = Omit<React.ComponentProps<typeof FieldErrorPrimitive>, "className"> & {
  className?: string;
};

// Shows only while its field is invalid. Without children it shows the browser's message.
function FieldError({ className, ...props }: FieldErrorProps) {
  return (
    <FieldErrorPrimitive
      className={cn(
        "text-sm font-normal text-destructive",
        "group-data-[orientation=horizontal]:basis-full group-data-[orientation=horizontal]:pl-6",
        className,
      )}
      {...props}
    />
  );
}

type FieldSetProps = Omit<React.ComponentProps<typeof FieldSetPrimitive>, "className"> & {
  className?: string;
};

// A native <fieldset>: `disabled` disables every control inside and dims every field.
function FieldSet({ className, ...props }: FieldSetProps) {
  return <FieldSetPrimitive className={cn("flex min-w-0 flex-col gap-6", className)} {...props} />;
}

type FieldLegendProps = Omit<React.ComponentProps<typeof FieldLegendPrimitive>, "className"> & {
  className?: string;
  /** `legend` titles a section; `label` sizes it like a field label, for a group of options. */
  variant?: "legend" | "label";
};

// Names its FieldSet. Keep it the set's first child.
function FieldLegend({ className, variant = "legend", ...props }: FieldLegendProps) {
  return (
    <FieldLegendPrimitive
      data-variant={variant}
      className={cn(
        "mb-3 font-medium text-foreground",
        "data-[variant=legend]:text-base data-[variant=label]:text-sm",
        "data-disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

type FieldGroupProps = Omit<React.ComponentProps<typeof FieldGroupPrimitive>, "className"> & {
  className?: string;
};

// Stacks fields. It has no role; a FieldSet is what names and disables a group.
function FieldGroup({ className, ...props }: FieldGroupProps) {
  return <FieldGroupPrimitive className={cn("flex w-full flex-col gap-6", className)} {...props} />;
}

export type {
  FieldDescriptionProps,
  FieldErrorProps,
  FieldGroupProps,
  FieldLabelProps,
  FieldLegendProps,
  FieldProps,
  FieldSetProps,
};
export { Field, FieldDescription, FieldError, FieldGroup, FieldLabel, FieldLegend, FieldSet };
