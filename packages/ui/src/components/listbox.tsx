"use client";

import {
  createListboxController,
  type ListboxChangeOptions,
  type ListboxController,
  ListboxGroupLabel as ListboxGroupLabelPrimitive,
  ListboxGroup as ListboxGroupPrimitive,
  ListboxItemIcon as ListboxItemIconPrimitive,
  ListboxItemIndicator,
  ListboxItem as ListboxItemPrimitive,
  type ListboxItemState,
  Listbox as ListboxPrimitive,
  type ListboxProps as ListboxPrimitiveProps,
  ListboxSeparator as ListboxSeparatorPrimitive,
  type ListboxState,
  type ListboxValue,
  type ListboxValueChangeReason,
  type ListData,
  type ListHighlightDetails,
} from "@ui-sdk/react/listbox";
import type * as React from "react";
import { cn } from "#/lib/utils";

// The options as data: strings, `{ value, label }` items, groups and separators.
type ListboxData<T = string> = ListData<T>;
type ListboxHighlightDetails = ListHighlightDetails;

// An intersection rather than an Omit, which would lose how `multiple` shapes the value.
type ListboxProps<T = string, Multiple extends boolean | undefined = false> = ListboxPrimitiveProps<
  T,
  Multiple
> & {
  className?: string;
};

// An always-visible list to pick one option from, or several with `multiple`. It's framed like
// Input and its options look like Select's. The focused option gets the accent and the frame gets
// the ring. Name it with a Field's label, or `aria-label`; inside a Field it also takes the field's
// description, invalid and disabled state.
//
// It grows to a height of 72 and then scrolls; pass another `max-h-*` to change that. With
// `orientation="horizontal"` the options run along a row and wrap, and Left and Right move between
// them. Pass `grid grid-cols-*` as well to line them up in columns. Without children it renders the
// `items` passed as data. Keep anything that isn't an option, like an empty message, outside it.
function Listbox<T = string, Multiple extends boolean | undefined = false>({
  className,
  children,
  ...props
}: ListboxProps<T, Multiple>) {
  return (
    <ListboxPrimitive<T, Multiple>
      className={cn(
        "group/listbox flex max-h-72 w-full min-w-0 flex-col overflow-y-auto overscroll-contain rounded-lg border border-input bg-clip-padding p-1 text-sm text-foreground",
        "shadow-xs dark:bg-input/30",
        "scroll-py-1 outline-none transition duration-(--duration-normal) ease-out",
        "data-[orientation=horizontal]:flex-row data-[orientation=horizontal]:flex-wrap data-[orientation=horizontal]:gap-1",
        // Focus sits on an option, or on the list itself with `virtualFocus`.
        "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
        "has-[[role=option]:focus-visible]:border-ring has-[[role=option]:focus-visible]:ring-3 has-[[role=option]:focus-visible]:ring-ring/50",
        "aria-invalid:border-destructive aria-invalid:focus-visible:border-destructive",
        "aria-invalid:focus-visible:ring-destructive/30",
        "aria-invalid:has-[[role=option]:focus-visible]:border-destructive",
        "aria-invalid:has-[[role=option]:focus-visible]:ring-destructive/30",
        // A disabled list dims as a whole, so its options, disabled with it, don't dim again.
        "data-disabled:cursor-not-allowed data-disabled:opacity-50",
        "data-disabled:**:data-[slot=listbox-item]:opacity-100",
        className,
      )}
      {...(props as ListboxPrimitiveProps<T, Multiple>)}
    >
      {children ?? (props.items && ((state) => <ListboxItems items={state.items} />))}
    </ListboxPrimitive>
  );
}

type ListboxItemsProps = {
  items: ListData<unknown>;
};

// Renders options given as data with roop's parts. Listbox uses it when it has no children.
function ListboxItems({ items }: ListboxItemsProps) {
  return items.map((entry, index) => {
    if (typeof entry === "string") {
      return (
        <ListboxItem key={entry} value={entry}>
          {entry}
        </ListboxItem>
      );
    }
    if ("type" in entry && entry.type === "separator") {
      return <ListboxSeparator key={`separator-${index}`} />;
    }
    if ("type" in entry && entry.type === "group") {
      return (
        <ListboxGroup key={`group-${entry.label ?? index}`}>
          {entry.label && <ListboxGroupLabel>{entry.label}</ListboxGroupLabel>}
          <ListboxItems items={entry.items} />
        </ListboxGroup>
      );
    }
    const { value, label, disabled } = entry;
    return (
      <ListboxItem
        key={typeof value === "string" ? value : `${index}-${label}`}
        value={value}
        label={label}
        disabled={disabled}
      >
        {label}
      </ListboxItem>
    );
  });
}

type ListboxItemProps<T = string> = Omit<
  React.ComponentProps<typeof ListboxItemPrimitive<T>>,
  "className"
> & {
  className?: string;
};

