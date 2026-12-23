import type * as React from "react";
import { cn } from "#/lib/utils";

type SkeletonProps = React.ComponentProps<"div"> & {
  /** `circle` rounds the ends fully: a circle when it's square, like an avatar, or a pill. */
  shape?: "rectangle" | "circle";
};

// A pulsing placeholder for content that's still loading. It has no size of its own: give it the
// size of what it stands for with `className`, like `h-4 w-32` or `size-10`, so nothing moves when
// the content arrives. With reduced motion it stays still.
//
// A skeleton is only visual, so say that content is loading on the region it fills. Set
// `aria-busy` on the region until the content is there, and wrap the skeletons in an
// `aria-hidden` element. Not every screen reader announces `aria-busy`, so to have loading read
// out, keep a visually hidden `role="status"` outside the region and change its text, like
// "Loading profile" and then "Profile loaded".
function Skeleton({ className, shape = "rectangle", ...props }: SkeletonProps) {
  return (
    <div
      data-slot="skeleton"
      data-shape={shape}
      className={cn(
        "animate-pulse bg-muted motion-reduce:animate-none",
        shape === "circle" ? "rounded-full" : "rounded-md",
        className,
      )}
      {...props}
    />
  );
}

export type { SkeletonProps };
export { Skeleton };
