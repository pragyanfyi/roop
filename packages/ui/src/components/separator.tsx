"use client";

import { Separator as SeparatorPrimitive } from "@ui-sdk/react/separator";
import type * as React from "react";
import { cn } from "#/lib/utils";

type SeparatorProps = Omit<React.ComponentProps<typeof SeparatorPrimitive>, "className"> & {
  className?: string;
};

// Announced as a separator by default. Pass `decorative` when the surrounding content already
// shows the division, so screen readers skip the line.
function Separator({ className, ...props }: SeparatorProps) {
  return (
    <SeparatorPrimitive
      className={cn(
        "shrink-0 bg-border",
        "data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full",
        "data-[orientation=vertical]:w-px data-[orientation=vertical]:self-stretch",
        className,
      )}
      {...props}
    />
  );
}

export type { SeparatorProps };
export { Separator };
