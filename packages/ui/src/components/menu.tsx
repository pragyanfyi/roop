"use client";

import {
  MenuCheckboxItem as MenuCheckboxItemPrimitive,
  MenuContent as MenuContentPrimitive,
  MenuContextTrigger as MenuContextTriggerPrimitive,
  type MenuData,
  MenuGroupLabel as MenuGroupLabelPrimitive,
  MenuGroup as MenuGroupPrimitive,
  MenuItemIcon as MenuItemIconPrimitive,
  MenuItemIndicator,
  MenuItem as MenuItemPrimitive,
  Menu as MenuPrimitive,
  MenuRadioGroup as MenuRadioGroupPrimitive,
  MenuRadioItem as MenuRadioItemPrimitive,
  MenuSeparator as MenuSeparatorPrimitive,
  MenuSubContent as MenuSubContentPrimitive,
  MenuSub as MenuSubPrimitive,
  MenuSubTrigger as MenuSubTriggerPrimitive,
  MenuTrigger as MenuTriggerPrimitive,
} from "@ui-sdk/react/menu";
import type { VariantProps } from "class-variance-authority";
import * as React from "react";
import { buttonVariants } from "#/components/button";
import { Kbd } from "#/components/kbd";
import { cn } from "#/lib/utils";

// The menu's `items`, so a MenuContent without children can render them with the styled parts.
const ItemsContext = React.createContext<MenuData | undefined>(undefined);

type MenuProps = React.ComponentProps<typeof MenuPrimitive>;

// Holds the open state and renders no element of its own. Put a MenuTrigger, or a
// MenuContextTrigger for a right-click menu, and a MenuContent inside. `onAction` hears the value
// of every plain item that runs, submenus included; return a Promise to keep the item pending.
// It's uncontrolled with `defaultOpen`, or controlled with `open` and `onOpenChange`. Pass `items`
// as data and an empty MenuContent to render them, with their shortcuts working while it's closed.
// `presentation="sheet"` (or `"auto"` on small touch screens) slides it up from the bottom; a
// `controller` from `createMenuController()` opens it from anywhere and connects triggers outside it.
function Menu({ items, ...props }: MenuProps) {
  return (
    <ItemsContext.Provider value={items}>
      <MenuPrimitive items={items} {...props} />
    </ItemsContext.Provider>
  );
}

type MenuTriggerProps = Omit<React.ComponentProps<typeof MenuTriggerPrimitive>, "className"> &
  VariantProps<typeof buttonVariants> & {
    className?: string;
  };

// The button that opens and closes the menu, drawn as an outline Button; `variant` and `size` take
// Button's. Enter, Space and ArrowDown open it on the first item, ArrowUp on the last. With
// `shortcut`, like "mod+j", the keys open it too. A trigger outside the Menu, like one per table
// row, connects through `controller`, and its `payload` reaches the content.
function MenuTrigger({ className, variant = "outline", size, ...props }: MenuTriggerProps) {
  return (
    <MenuTriggerPrimitive className={cn(buttonVariants({ variant, size }), className)} {...props} />
  );
}

type MenuContextTriggerProps = Omit<
  React.ComponentProps<typeof MenuContextTriggerPrimitive>,
  "className"
> & {
  className?: string;
};

// An area that opens the menu at the pointer on a right-click or a long press. Give it
// `tabIndex={0}` so Shift+F10 and the context-menu key open it from the keyboard. It has no look
// of its own beyond a focus ring; `disabled` leaves the browser's own menu there.
function MenuContextTrigger({ className, ...props }: MenuContextTriggerProps) {
  return (
    <MenuContextTriggerPrimitive
      className={cn(
        "outline-none select-none focus-visible:ring-3 focus-visible:ring-ring",
        className,
      )}
      {...props}
    />
  );
}

const contentClasses = cn(
  "z-50 flex max-h-(--available-height) min-w-40 max-w-(--available-width) flex-col overflow-y-auto overscroll-contain",
  "rounded-xl border bg-popover p-1 text-popover-foreground shadow-md outline-none",
  "origin-(--transform-origin) transition duration-(--duration-fast) ease-out",
  "data-starting-style:opacity-0 data-ending-style:opacity-0",
  "data-[presentation=popover]:data-starting-style:scale-95",
  "data-[presentation=popover]:data-ending-style:scale-95",
  "data-[presentation=sheet]:w-full data-[presentation=sheet]:max-w-none",
  "data-[presentation=sheet]:rounded-b-none data-[presentation=sheet]:border-b-0",
  "data-[presentation=sheet]:p-2",
);