// An option. A selected one shows a check at the end. The highlight marks the option keys act on,
// and stays apart from the selection, which can be elsewhere; the pointer only tints an option.
// Pass `label` for typing to find when the content isn't plain text.
function ListboxItem<T = string>({ className, children, ...props }: ListboxItemProps<T>) {
  return (
    <ListboxItemPrimitive<T>
      className={cn(
        "relative flex w-full min-w-0 shrink-0 cursor-default items-center gap-2 rounded-md py-1.5 ps-2 pe-8 text-sm",
        "group-data-[orientation=horizontal]/listbox:w-auto",
        "outline-none select-none",
        "hover:bg-accent/50 data-highlighted:bg-accent data-highlighted:text-accent-foreground",
        "data-disabled:pointer-events-none data-disabled:opacity-50",
        // Options without an icon line up with those that have one.
        "in-data-has-icons:not-data-has-icon:ps-8",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...(props as React.ComponentProps<typeof ListboxItemPrimitive<T>>)}
    >
      {(state) => (
        <>
          {typeof children === "function" ? children(state) : children}
          <ListboxItemIndicator className="absolute end-2 flex size-4 items-center justify-center">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </ListboxItemIndicator>
        </>
      )}
    </ListboxItemPrimitive>
  );
}

type ListboxItemIconProps = Omit<
  React.ComponentProps<typeof ListboxItemIconPrimitive>,
  "className"
> & {
  className?: string;
};

// A decorative icon before an option's text, kept out of its name and of typing. `mirror` flips it
// in right-to-left text, for icons that point a way.
function ListboxItemIcon({ className, ...props }: ListboxItemIconProps) {
  return (
    <ListboxItemIconPrimitive
      className={cn(
        "flex shrink-0 items-center text-muted-foreground data-mirror:rtl:-scale-x-100",
        className,
      )}
      {...props}
    />
  );
}

type ListboxItemContentProps = React.ComponentProps<"div">;

// Stacks an option's text over its ListboxItemDescription, beside an icon.
function ListboxItemContent({ className, ...props }: ListboxItemContentProps) {
  return (
    <div
      data-slot="listbox-item-content"
      className={cn("flex min-w-0 flex-1 flex-col gap-0.5", className)}
      {...props}
    />
  );
}

type ListboxItemDescriptionProps = React.ComponentProps<"div">;

// A second, muted line in an option. Screen readers hear it as part of the option's name.
function ListboxItemDescription({ className, ...props }: ListboxItemDescriptionProps) {
  return (
    <div
      data-slot="listbox-item-description"
      className={cn("text-xs text-muted-foreground", className)}
      {...props}
    />
  );
}

type ListboxGroupProps = Omit<React.ComponentProps<typeof ListboxGroupPrimitive>, "className"> & {
  className?: string;
};

// A group of options, named by its ListboxGroupLabel. Keys and ranges move across groups.
function ListboxGroup({ className, ...props }: ListboxGroupProps) {
  return (
    <ListboxGroupPrimitive
      className={cn(
        "flex shrink-0 flex-col",
        "group-data-[orientation=horizontal]/listbox:flex-row group-data-[orientation=horizontal]/listbox:flex-wrap group-data-[orientation=horizontal]/listbox:gap-1",
        className,
      )}
      {...props}
    />
  );
}

type ListboxGroupLabelProps = Omit<
  React.ComponentProps<typeof ListboxGroupLabelPrimitive>,
  "className"
> & {
  className?: string;
};

// The group's heading, small and muted.
function ListboxGroupLabel({ className, ...props }: ListboxGroupLabelProps) {
  return (
    <ListboxGroupLabelPrimitive
      className={cn(
        "flex items-center px-2 py-1.5 text-xs font-medium text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}

type ListboxSeparatorProps = Omit<
  React.ComponentProps<typeof ListboxSeparatorPrimitive>,
  "className"
> & {
  className?: string;
};

// A line between options or groups, edge to edge across the list, or upright in a horizontal one.
// Hidden from screen readers.
function ListboxSeparator({ className, ...props }: ListboxSeparatorProps) {
  return (
    <ListboxSeparatorPrimitive
      className={cn(
        "-mx-1 my-1 h-px shrink-0 bg-border",
        "group-data-[orientation=horizontal]/listbox:mx-0 group-data-[orientation=horizontal]/listbox:my-0 group-data-[orientation=horizontal]/listbox:h-auto group-data-[orientation=horizontal]/listbox:w-px",
        className,
      )}
      {...props}
    />
  );
}

export type {
  ListboxChangeOptions,
  ListboxController,
  ListboxData,
  ListboxGroupLabelProps,
  ListboxGroupProps,
  ListboxHighlightDetails,
  ListboxItemContentProps,
  ListboxItemDescriptionProps,
  ListboxItemIconProps,
  ListboxItemProps,
  ListboxItemState,
  ListboxItemsProps,
  ListboxProps,
  ListboxSeparatorProps,
  ListboxState,
  ListboxValue,
  ListboxValueChangeReason,
};
export {
  createListboxController,
  Listbox,
  ListboxGroup,
  ListboxGroupLabel,
  ListboxItem,
  ListboxItemContent,
  ListboxItemDescription,
  ListboxItemIcon,
  ListboxItems,
  ListboxSeparator,
};
