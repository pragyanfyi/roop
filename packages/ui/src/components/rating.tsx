"use client";

import {
  RatingItem as RatingItemPrimitive,
  type RatingItemState,
  Rating as RatingPrimitive,
} from "@ui-sdk/react/rating";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { useFieldSetGroup } from "#/components/field";
import { cn } from "#/lib/utils";

const ratingItemVariants = cva(
  [
    "relative inline-flex shrink-0 rounded-xs outline-none [&_[role=radio]]:outline-none",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:fill-current",
    "has-focus-visible:outline-1 has-focus-visible:outline-solid has-focus-visible:outline-ring has-focus-visible:ring-3 has-focus-visible:ring-ring/50",
    "in-aria-invalid:has-focus-visible:outline-destructive in-aria-invalid:has-focus-visible:ring-destructive/30",
  ],
  {
    variants: {
      size: {
        sm: "size-4 [&_svg]:size-4",
        md: "size-5 [&_svg]:size-5",
        lg: "size-6 [&_svg]:size-6",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

type RatingSize = NonNullable<VariantProps<typeof ratingItemVariants>["size"]>;

const RatingSizeContext = React.createContext<RatingSize>("md");

type RatingProps = Omit<React.ComponentProps<typeof RatingPrimitive>, "className"> & {
  className?: string;
  /** How big each star is. */
  size?: RatingSize;
};

// A score picked from a row of stars. Each star, or each half star with `step={0.5}`, is a radio:
// the rating is one tab stop, arrow keys change the score (stopping at the ends unless `loop` is
// set), and a hidden native radio submits it under `name`. While a pointer moves over the stars they preview the score under it.
// `readOnly` shows any score, like an average of 4.2, as one image named by `getValueLabel`. In a
// Field or a FieldSet the rating takes the field's name, label, description, invalid and disabled
// state, and its stars turn destructive while it's invalid. Renders its children once per star,
// a RatingItem with a star by default; pass your own RatingItem to change the icon.
function Rating({ className, size = "md", children, ...props }: RatingProps) {
  const labelling = useFieldSetGroup(props);
  return (
    <RatingSizeContext.Provider value={size}>
      <RatingPrimitive
        className={cn(
          "inline-flex w-fit items-center gap-0.5",
          "data-disabled:cursor-not-allowed data-disabled:opacity-50",
          className,
        )}
        {...props}
        {...labelling}
      >
        {children ?? <RatingItem />}
      </RatingPrimitive>
    </RatingSizeContext.Provider>
  );
}

type RatingItemProps = Omit<
  React.ComponentProps<typeof RatingItemPrimitive>,
  "className" | "children"
> & {
  className?: string;
  /**
   * The icon, a star by default. It's drawn twice: once empty and once filled with primary up to
   * the score, so a half star fills halfway. Pass a function to draw it from the star's state.
   */
  children?: React.ReactNode | ((state: RatingItemState) => React.ReactNode);
};

// One star. Its icon fills with primary as far as the score, or the pointer's preview, covers it,
// over a faint empty copy. The radios that pick its score sit over the icon, so the icon needs no
// events. Shows the focus ring while one of its radios has keyboard focus.
function RatingItem({ className, children, ...props }: RatingItemProps) {
  const size = React.useContext(RatingSizeContext);
  return (
    <RatingItemPrimitive className={cn(ratingItemVariants({ size }), className)} {...props}>
      {(state) => {
        const icon = (typeof children === "function" ? children(state) : children) ?? <StarIcon />;
        return (
          <>
            <span
              aria-hidden="true"
              className={cn(
                "inline-flex text-muted-foreground/30",
                "in-aria-invalid:text-destructive/30",
              )}
            >
              {icon}
            </span>
            <span
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute inset-y-0 start-0 inline-flex rating-fill overflow-hidden text-primary",
                "transition-colors duration-(--duration-fast) ease-out",
                "in-aria-invalid:text-destructive",
              )}
            >
              {icon}
            </span>
          </>
        );
      }}
    </RatingItemPrimitive>
  );
}

function StarIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
    </svg>
  );
}

export type { RatingItemProps, RatingProps };
export { Rating, RatingItem };
