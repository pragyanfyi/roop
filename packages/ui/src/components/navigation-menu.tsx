"use client";

import {
  NavigationMenuContent as NavigationMenuContentPrimitive,
  NavigationMenuIndicator as NavigationMenuIndicatorPrimitive,
  NavigationMenuItem as NavigationMenuItemPrimitive,
  NavigationMenuLinkIcon as NavigationMenuLinkIconPrimitive,
  NavigationMenuLink as NavigationMenuLinkPrimitive,
  NavigationMenuList as NavigationMenuListPrimitive,
  NavigationMenu as NavigationMenuPrimitive,
  NavigationMenuTrigger as NavigationMenuTriggerPrimitive,
  type NavigationMenuTriggerState,
  NavigationMenuViewport as NavigationMenuViewportPrimitive,
} from "@ui-sdk/react/navigation-menu";
import type * as React from "react";
import { cn } from "#/lib/utils";

type NavigationMenuProps = Omit<
  React.ComponentProps<typeof NavigationMenuPrimitive>,
  "className"
> & {
  className?: string;
};

// A site's main links, as a `<nav>` with a row of triggers that open panels of links, and plain
// links beside them. Name it with `aria-label`. Put a NavigationMenuList of items inside, then a
// NavigationMenuViewport, which holds the open panel and resizes and slides as people move between
// triggers, and optionally a NavigationMenuIndicator. Resting the pointer on a trigger opens its
// panel after `delay` (50ms) and leaving closes it after `closeDelay` (50ms); `openOnHover={false}`
// opens on click only. Tab moves through triggers and links; Left and Right move between the
// items, Down opens a panel and moves into it, and Escape closes it. `orientation="vertical"`
// stacks the items, for a sidebar, and opens panels beside them. A NavigationMenu inside another's
// content is a submenu, with no landmark of its own. `value` and `onValueChange` control which item
// is open, and a `controller` from `createNavigationMenuController()` opens it from anywhere.
function NavigationMenu({ className, ...props }: NavigationMenuProps) {
  return (
    <NavigationMenuPrimitive
      className={cn(
        "relative flex max-w-max items-center",
        "data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch",
        className,
      )}
      {...props}
    />
  );
}

type NavigationMenuListProps = Omit<
  React.ComponentProps<typeof NavigationMenuListPrimitive>,
  "className"
> & {
  className?: string;
};

// The row of items, a list. In a vertical menu it's a column as wide as its widest item.
function NavigationMenuList({ className, ...props }: NavigationMenuListProps) {
  return (
    <NavigationMenuListPrimitive
      className={cn(
        "group/navigation-menu-list flex items-center gap-1",
        "data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch",
        className,
      )}
      {...props}
    />
  );
}

type NavigationMenuItemProps = Omit<
  React.ComponentProps<typeof NavigationMenuItemPrimitive>,
  "className"
> & {
  className?: string;
};

// One entry in the list: a NavigationMenuTrigger and its NavigationMenuContent, or a plain
// NavigationMenuLink. Give it a `value` to open it by name.
function NavigationMenuItem({ className, ...props }: NavigationMenuItemProps) {
  return <NavigationMenuItemPrimitive className={cn("flex", className)} {...props} />;
}

// The look of a top-level trigger or link: flat until it's pointed at, focused or open, when it
// takes the accent, and as wide as its text.
const itemClasses = cn(
  "inline-flex h-9 w-max shrink-0 items-center justify-center gap-1.5 rounded-md px-4 py-2",
  "text-sm font-medium text-foreground outline-none select-none",
  "transition-colors duration-(--duration-fast) ease-out",
);

type NavigationMenuTriggerProps = Omit<
  React.ComponentProps<typeof NavigationMenuTriggerPrimitive>,
  "className"
> & {
  className?: string;
};