type MenuContentProps<Payload = unknown> = Omit<
  React.ComponentProps<typeof MenuContentPrimitive<Payload>>,
  "className"
> & {
  className?: string;
};

// The popup, drawn like a Popover, at least 10rem wide and no taller than the room it has. It opens
// below the trigger, scaling from it, and flips to stay on screen; a context menu opens at the
// pointer. Focus moves to the first item and returns to the trigger once it closes. Without
// children it renders the menu's `items`. Children can be a function of its state, whose `payload`
// is the opening trigger's (typed by `MenuContent<Payload>`).
function MenuContent<Payload = unknown>({
  className,
  children,
  ...props
}: MenuContentProps<Payload>) {
  const items = React.useContext(ItemsContext);
  return (
    <MenuContentPrimitive<Payload> className={cn(contentClasses, className)} {...props}>
      {children ?? (items && <MenuItems items={items} />)}
    </MenuContentPrimitive>
  );
}

const itemClasses = cn(
  "relative flex w-full min-w-0 cursor-default items-center gap-2 rounded-md px-2 py-1.5 text-sm text-popover-foreground",
  "outline-none select-none",
  "data-highlighted:bg-accent data-highlighted:text-accent-foreground",
  "data-disabled:pointer-events-none data-disabled:opacity-50",
  "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
);

type MenuItemProps = Omit<
  React.ComponentProps<typeof MenuItemPrimitive>,
  "className" | "children"
> & {
  className?: string;
  children?: React.ReactNode;
};

// An action. A click, or Enter while it's highlighted, runs its `onSelect`, then the menu's
// `onAction` with its `value`, and closes the menu unless `closeOnSelect` is false. The highlight
// follows the keyboard and the pointer, drawn in the accent. `shortcut`, like "mod+s", shows the
// keys as a Kbd at the end, in the platform's keys, and sets `aria-keyshortcuts`; the app runs it,
// unless the menu is given as `items`. `destructive` draws it in red, for Delete. A disabled item
// stays focusable but dims and does nothing; a pending one dims while its Promise runs. While any
// item has a MenuItemIcon, those without one keep its space.
function MenuItem({ className, children, shortcut, ...props }: MenuItemProps) {
  return (
    <MenuItemPrimitive
      shortcut={shortcut}
      className={cn(
        itemClasses,
        "data-pending:cursor-progress data-pending:opacity-60",
        "data-destructive:text-destructive data-destructive:data-highlighted:bg-destructive/10",
        "data-destructive:data-highlighted:text-destructive",
        "in-data-has-icons:not-data-has-icon:ps-8",
        "*:data-[slot=menu-shortcut]:hidden",
        className,
      )}
      {...props}
    >
      {children}
      {shortcut && (
        <Kbd
          aria-hidden="true"
          keys={shortcut}
          className="ms-auto in-data-highlighted:bg-background"
        />
      )}
    </MenuItemPrimitive>
  );
}

type MenuItemIconProps = Omit<React.ComponentProps<typeof MenuItemIconPrimitive>, "className"> & {
  className?: string;
};

// A decorative icon at the start of an item or submenu trigger, muted until the item is
// highlighted, and red in a destructive item. Screen readers and typeahead skip it; `mirror`
// flips it in right-to-left text.
function MenuItemIcon({ className, ...props }: MenuItemIconProps) {
  return (
    <MenuItemIconPrimitive
      className={cn(
        "flex size-4 shrink-0 items-center justify-center text-muted-foreground",
        "in-data-highlighted:text-accent-foreground in-data-destructive:text-destructive",
        "data-mirror:rtl:-scale-x-100 [&_svg]:size-4",
        className,
      )}
      {...props}
    />
  );
}

type MenuCheckboxItemProps = Omit<
  React.ComponentProps<typeof MenuCheckboxItemPrimitive>,
  "className" | "children"
> & {
  className?: string;
  children?: React.ReactNode;
};

