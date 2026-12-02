import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";
import { cn } from "#/lib/utils";

// A layout wrapper: it joins whatever it holds (buttons, inputs, input groups, separators) with
// child selectors, so children keep their own props and behavior. It adds no keyboard handling;
// for arrow-key navigation between items, use a toolbar instead.
const buttonGroupVariants = cva(
  ["flex w-fit items-stretch", "*:focus-visible:z-10 *:has-focus-visible:z-10"],
  {
    variants: {
      orientation: {
        horizontal: [
          "*:not-first:rounded-l-none *:not-first:border-l-0",
          "*:not-last:rounded-r-none",
        ],
        vertical: [
          "flex-col",
          "*:not-first:rounded-t-none *:not-first:border-t-0",
          "*:not-last:rounded-b-none",
        ],
      },
    },
    defaultVariants: {
      orientation: "horizontal",
    },
  },
);

type ButtonGroupProps = React.ComponentProps<"div"> & VariantProps<typeof buttonGroupVariants>;

function ButtonGroup({ className, orientation, ...props }: ButtonGroupProps) {
  return (
    <div
      role="group"
      data-orientation={orientation ?? "horizontal"}
      className={cn(buttonGroupVariants({ orientation }), className)}
      {...props}
    />
  );
}

export type { ButtonGroupProps };
export { ButtonGroup, buttonGroupVariants };