// The button that opens its item's panel, followed by a chevron that turns over while the panel is
// open (in a vertical menu it points to the side the panel opens on). It takes the accent while
// pointed at, focused or open. A `disabled` one dims and doesn't open. For a trigger next to a link
// to the same section, give it an `aria-label` and no children, so it shows only the chevron.
function NavigationMenuTrigger({ className, children, ...props }: NavigationMenuTriggerProps) {
  const chevron = (
    <svg
      data-slot="navigation-menu-trigger-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
      className={cn(
        "size-3 transition-transform duration-(--duration-normal) ease-out",
        "group-data-[orientation=horizontal]/navigation-menu-list:group-data-open/navigation-menu-trigger:rotate-180",
        "group-data-[orientation=vertical]/navigation-menu-list:-rotate-90",
        "rtl:group-data-[orientation=vertical]/navigation-menu-list:rotate-90",
      )}
    >
      <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
  return (
    <NavigationMenuTriggerPrimitive
      className={cn(
        itemClasses,
        "group/navigation-menu-trigger",
        children == null && "px-2",
        "not-data-disabled:hover:bg-accent not-data-disabled:hover:text-accent-foreground",
        "focus-visible:outline-1 focus-visible:outline-solid focus-visible:outline-ring focus-visible:ring-3 focus-visible:ring-ring/50",
        "data-open:bg-accent/50 data-open:text-accent-foreground",
        "data-disabled:cursor-not-allowed data-disabled:opacity-50",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      {typeof children === "function" ? (
        (state: NavigationMenuTriggerState) => (
          <>
            {children(state)}
            {chevron}
          </>
        )
      ) : (
        <>
          {children}
          {chevron}
        </>
      )}
    </NavigationMenuTriggerPrimitive>
  );
}

type NavigationMenuContentProps = Omit<
  React.ComponentProps<typeof NavigationMenuContentPrimitive>,
  "className"
> & {
  className?: string;
};

// The panel of links an item's trigger opens. Inside a NavigationMenuViewport it sits at the
// viewport's corner, as wide as its links, and slides in from the side of the trigger people came
// from. Without a viewport, as in a nested menu, it's its own popup on the Popover surface, placed
// against its trigger with `side`, `align`, the offsets and `anchor`, and scales in from it. Lay
// its links out with a list or grid inside, like `<ul className="grid w-96 grid-cols-2 gap-1">`.
// `keepMounted` keeps closed panels in the page for crawlers, and `hiddenUntilFound` also lets find
// in page open them.
function NavigationMenuContent({ className, ...props }: NavigationMenuContentProps) {
  return (
    <NavigationMenuContentPrimitive
      className={cn(
        "w-max max-w-(--available-width) p-2 text-sm text-popover-foreground outline-none",
        "transition duration-(--duration-normal) ease-out",
        // In the viewport: at its corner, sliding in and out as another item takes over.
        "not-[[popover]]:absolute not-[[popover]]:start-0 not-[[popover]]:top-0",
        "data-motion:data-starting-style:opacity-0 data-motion:data-ending-style:opacity-0",
        "data-[motion=from-end]:data-starting-style:translate-x-12",
        "data-[motion=from-start]:data-starting-style:-translate-x-12",
        "data-[motion=to-end]:data-ending-style:translate-x-12",
        "data-[motion=to-start]:data-ending-style:-translate-x-12",
        "rtl:data-[motion=from-end]:data-starting-style:-translate-x-12",
        "rtl:data-[motion=from-start]:data-starting-style:translate-x-12",
        "rtl:data-[motion=to-end]:data-ending-style:-translate-x-12",
        "rtl:data-[motion=to-start]:data-ending-style:translate-x-12",
        // On its own: a popup like Popover's, scaling from its trigger.
        "[&[popover]]:z-50 [&[popover]]:rounded-xl [&[popover]]:border [&[popover]]:bg-popover",
        "[&[popover]]:p-1 [&[popover]]:shadow-edge-md [&[popover]]:duration-(--duration-fast)",
        "[&[popover]]:origin-(--transform-origin)",
        "[&[popover]]:data-starting-style:scale-95 [&[popover]]:data-starting-style:opacity-0",
        "[&[popover]]:data-ending-style:scale-95 [&[popover]]:data-ending-style:opacity-0",
        className,
      )}
      {...props}
    />
  );
}

type NavigationMenuLinkProps = Omit<
  React.ComponentProps<typeof NavigationMenuLinkPrimitive>,
  "className"
> & {
  className?: string;
};

// A link. At the top level, beside the triggers, it looks like one. In a panel it's a block that
// takes the accent while pointed at or focused, with its title on top and an optional
// NavigationMenuLinkDescription under it, or a NavigationMenuLinkIcon before it. `current` marks
// the current page's link with `aria-current="page"` and a muted fill. Pressing a link closes the
// menu, unless `closeOnSelect={false}`. Render a router's link with `render={<Link href="/" />}`.
function NavigationMenuLink({ className, ...props }: NavigationMenuLinkProps) {
  return (
    <NavigationMenuLinkPrimitive
      className={cn(
        // In a panel.
        "flex flex-col gap-1 rounded-md p-2 text-sm leading-none font-medium text-popover-foreground",
        "outline-none select-none",
        "transition-colors duration-(--duration-fast) ease-out",
        "hover:bg-accent hover:text-accent-foreground focus-visible:bg-accent",
        "focus-visible:text-accent-foreground focus-visible:outline-1 focus-visible:outline-solid focus-visible:outline-ring focus-visible:ring-3 focus-visible:ring-ring/50",
        "data-current:bg-accent/50",
        "data-has-icon:flex-row data-has-icon:items-center data-has-icon:gap-2",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        // At the top level, beside the triggers.
        "not-in-data-[slot=navigation-menu-content]:h-9",
        "not-in-data-[slot=navigation-menu-content]:w-max",
        "not-in-data-[slot=navigation-menu-content]:flex-row",
        "not-in-data-[slot=navigation-menu-content]:items-center",
        "not-in-data-[slot=navigation-menu-content]:justify-center",
        "not-in-data-[slot=navigation-menu-content]:gap-1.5",
        "not-in-data-[slot=navigation-menu-content]:px-4",
        "not-in-data-[slot=navigation-menu-content]:py-2",
        "not-in-data-[slot=navigation-menu-content]:text-foreground",
        className,
      )}
      {...props}
    />
  );
}

type NavigationMenuLinkDescriptionProps = React.ComponentProps<"span">;

// A line or two of muted text under a panel link's title, saying what's on that page. It's part
// of the link's name, so keep it short.
function NavigationMenuLinkDescription({
  className,
  ...props
}: NavigationMenuLinkDescriptionProps) {
  return (
    <span
      data-slot="navigation-menu-link-description"
      className={cn(
        "line-clamp-2 text-sm leading-snug font-normal text-muted-foreground",
        "in-data-current:text-accent-foreground",
        className,
      )}
      {...props}
    />
  );
}

type NavigationMenuLinkIconProps = Omit<
  React.ComponentProps<typeof NavigationMenuLinkIconPrimitive>,
  "className"
> & {
  className?: string;
};

// An icon before a link's text, muted until the link is pointed at. Screen readers skip it, so a
// link with only an icon needs an `aria-label`. `mirror` flips icons that point a way, like
// arrows, in right-to-left text.
function NavigationMenuLinkIcon({ className, ...props }: NavigationMenuLinkIconProps) {
  return (
    <NavigationMenuLinkIconPrimitive
      className={cn(
        "inline-flex shrink-0 text-muted-foreground in-hover:text-accent-foreground",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    />
  );
}

type NavigationMenuViewportProps = Omit<
  React.ComponentProps<typeof NavigationMenuViewportPrimitive>,
  "className"
> & {
  className?: string;
};

// The popup that holds the open panel, on the Popover surface. It opens `sideOffset` (6px) below
// the open trigger, lined up with its start, or beside it in a vertical menu, and scales in from
// it. As people move to another trigger it follows it and takes the new panel's size. `side`,
// `align`, `alignOffset` and `anchor` place it elsewhere: anchor it to the whole bar for one
// dropdown that stays put. It flips and shifts to stay on screen.
function NavigationMenuViewport({
  className,
  sideOffset = 6,
  ...props
}: NavigationMenuViewportProps) {
  return (
    <NavigationMenuViewportPrimitive
      sideOffset={sideOffset}
      className={cn(
        "z-50 h-(--viewport-height) w-(--viewport-width) max-w-(--available-width) overflow-hidden",
        "rounded-xl border bg-popover text-popover-foreground shadow-edge-md",
        "origin-(--transform-origin) transition-all duration-(--duration-normal) ease-out",
        "data-starting-style:scale-95 data-starting-style:opacity-0",
        "data-ending-style:scale-95 data-ending-style:opacity-0",
        className,
      )}
      {...props}
    />
  );
}

type NavigationMenuIndicatorProps = Omit<
  React.ComponentProps<typeof NavigationMenuIndicatorPrimitive>,
  "className"
> & {
  className?: string;
};

// A bar under the open trigger, or under the top-level link marked `current` while every panel is
// closed, that slides between them (along the start edge in a vertical menu). With `followHover` it
// follows the item under the pointer. Put it in the NavigationMenu, after the list.
function NavigationMenuIndicator({ className, ...props }: NavigationMenuIndicatorProps) {
  return (
    <NavigationMenuIndicatorPrimitive
      className={cn(
        "pointer-events-none absolute rounded-full bg-primary opacity-0 data-visible:opacity-100",
        "transition-all duration-(--duration-normal) ease-out",
        "data-[orientation=horizontal]:bottom-(--active-item-bottom)",
        "data-[orientation=horizontal]:left-(--active-item-left)",
        "data-[orientation=horizontal]:h-0.5 data-[orientation=horizontal]:w-(--active-item-width)",
        "data-[orientation=vertical]:top-(--active-item-top)",
        "data-[orientation=vertical]:left-(--active-item-left)",
        "data-[orientation=vertical]:h-(--active-item-height) data-[orientation=vertical]:w-0.5",
        className,
      )}
      {...props}
    />
  );
}

export {
  createNavigationMenuController,
  type NavigationMenuApi,
  type NavigationMenuController,
  type NavigationMenuMotion,
  type NavigationMenuOrientation,
  type NavigationMenuState,
  type NavigationMenuValueChangeReason,
} from "@ui-sdk/react/navigation-menu";
export type {
  NavigationMenuContentProps,
  NavigationMenuIndicatorProps,
  NavigationMenuItemProps,
  NavigationMenuLinkDescriptionProps,
  NavigationMenuLinkIconProps,
  NavigationMenuLinkProps,
  NavigationMenuListProps,
  NavigationMenuProps,
  NavigationMenuTriggerProps,
  NavigationMenuViewportProps,
};
export {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuLinkDescription,
  NavigationMenuLinkIcon,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
};