// A setting that toggles on and off, with a check at its start while it's on. It keeps the menu
// open. `checked` and `onCheckedChange` control it, or `defaultChecked` starts it; the menu's
// `onCheckedChange` hears every toggle, with the item's `value`.
function MenuCheckboxItem({ className, children, ...props }: MenuCheckboxItemProps) {
  return (
    <MenuCheckboxItemPrimitive className={cn(itemClasses, "ps-8", className)} {...props}>
      <MenuItemIndicator className="absolute start-2 flex size-4 items-center justify-center">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </MenuItemIndicator>
      {children}
    </MenuCheckboxItemPrimitive>
  );
}

type MenuRadioGroupProps<T extends string = string> = Omit<
  React.ComponentProps<typeof MenuRadioGroupPrimitive<T>>,
  "className"
> & {
  className?: string;
};

// Radio items that share one value, named by a MenuGroupLabel inside. `value` and `onValueChange`
// control it, or `defaultValue` starts it; `name` identifies it in the menu's `onValueChange`.
function MenuRadioGroup<T extends string = string>({
  className,
  ...props
}: MenuRadioGroupProps<T>) {
  return (
    <MenuRadioGroupPrimitive<T>
      className={cn("flex flex-col", className)}
      {...(props as React.ComponentProps<typeof MenuRadioGroupPrimitive<T>>)}
    />
  );
}

type MenuRadioItemProps = Omit<
  React.ComponentProps<typeof MenuRadioItemPrimitive>,
  "className" | "children"
> & {
  className?: string;
  children?: React.ReactNode;
};

// One choice in a MenuRadioGroup, with a dot at its start while it's the group's value. Choosing it
// keeps the menu open.
function MenuRadioItem({ className, children, ...props }: MenuRadioItemProps) {
  return (
    <MenuRadioItemPrimitive className={cn(itemClasses, "ps-8", className)} {...props}>
      <MenuItemIndicator className="absolute start-2 flex size-4 items-center justify-center">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-2">
          <circle cx="12" cy="12" r="12" />
        </svg>
      </MenuItemIndicator>
      {children}
    </MenuRadioItemPrimitive>
  );
}

type MenuGroupProps = Omit<React.ComponentProps<typeof MenuGroupPrimitive>, "className"> & {
  className?: string;
};

// A group of related items, named by its MenuGroupLabel.
function MenuGroup({ className, ...props }: MenuGroupProps) {
  return <MenuGroupPrimitive className={cn("flex flex-col", className)} {...props} />;
}

type MenuGroupLabelProps = Omit<
  React.ComponentProps<typeof MenuGroupLabelPrimitive>,
  "className"
> & {
  className?: string;
};

// The group's heading, small and muted. The arrow keys skip it. While items have icons, it lines up
// with their text.
function MenuGroupLabel({ className, ...props }: MenuGroupLabelProps) {
  return (
    <MenuGroupLabelPrimitive
      className={cn(
        "px-2 py-1.5 text-xs font-medium text-muted-foreground in-data-has-icons:ps-8",
        className,
      )}
      {...props}
    />
  );
}

type MenuSeparatorProps = Omit<React.ComponentProps<typeof MenuSeparatorPrimitive>, "className"> & {
  className?: string;
};

// A line between items or groups, edge to edge across the popup. The arrow keys skip it.
function MenuSeparator({ className, ...props }: MenuSeparatorProps) {
  return (
    <MenuSeparatorPrimitive
      className={cn("-mx-1 my-1 h-px shrink-0 bg-border", className)}
      {...props}
    />
  );
}

type MenuSubProps = React.ComponentProps<typeof MenuSubPrimitive>;

// A submenu, inside a MenuContent. Put a MenuSubTrigger and a MenuSubContent inside. It opens when
// the pointer rests on its trigger for `delay` ms, or on ArrowRight; ArrowLeft and Escape close only
// it. In a sheet it replaces the current level.
function MenuSub(props: MenuSubProps) {
  return <MenuSubPrimitive {...props} />;
}

type MenuSubTriggerProps = Omit<
  React.ComponentProps<typeof MenuSubTriggerPrimitive>,
  "className" | "children"
> & {
  className?: string;
  children?: React.ReactNode;
};

