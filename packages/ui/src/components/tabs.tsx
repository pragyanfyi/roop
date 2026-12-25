"use client";

import {
  TabsIndicator as TabsIndicatorPrimitive,
  TabsList as TabsListPrimitive,
  TabsPanel as TabsPanelPrimitive,
  Tabs as TabsPrimitive,
  TabsTabIcon as TabsTabIconPrimitive,
  TabsTab as TabsTabPrimitive,
} from "@ui-sdk/react/tabs";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "#/lib/utils";

type TabsVariant = "default" | "line";

const TabsVariantContext = React.createContext<TabsVariant>("default");

type TabsProps<Value extends string = string> = Omit<
  React.ComponentProps<typeof TabsPrimitive<Value>>,
  "className"
> & {
  className?: string;
};

// Holds the selected tab and lays out the list and its panels: the list above the panels, or
// beside them with `orientation="vertical"`, where Up and Down Arrow move between the tabs. It's
// uncontrolled with `defaultValue`, or controlled with `value` and `onValueChange`, which hears
// the reason. `activation="manual"` makes the arrows move focus only, for panels that take time to
// open; `loop={false}` stops the arrows at either end; a `controller` from `createTabsController()`
// selects a tab from anywhere. The value's type is inferred from `value` or `defaultValue`.
function Tabs<Value extends string = string>({ className, ...props }: TabsProps<Value>) {
  return (
    <TabsPrimitive<Value>
      className={cn("flex gap-4 data-[orientation=horizontal]:flex-col", className)}
      {...props}
    />
  );
}

const tabsListVariants = cva(
  [
    "relative isolate inline-flex w-fit shrink-0 items-center",
    "data-[orientation=vertical]:h-fit data-[orientation=vertical]:flex-col",
    "data-[orientation=vertical]:items-stretch",
  ],
  {
    variants: {
      variant: {
        default: "rounded-lg bg-muted p-0.75 text-muted-foreground",
        line: [
          "gap-2 border-border text-muted-foreground",
          "data-[orientation=horizontal]:border-b data-[orientation=vertical]:border-s",
          "data-[orientation=vertical]:gap-1 data-[orientation=vertical]:ps-2",
        ],
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

const tabsIndicatorVariants = cva(
  [
    "pointer-events-none absolute transition-all duration-(--duration-normal) ease-out",
    "not-data-visible:hidden",
    "data-[activation-direction=none]:transition-none motion-reduce:transition-none",
  ],
  {
    variants: {
      variant: {
        default: [
          "-z-10 top-(--active-tab-top) left-(--active-tab-left)",
          "h-(--active-tab-height) w-(--active-tab-width)",
          "rounded-md border border-transparent bg-background shadow-sm dark:border-input dark:bg-input/30",
        ],
        line: [
          "rounded-full bg-foreground",
          "data-[orientation=horizontal]:-bottom-px data-[orientation=horizontal]:left-(--active-tab-left)",
          "data-[orientation=horizontal]:h-0.5 data-[orientation=horizontal]:w-(--active-tab-width)",
          "data-[orientation=vertical]:-start-px data-[orientation=vertical]:top-(--active-tab-top)",
          "data-[orientation=vertical]:h-(--active-tab-height) data-[orientation=vertical]:w-0.5",
        ],
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

type TabsListProps = Omit<
  React.ComponentProps<typeof TabsListPrimitive>,
  "className" | "children"
> &
  VariantProps<typeof tabsListVariants> & {
    className?: string;
    children?: React.ReactNode;
  };

// The row of tabs, a tablist; give it an `aria-label`. Tab reaches the selected tab and the arrow
// keys move between them. It draws its own indicator, which measures the selected tab and slides
// to the next one on the motion tokens. `variant="default"` is a muted track with the selected tab
// raised on a pill; `variant="line"` is an underline under a horizontal list, or a bar on the start
// edge of a vertical one.
function TabsList({ className, variant, children, ...props }: TabsListProps) {
  const resolved = variant ?? "default";
  return (
    <TabsVariantContext.Provider value={resolved}>
      <TabsListPrimitive
        data-variant={resolved}
        className={cn(tabsListVariants({ variant: resolved }), className)}
        {...props}
      >
        {children}
        <TabsIndicatorPrimitive className={tabsIndicatorVariants({ variant: resolved })} />
      </TabsListPrimitive>
    </TabsVariantContext.Provider>
  );
}

const tabsTabVariants = cva(
  [
    "relative inline-flex h-7.5 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap",
    "rounded-md border border-transparent px-2.5 text-sm font-medium text-muted-foreground outline-none select-none",
    "transition-colors duration-(--duration-fast) ease-out",
    "hover:text-foreground data-selected:text-foreground",
    "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
    "data-disabled:cursor-not-allowed data-disabled:opacity-50",
    "data-disabled:hover:text-muted-foreground",
    "data-[orientation=vertical]:justify-start",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  ],
  {
    variants: {
      variant: {
        default: "",
        line: "data-[orientation=horizontal]:mb-1.5 data-[orientation=horizontal]:px-2",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

type TabsTabProps = Omit<React.ComponentProps<typeof TabsTabPrimitive>, "className"> & {
  className?: string;
};

// A tab, a button that shows the panel with the same `value`. It takes the list's variant: muted
// text that turns to the foreground when selected, under the sliding indicator. A `disabled` tab
// still takes focus from the arrow keys but can't be selected. Render it as a link with
// `render={<a href="…" />}` when selecting it should navigate.
function TabsTab({ className, ...props }: TabsTabProps) {
  const variant = React.useContext(TabsVariantContext);
  return <TabsTabPrimitive className={cn(tabsTabVariants({ variant }), className)} {...props} />;
}

type TabsTabIconProps = Omit<React.ComponentProps<typeof TabsTabIconPrimitive>, "className"> & {
  className?: string;
};

// A decorative icon inside a tab, kept out of its name; a tab with only an icon needs an
// `aria-label`. `mirror` flips a directional icon in right-to-left text.
function TabsTabIcon({ className, ...props }: TabsTabIconProps) {
  return (
    <TabsTabIconPrimitive
      className={cn("inline-flex shrink-0 [&_svg:not([class*='size-'])]:size-4", className)}
      {...props}
    />
  );
}

type TabsPanelProps = Omit<React.ComponentProps<typeof TabsPanelPrimitive>, "className"> & {
  className?: string;
};

// The content of the tab with the same `value`, a tabpanel named by that tab. It fades in when
// selected, and the one it replaces leaves at once. It unmounts when another tab is selected
// unless it's `keepMounted`; `hiddenUntilFound` keeps it findable by the browser's Find command.
function TabsPanel({ className, ...props }: TabsPanelProps) {
  return (
    <TabsPanelPrimitive
      className={cn(
        "min-w-0 flex-1 rounded-md text-sm outline-none focus-visible:outline-1 focus-visible:outline-solid focus-visible:outline-ring focus-visible:ring-3 focus-visible:ring-ring/50",
        "transition-opacity duration-(--duration-fast) ease-out",
        "data-starting-style:opacity-0 data-ending-style:hidden motion-reduce:transition-none",
        className,
      )}
      {...props}
    />
  );
}

export {
  createTabsController,
  type TabsController,
  type TabsOrientation,
  type TabsValueChangeReason,
} from "@ui-sdk/react/tabs";
export type { TabsListProps, TabsPanelProps, TabsProps, TabsTabIconProps, TabsTabProps };
export { Tabs, TabsList, TabsPanel, TabsTab, TabsTabIcon };
