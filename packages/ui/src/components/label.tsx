"use client";

import { Label as LabelPrimitive } from "@ui-sdk/react/label";
import type * as React from "react";
import { cn } from "#/lib/utils";

type LabelProps = Omit<React.ComponentProps<typeof LabelPrimitive>, "className"> & {
  className?: string;
};

// A native <label> that names its control by `htmlFor` or by wrapping it, and pressing it focuses
// or toggles the control. It dims when its control is disabled: a wrapped control (`has-disabled`),
// a `peer` control just before it, or an enclosing `group` marked `data-disabled`, like a field.
function Label({ className, ...props }: LabelProps) {
  return (
    <LabelPrimitive
      className={cn(
        "flex items-center gap-2 text-sm leading-none font-medium text-foreground select-none",
        "has-disabled:cursor-not-allowed has-disabled:opacity-50",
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
