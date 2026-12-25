"use client";

import { Button as ButtonPrimitive } from "@ui-sdk/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";
import { cn } from "#/lib/utils";

const buttonVariants = cva(
  [
    "inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap text-sm font-medium",
    "rounded-lg border border-transparent outline-none select-none",
    "transition duration-(--duration-normal) ease-out",
    "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
    "active:scale-98",
    "data-disabled:cursor-not-allowed data-disabled:opacity-50 data-disabled:active:scale-100",
    "data-pending:cursor-progress",
    "disabled:cursor-not-allowed disabled:opacity-50",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  ],
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow-raised hover:bg-primary/90",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        outline: [
          "border-input bg-background bg-clip-padding text-foreground shadow-xs",
          "hover:bg-accent aria-expanded:bg-accent",
          "dark:bg-input/30 dark:hover:bg-input/50 dark:aria-expanded:bg-input/50",
        ],
        ghost: "bg-transparent text-foreground hover:bg-accent aria-expanded:bg-accent",
        destructive:
          "bg-destructive text-destructive-foreground shadow-raised-destructive hover:bg-destructive/90",
        "destructive-outline": [
          "border-input bg-background bg-clip-padding text-destructive shadow-xs dark:bg-input/30",
          "hover:border-destructive/30 hover:bg-destructive/5",
          "aria-expanded:border-destructive/30 aria-expanded:bg-destructive/5",
          "dark:hover:bg-destructive/10 dark:aria-expanded:bg-destructive/10",
          "focus-visible:border-destructive/40 focus-visible:ring-destructive/20",
          "dark:focus-visible:ring-destructive/40",
        ],
        link: "rounded-sm text-foreground underline-offset-4 hover:underline active:scale-100",
      },
      size: {
        xs: "h-6 gap-1 rounded-md px-2 text-xs [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 px-2.5",
        md: "h-9 px-3",
        lg: "h-10 px-4",
        icon: "size-9",
        "icon-xs": "size-6 rounded-md [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-8",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  },
);

type ButtonProps = Omit<React.ComponentProps<typeof ButtonPrimitive>, "className"> &
  VariantProps<typeof buttonVariants> & {
    className?: string;
  };

function Button({ className, variant, size, ...props }: ButtonProps) {
  return (
    <ButtonPrimitive className={cn(buttonVariants({ variant, size }), className)} {...props} />
  );
}

export type { ButtonProps };
export { Button, buttonVariants };
