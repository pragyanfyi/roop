import type * as React from "react";
import { cn } from "#/lib/utils";

type SpinnerProps = React.ComponentProps<"svg">;

// A turning arc that says something is loading. It takes the text color around it, and
// `className` sizes it: `size-6`. With reduced motion it stops turning and fades in and out in
// place instead, so it still reads as loading without anything moving.
//
// On its own it's a status named "Loading". Pass `aria-label` to name what's loading. Beside text
// that already says so, like a pending Button's "Saving…", pass `aria-hidden="true"`: the text is
// enough, and without it screen readers would hear both ("Loading Saving…").
function Spinner({ className, ...props }: SpinnerProps) {
  return (
    <svg
      data-slot="spinner"
      role="status"
      aria-label="Loading"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("size-4 shrink-0 animate-spin motion-reduce:animate-pulse", className)}
      {...props}
    >
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    </svg>
  );
}

export type { SpinnerProps };
export { Spinner };
