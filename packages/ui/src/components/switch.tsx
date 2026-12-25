"use client";

import {
  Switch as SwitchPrimitive,
  SwitchThumb as SwitchThumbPrimitive,
} from "@ui-sdk/react/switch";
import type * as React from "react";
import { cn } from "#/lib/utils";

type SwitchProps = Omit<React.ComponentProps<typeof SwitchPrimitive>, "className"> & {
  className?: string;
  /** `md` suits most forms and settings; `sm` fits dense rows. */
  size?: "sm" | "md";
};

// A button with role="switch" and a hidden native input beside it, so it submits with its form
// under `name`. A Label names it by `htmlFor` or by wrapping it, and pressing the label toggles it.
// In a Field it takes the field's label, description, invalid and disabled state. Off, the track
// is input-colored; on, it fills with primary and the thumb slides to the end.
function Switch({ className, size = "md", children, ...props }: SwitchProps) {
  return (
    <SwitchPrimitive
      data-size={size}
      className={cn(
        "peer inline-flex shrink-0 items-center rounded-full border border-transparent bg-input p-px",
        "data-[size=md]:h-5 data-[size=md]:w-9 data-[size=sm]:h-4 data-[size=sm]:w-7",
        "outline-none transition duration-(--duration-normal) ease-out",
        "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
        "data-checked:bg-primary",
        "aria-invalid:border-destructive aria-invalid:focus-visible:border-destructive",
        "aria-invalid:focus-visible:ring-destructive/30",
        "data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      {children ?? (
        <SwitchThumbPrimitive
          className={cn(
            "pointer-events-none block rounded-full bg-background shadow-xs",
            "size-4 in-data-[size=sm]:size-3",
            "translate-x-0 data-checked:translate-x-4 in-data-[size=sm]:data-checked:translate-x-3",
            "transition duration-(--duration-normal) ease-out",
            "dark:bg-foreground dark:data-checked:bg-background",
          )}
        />
      )}
    </SwitchPrimitive>
  );
}

export type { SwitchProps };
export { Switch };
