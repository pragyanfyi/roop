"use client";

import { MenuTrigger as MenuTriggerPrimitive } from "@ui-sdk/react/menu";
import { Menubar as MenubarPrimitive } from "@ui-sdk/react/menubar";
import type * as React from "react";
import { cn } from "#/lib/utils";

type MenubarProps = Omit<React.ComponentProps<typeof MenubarPrimitive>, "className"> & {
  className?: string;
};

// A row of menus, like a desktop app's, drawn as a bordered strip. Put a roop Menu per entry
// inside, each with a MenubarTrigger and a MenuContent built from Menu's items, groups,
// separators, checkbox and radio items, submenus and shortcuts. The bar is one tab stop: Left and
// Right move between triggers and between open menus, Down or Enter opens one, and once a menu is
// open, pointing at another trigger switches to it. Name it with `aria-label`. `orientation=
// "vertical"` stacks the triggers and opens their menus to the side, `loop={false}` stops the
// arrows at the ends, `disabled` stops every menu from opening, and a `controller` from
// `createMenubarController()` focuses or closes it from anywhere.
function Menubar({ className, ...props }: MenubarProps) {
  return (
    <MenubarPrimitive
      className={cn(
        "flex h-9 w-fit items-center gap-1 rounded-lg border bg-background p-1 shadow-xs",
        "data-[orientation=vertical]:h-auto data-[orientation=vertical]:flex-col",
        "data-[orientation=vertical]:items-stretch",
        className,
      )}
      {...props}
    />
  );
}

type MenubarTriggerProps = Omit<React.ComponentProps<typeof MenuTriggerPrimitive>, "className"> & {
  className?: string;
};

// The entry in the bar that opens its Menu, flat until it's pointed at, focused from the keyboard
// or open, when it takes the accent. A disabled one dims and stays focusable, so people can find
// it, but doesn't open. Use it in place of MenuTrigger inside a Menubar.
function MenubarTrigger({ className, ...props }: MenubarTriggerProps) {
  return (
    <MenuTriggerPrimitive
      className={cn(
        "inline-flex h-7 shrink-0 items-center gap-1.5 rounded-md px-2 text-sm font-medium text-foreground",
        "outline-none select-none",
        "not-data-disabled:hover:bg-accent not-data-disabled:hover:text-accent-foreground",
        "focus-visible:bg-accent focus-visible:text-accent-foreground",
        "data-open:bg-accent data-open:text-accent-foreground",
        "data-disabled:cursor-not-allowed data-disabled:opacity-50",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    />
  );
}

export {
  createMenubarController,
  type MenubarApi,
  type MenubarController,
  type MenubarOrientation,
  type MenubarState,
} from "@ui-sdk/react/menubar";
export type { MenubarProps, MenubarTriggerProps };
export { Menubar, MenubarTrigger };
