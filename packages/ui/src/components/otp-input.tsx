"use client";

import {
  OTPInputGroup as OtpInputGroupPrimitive,
  OTPInput as OtpInputPrimitive,
  OTPInputSeparator as OtpInputSeparatorPrimitive,
  OTPInputSlot as OtpInputSlotPrimitive,
} from "@ui-sdk/react/otp-input";
import type * as React from "react";
import { cn } from "#/lib/utils";

type OtpInputProps = Omit<React.ComponentProps<typeof OtpInputPrimitive>, "className"> & {
  className?: string;
};

// One real input, laid invisibly over the slots, holds the code: it takes focus, typing, paste,
// autofill (`autocomplete="one-time-code"`) and form submission, and is what screen readers
// announce. The slots only draw it. Inside a Field it takes the field's label, description,
// invalid and disabled state, like Input.
function OtpInput({ className, ...props }: OtpInputProps) {
  return (
    <OtpInputPrimitive
      className={cn(
        "group/otp-input flex w-fit items-center gap-2",
        "data-disabled:cursor-not-allowed data-disabled:opacity-50",
        "data-disabled:*:cursor-not-allowed",
        className,
      )}
      {...props}
    />
  );
}

type OtpInputGroupProps = Omit<React.ComponentProps<typeof OtpInputGroupPrimitive>, "className"> & {
  className?: string;
};

// Joins a run of slots into one bordered box, rounded like an Input at its ends.
function OtpInputGroup({ className, ...props }: OtpInputGroupProps) {
  return <OtpInputGroupPrimitive className={cn("flex items-center", className)} {...props} />;
}

type OtpInputSlotProps = Omit<React.ComponentProps<typeof OtpInputSlotPrimitive>, "className"> & {
  className?: string;
};

// One character, sized like an Input is tall. The slot typing goes to gets Input's focus ring, and
// a caret while it's empty. Slots let clicks through to the input, so pressing one never blurs it.
function OtpInputSlot({ className, ...props }: OtpInputSlotProps) {
  return (
    <OtpInputSlotPrimitive
      className={cn(
        "pointer-events-none relative flex size-9 items-center justify-center",
        "border-y border-r border-input text-sm text-foreground shadow-xs dark:bg-input/30",
        "first:rounded-l-lg first:border-l last:rounded-r-lg",
        "transition duration-(--duration-normal) ease-out",
        "data-active:z-10 data-active:border-ring data-active:ring-3 data-active:ring-ring/50",
        "group-has-[input[aria-invalid=true]]/otp-input:border-destructive",
        "group-has-[input[aria-invalid=true]]/otp-input:data-active:border-destructive",
        "group-has-[input[aria-invalid=true]]/otp-input:data-active:ring-destructive/30",
        "data-fake-caret:after:h-4 data-fake-caret:after:w-px data-fake-caret:after:bg-foreground",
        "motion-safe:data-fake-caret:after:animate-pulse",
        className,
      )}
      {...props}
    />
  );
}

type OtpInputSeparatorProps = Omit<
  React.ComponentProps<typeof OtpInputSeparatorPrimitive>,
  "className"
> & {
  className?: string;
};

// Drawn between groups. Hidden from screen readers; shows a dash unless given children.
function OtpInputSeparator({ className, children, ...props }: OtpInputSeparatorProps) {
  return (
    <OtpInputSeparatorPrimitive
      className={cn(
        "pointer-events-none flex items-center text-muted-foreground",
        "[&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      {children ?? (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M5 12h14" strokeLinecap="round" />
        </svg>
      )}
    </OtpInputSeparatorPrimitive>
  );
}

export type { OtpInputGroupProps, OtpInputProps, OtpInputSeparatorProps, OtpInputSlotProps };
export { OtpInput, OtpInputGroup, OtpInputSeparator, OtpInputSlot };
