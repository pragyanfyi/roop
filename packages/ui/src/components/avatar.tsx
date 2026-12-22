"use client";

import {
  AvatarFallback as AvatarFallbackPrimitive,
  AvatarImage as AvatarImagePrimitive,
  Avatar as AvatarPrimitive,
} from "@ui-sdk/react/avatar";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "#/lib/utils";

// The box's size, the fallback's text and icon sizes, and its corners. A square avatar rounds less
// when it's small, so its corners keep the same look at every size.
const avatarVariants = cva(
  [
    "relative inline-flex shrink-0 overflow-hidden align-middle select-none",
    "font-sans font-medium",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0",
  ],
  {
    variants: {
      size: {
        sm: "size-6 text-xs [&_svg:not([class*='size-'])]:size-3.5",
        md: "size-8 text-sm [&_svg:not([class*='size-'])]:size-4",
        lg: "size-10 text-base [&_svg:not([class*='size-'])]:size-5",
      },
      shape: {
        circle: "rounded-full",
        square: "",
      },
    },
    compoundVariants: [
      { shape: "square", size: "sm", className: "rounded-sm" },
      { shape: "square", size: "md", className: "rounded-md" },
      { shape: "square", size: "lg", className: "rounded-lg" },
    ],
    defaultVariants: {
      size: "md",
      shape: "circle",
    },
  },
);

type AvatarVariants = VariantProps<typeof avatarVariants>;

// An AvatarGroup hands its size and shape to the avatars inside, so they match.
const AvatarGroupContext = React.createContext<AvatarVariants>({});

function useAvatarVariants({ size, shape }: AvatarVariants) {
  const group = React.useContext(AvatarGroupContext);
  return { size: size ?? group.size, shape: shape ?? group.shape };
}

type AvatarProps = Omit<React.ComponentProps<typeof AvatarPrimitive>, "className"> &
  AvatarVariants & {
    className?: string;
  };

// A person's or a team's picture, with initials or an icon in its place while the image loads or
// if it fails. Put an AvatarImage and an AvatarFallback inside. `size` is `sm`, `md` (the default)
// or `lg`; `shape` is `circle` (the default) or `square`. Its state shows as `data-loading-status`
// (`idle`, `loading`, `loaded` or `error`), and `onLoadingStatusChange` reports it. Inside an
// AvatarGroup it takes the group's size and shape unless it sets its own.
function Avatar({ className, size, shape, ...props }: AvatarProps) {
  const variants = useAvatarVariants({ size, shape });
  return <AvatarPrimitive className={cn(avatarVariants(variants), className)} {...props} />;
}

type AvatarImageProps = Omit<React.ComponentProps<typeof AvatarImagePrimitive>, "className"> & {
  className?: string;
};

// The picture, a real `img` that fills the avatar and is cropped to it. It stays hidden until it
// loads, then covers the fallback. Give it `alt` text, or an empty `alt` when a name beside the
// avatar already says who it is.
function AvatarImage({ className, ...props }: AvatarImageProps) {
  return (
    <AvatarImagePrimitive
      className={cn("aspect-square size-full object-cover", className)}
      {...props}
    />
  );
}

type AvatarFallbackProps = Omit<
  React.ComponentProps<typeof AvatarFallbackPrimitive>,
  "className"
> & {
  className?: string;
};

// What shows in the image's place: initials, an icon, or a person icon when it has no children,
// on a muted background. It shows while the image loads and stays if it fails. Pass `delay`, in
// milliseconds, to wait before showing it, so a fast image doesn't flash the initials first. Add
// the person's name as visually hidden text when it only shows initials.
function AvatarFallback({ className, children, ...props }: AvatarFallbackProps) {
  return (
    <AvatarFallbackPrimitive
      className={cn(
        "flex size-full items-center justify-center bg-muted text-muted-foreground",
        className,
      )}
      {...props}
    >
      {children ?? <UserIcon />}
    </AvatarFallbackPrimitive>
  );
}

type AvatarGroupProps = React.ComponentProps<"div"> & AvatarVariants;

// A row of avatars that overlap, each ringed in the background color so the edges stay clear,
// like the members of a project. Its `size` and `shape` pass to the avatars inside. Give it an
// `aria-label`, like "Project members", when nothing nearby says who they are. End it with an
// AvatarGroupCount to show how many more there are.
function AvatarGroup({ className, size, shape, ...props }: AvatarGroupProps) {
  const context = React.useMemo(() => ({ size, shape }), [size, shape]);
  return (
    <AvatarGroupContext.Provider value={context}>
      <div
        data-slot="avatar-group"
        role="group"
        className={cn(
          "flex w-fit items-center",
          size === "sm" ? "-space-x-1.5" : size === "lg" ? "-space-x-2.5" : "-space-x-2",
          "*:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-background",
          "*:data-[slot=avatar-group-count]:ring-2 *:data-[slot=avatar-group-count]:ring-background",
          className,
        )}
        {...props}
      />
    </AvatarGroupContext.Provider>
  );
}

type AvatarGroupCountProps = React.ComponentProps<"span"> & AvatarVariants;

// The last item in an AvatarGroup, an avatar-shaped count of the people it doesn't show, like
// "+3". Give it an `aria-label`, like "3 more", so a screen reader doesn't read "plus three".
function AvatarGroupCount({ className, size, shape, ...props }: AvatarGroupCountProps) {
  const variants = useAvatarVariants({ size, shape });
  return (
    <span
      data-slot="avatar-group-count"
      className={cn(
        avatarVariants(variants),
        "items-center justify-center bg-muted text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}

function UserIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

export type {
  AvatarLoadingStatus,
  AvatarLoadingStatusChangeReason,
  AvatarState,
} from "@ui-sdk/react/avatar";
export type {
  AvatarFallbackProps,
  AvatarGroupCountProps,
  AvatarGroupProps,
  AvatarImageProps,
  AvatarProps,
};
export { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage, avatarVariants };
