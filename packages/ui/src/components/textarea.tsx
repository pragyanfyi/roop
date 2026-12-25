"use client";

import { Textarea as TextareaPrimitive } from "@ui-sdk/react/textarea";
import type * as React from "react";
import { cn } from "#/lib/utils";

type TextareaProps = Omit<React.ComponentProps<typeof TextareaPrimitive>, "className"> & {
  className?: string;
};

// The multi-line sibling of Input: same border, radius, focus ring and invalid and disabled
// styles. It starts two lines tall. With `autoResize` it grows and shrinks with its text instead
// of being resized by hand; cap it with a `max-h-*` class and it scrolls past that.
function Textarea({ className, autoResize, ...props }: TextareaProps) {
  return (
    <TextareaPrimitive
      autoResize={autoResize}
      data-auto-resize={autoResize ? "" : undefined}
      className={cn(
        "min-h-16 w-full min-w-0 resize-y rounded-lg border border-input bg-transparent bg-clip-padding px-3 py-2 text-foreground",
        "text-base shadow-xs md:text-sm dark:bg-input/30",
        "outline-none transition duration-(--duration-normal) ease-out",
        "placeholder:text-muted-foreground",
        "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
        "aria-invalid:border-destructive aria-invalid:focus-visible:border-destructive",
        "aria-invalid:focus-visible:ring-destructive/30",
        "disabled:cursor-not-allowed disabled:opacity-50",
        "data-auto-resize:resize-none",
        className,
      )}
      {...props}
    />
  );
}

export type { TextareaProps };
export { Textarea };