// The item that opens its submenu, with a chevron at its end that flips in right-to-left text. It
// keeps the accent while its submenu is open. A disabled one stays focusable but doesn't open.
function MenuSubTrigger({ className, children, ...props }: MenuSubTriggerProps) {
  return (
    <MenuSubTriggerPrimitive
      className={cn(
        itemClasses,
        "data-open:bg-accent data-open:text-accent-foreground",
        "in-data-has-icons:not-data-has-icon:ps-8",
        className,
      )}
      {...props}
    >
      {children}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
        className="ms-auto text-muted-foreground rtl:-scale-x-100"
      >
        <path d="m9 18 6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </MenuSubTriggerPrimitive>
  );
}

type MenuSubContentProps<Payload = unknown> = Omit<
  React.ComponentProps<typeof MenuSubContentPrimitive<Payload>>,
  "className"
> & {
  className?: string;
};

// The submenu's popup, drawn like MenuContent, beside its trigger with its first item lined up
// with it. It flips to the other side when there's no room.
function MenuSubContent<Payload = unknown>({ className, ...props }: MenuSubContentProps<Payload>) {
  return <MenuSubContentPrimitive<Payload> className={cn(contentClasses, className)} {...props} />;
}

type MenuItemsProps = {
  items: MenuData;
};

// Renders a menu given as data with the styled parts: items with their shortcut, separators,
// groups with their label, checkbox items, radio groups and submenus. MenuContent uses it when it
// has no children.
function MenuItems({ items }: MenuItemsProps) {
  return items.map((entry, index) => {
    if (typeof entry === "string") {
      return (
        <MenuItem key={entry} value={entry}>
          {entry}
        </MenuItem>
      );
    }
    switch (entry.type) {
      case "separator":
        return <MenuSeparator key={`separator-${index}`} />;
      case "group":
        return (
          <MenuGroup key={`group-${entry.label ?? index}`}>
            {entry.label && <MenuGroupLabel>{entry.label}</MenuGroupLabel>}
            <MenuItems items={entry.items} />
          </MenuGroup>
        );
      case "checkbox":
        return (
          <MenuCheckboxItem
            key={entry.value}
            value={entry.value}
            checked={entry.checked}
            defaultChecked={entry.defaultChecked}
            disabled={entry.disabled}
            closeOnSelect={entry.closeOnSelect}
          >
            {entry.label}
          </MenuCheckboxItem>
        );
      case "radio-group":
        return (
          <MenuRadioGroup
            key={entry.name}
            name={entry.name}
            value={entry.value}
            defaultValue={entry.defaultValue}
          >
            {entry.label && <MenuGroupLabel>{entry.label}</MenuGroupLabel>}
            {entry.items.map((item) => (
              <MenuRadioItem key={item.value} value={item.value} disabled={item.disabled}>
                {item.label}
              </MenuRadioItem>
            ))}
          </MenuRadioGroup>
        );
      case "submenu":
        return (
          <MenuSub key={`submenu-${entry.label}`}>
            <MenuSubTrigger disabled={entry.disabled}>{entry.label}</MenuSubTrigger>
            <MenuSubContent>
              <MenuItems items={entry.items} />
            </MenuSubContent>
          </MenuSub>
        );
      default:
        return (
          <MenuItem
            key={entry.value}
            value={entry.value}
            label={entry.label}
            disabled={entry.disabled}
            shortcut={entry.shortcut}
            destructive={entry.destructive}
            closeOnSelect={entry.closeOnSelect}
          >
            {entry.label}
          </MenuItem>
        );
    }
  });
}

export {
  createMenuController,
  type MenuActionDetails,
  type MenuCheckedChangeDetails,
  type MenuCheckedChangeReason,
  type MenuController,
  type MenuData,
  type MenuDataItem,
  type MenuOpenChangeReason,
  type MenuPayloadChangeReason,
  type MenuValueChangeDetails,
  type MenuValueChangeReason,
} from "@ui-sdk/react/menu";
export type {
  MenuCheckboxItemProps,
  MenuContentProps,
  MenuContextTriggerProps,
  MenuGroupLabelProps,
  MenuGroupProps,
  MenuItemIconProps,
  MenuItemProps,
  MenuItemsProps,
  MenuProps,
  MenuRadioGroupProps,
  MenuRadioItemProps,
  MenuSeparatorProps,
  MenuSubContentProps,
  MenuSubProps,
  MenuSubTriggerProps,
  MenuTriggerProps,
};
export {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuContextTrigger,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuItemIcon,
  MenuItems,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
};
