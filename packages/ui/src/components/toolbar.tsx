"use client";

import {
  ToolbarButton as ToolbarButtonPrimitive,
  ToolbarGroup as ToolbarGroupPrimitive,
  ToolbarInput as ToolbarInputPrimitive,
  ToolbarLink as ToolbarLinkPrimitive,
  Toolbar as ToolbarPrimitive,
  ToolbarSeparator as ToolbarSeparatorPrimitive,
} from "@ui-sdk/react/toolbar";
import type * as React from "react";
import { buttonVariants } from "#/components/button";
import { Input } from "#/components/input";
import { type ToggleProps, toggleVariants } from "#/components/toggle";
import { cn } from "#/lib/utils";

type ToolbarProps = Omit<React.ComponentProps<typeof ToolbarPrimitive>, "className"> & {
  className?: string;
};

// A row of controls, like an editor's formatting bar, drawn as a bordered strip. It's one tab stop:
// Tab enters on the item focused last, the arrow keys move between items, and Home and End jump to
// the ends. roop's Toggle, ToggleGroup and SegmentedControl join it on their own; render a Menu or
// Select trigger through ToolbarButton, and a field through ToolbarInput. Name it with
// `aria-label`. `orientation="vertical"` stacks the items and moves with Up and Down, `loop={false}`
// stops the arrows at the ends, `disabled` disables every item but keeps them focusable, and a
// `controller` from `createToolbarController()` focuses it from anywhere, like an Alt+F10 shortcut.
function Toolbar({ className, ...props }: ToolbarProps) {
  return (
    <ToolbarPrimitive
      className={cn(
        "flex w-fit items-center gap-1 rounded-lg border bg-background p-1 shadow-xs",
        "data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch",
        className,
      )}
      {...props}
    />
  );
}

type ToolbarItemVariants = Pick<ToggleProps, "variant" | "size">;

// Toggle's look, so buttons, links and toggles in one toolbar match: flat until hovered, square
// when icon-only, in Toggle's sizes. A menu or select trigger rendered through it takes the
// accent while its popup is open, like a pressed toggle.
function toolbarItemClasses({ variant, size }: ToolbarItemVariants) {
  return cn(
    buttonVariants({ variant: "ghost", size }),
    toggleVariants({ variant, size }),
    "data-open:bg-accent data-open:text-accent-foreground",
  );
}

type ToolbarButtonProps = Omit<React.ComponentProps<typeof ToolbarButtonPrimitive>, "className"> &
  ToolbarItemVariants & {
    className?: string;
  };

// A button in the toolbar, looking like an unpressed Toggle of the same `variant` and `size`. Give
// an icon-only one an `aria-label`. A disabled one dims and stays reachable with the arrows, with
// `aria-disabled`, so a tooltip can say why; `focusableWhenDisabled={false}` skips it instead. To
// put a menu or select in the toolbar, render its trigger through it, with the trigger's own
// variant set to match: `<ToolbarButton render={<MenuTrigger variant="ghost" />}>`.
function ToolbarButton({ className, variant, size, ...props }: ToolbarButtonProps) {
  return (
    <ToolbarButtonPrimitive
      className={cn(toolbarItemClasses({ variant, size }), className)}
      {...props}
    />
  );
}

type ToolbarLinkProps = Omit<React.ComponentProps<typeof ToolbarLinkPrimitive>, "className"> &
  ToolbarItemVariants & {
    className?: string;
  };

// A link in the toolbar, drawn like a ToolbarButton. It joins the arrow keys and keeps its link
// behavior: Enter follows its `href`. A disabled toolbar or group disables it.
function ToolbarLink({ className, variant, size, ...props }: ToolbarLinkProps) {
  return (
    <ToolbarLinkPrimitive
      className={cn(
        toolbarItemClasses({ variant, size }),
        "data-disabled:pointer-events-none",
        className,
      )}
      {...props}
    />
  );
}

type ToolbarInputProps = Omit<React.ComponentProps<typeof ToolbarInputPrimitive>, "className"> & {
  className?: string;
};

// A text field in the toolbar, drawn as roop's Input at a fixed width. Its arrows move the caret
// and leave the field only from the end they point at, and it keeps Home and End. Give it an
// `aria-label`. Render another field through it, like a NumberInputControl, with `render`.
function ToolbarInput({ className, render = <Input />, ...props }: ToolbarInputProps) {
  return (
    <ToolbarInputPrimitive
      render={render}
      className={cn(
        "w-40 shrink-0 data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

type ToolbarGroupProps = Omit<React.ComponentProps<typeof ToolbarGroupPrimitive>, "className"> & {
  className?: string;
};

// Related items, named with `aria-label`, laid out the way the toolbar runs. `disabled` disables
// every item in it, toggles included; they stay focusable with `aria-disabled`.
function ToolbarGroup({ className, ...props }: ToolbarGroupProps) {
  return (
    <ToolbarGroupPrimitive
      className={cn(
        "flex items-center gap-1",
        "data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch",
        className,
      )}
      {...props}
    />
  );
}

type ToolbarSeparatorProps = Omit<
  React.ComponentProps<typeof ToolbarSeparatorPrimitive>,
  "className"
> & {
  className?: string;
};

// A line between groups of items, running across the toolbar: upright in a row, flat in a column.
function ToolbarSeparator({ className, ...props }: ToolbarSeparatorProps) {
  return (
    <ToolbarSeparatorPrimitive
      className={cn(
        "shrink-0 bg-border",
        "data-[orientation=vertical]:mx-0.5 data-[orientation=vertical]:my-1",
        "data-[orientation=vertical]:w-px data-[orientation=vertical]:self-stretch",
        "data-[orientation=horizontal]:mx-1 data-[orientation=horizontal]:my-0.5",
        "data-[orientation=horizontal]:h-px",
        className,
      )}
      {...props}
    />
  );
}

export {
  createToolbarController,
  type ToolbarApi,
  type ToolbarButtonState,
  type ToolbarController,
  type ToolbarGroupState,
  type ToolbarInputState,
  type ToolbarLinkState,
  type ToolbarOrientation,
  type ToolbarSeparatorState,
  type ToolbarState,
} from "@ui-sdk/react/toolbar";
export type {
  ToolbarButtonProps,
  ToolbarGroupProps,
  ToolbarInputProps,
  ToolbarLinkProps,
  ToolbarProps,
  ToolbarSeparatorProps,
};
export { Toolbar, ToolbarButton, ToolbarGroup, ToolbarInput, ToolbarLink, ToolbarSeparator };
