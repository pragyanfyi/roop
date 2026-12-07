"use client";

import { Label as LabelPrimitive } from "@ui-sdk/react/label";
import type * as React from "react";
import { cn } from "#/lib/utils";

type LabelProps = Omit<React.ComponentProps<typeof LabelPrimitive>, "className"> & {
  className?: string;
  /**
   * Dims the label as if its control were disabled. A label already dims for a control it wraps,
   * a `peer` control just before it, or a disabled field around it. Pass this when the label comes
   * before its control outside a Field, or use `<Field orientation="horizontal">`, which handles
   * label-first rows for you.
   */
  disabled?: boolean;
};

// A native <label> that names its control by `htmlFor` or by wrapping it, and pressing it focuses
// or toggles the control. It dims when its control is disabled: a wrapped control (`has-disabled`),
// a `peer` control just before it, or an enclosing `group` marked `data-disabled`, like a field.
// A label before its control outside a Field can't see it from CSS, so pass `disabled` to dim it,
// or use `<Field orientation="horizontal">`, which handles label-first rows automatically.
function Label({ className, disabled, ...props }: LabelProps) {
  return (
    <LabelPrimitive
      data-disabled={disabled ? "" : undefined}
      className={cn(
        "flex items-center gap-2 text-sm leading-none font-medium text-foreground select-none",
        "has-disabled:cursor-not-allowed has-disabled:opacity-50",
        "data-disabled:cursor-not-allowed data-disabled:opacity-50",
        "peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        "group-data-disabled:pointer-events-none group-data-disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

export type { LabelProps };
export { Label };
