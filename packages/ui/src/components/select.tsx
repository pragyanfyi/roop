"use client";

import {
  type ListData,
  SelectContent as SelectContentPrimitive,
  SelectEmpty as SelectEmptyPrimitive,
  SelectGroupLabel as SelectGroupLabelPrimitive,
  SelectGroup as SelectGroupPrimitive,
  SelectInput as SelectInputPrimitive,
  SelectItemIndicator,
  SelectItem as SelectItemPrimitive,
  SelectItemText,
  SelectList as SelectListPrimitive,
  Select as SelectPrimitive,
  SelectSeparator as SelectSeparatorPrimitive,
  SelectTrigger as SelectTriggerPrimitive,
  SelectValue as SelectValuePrimitive,
} from "@ui-sdk/react/select";
import type * as React from "react";
import { cn } from "#/lib/utils";

type SelectProps<T = string, Multiple extends boolean | undefined = false> = React.ComponentProps<
  typeof SelectPrimitive<T, Multiple>
>;

// Holds the value, one item's value or `null` (a list with `multiple`), and submits it under
// `name`. It renders no element of its own. Without children it renders the trigger and the popup,
// which lists the `items` passed as data. Inside a Field its trigger takes the field's label,
// description, invalid and disabled state.
function Select<T = string, Multiple extends boolean | undefined = false>({
  children,
  ...props
}: SelectProps<T, Multiple>) {
  return (
    <SelectPrimitive<T, Multiple> {...(props as SelectProps<T, Multiple>)}>
      {children ?? (
        <>
          <SelectTrigger />
          <SelectContent />
        </>
      )}
    </SelectPrimitive>
  );
}

type SelectTriggerProps = Omit<
  React.ComponentProps<typeof SelectTriggerPrimitive>,
  "className" | "children"
> & {
  className?: string;
  children?: React.ReactNode;
};

// A button drawn like Input, with the value and a chevron. It's a combobox that opens the list;
// typing on it while closed picks the next item that matches. Name it with a Field's label, or
// `aria-label`.
function SelectTrigger({ className, children, ...props }: SelectTriggerProps) {
  return (
    <SelectTriggerPrimitive
      className={cn(
        "flex h-9 w-full min-w-0 items-center gap-2 rounded-lg border border-input bg-transparent bg-clip-padding ps-3 pe-2.5 text-start text-sm text-foreground",
        "shadow-xs dark:bg-input/30",
        "outline-none transition duration-(--duration-normal) ease-out",
        "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
        "aria-invalid:border-destructive aria-invalid:focus-visible:border-destructive",
        "aria-invalid:focus-visible:ring-destructive/30",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    >
      {children ?? <SelectValue />}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
        className="ms-auto size-4 shrink-0 text-muted-foreground"
      >
        <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </SelectTriggerPrimitive>
  );
}

type SelectValueProps = Omit<React.ComponentProps<typeof SelectValuePrimitive>, "className"> & {
  className?: string;
};

// The selected item's label, or the placeholder, muted, while nothing is selected. With
// `multiple`, the labels joined; `maxLabels` counts the rest, as in "Apple, Banana and 2 more".
function SelectValue({ className, ...props }: SelectValueProps) {
  return (
    <SelectValuePrimitive
      className={cn("min-w-0 flex-1 truncate", "data-placeholder:text-muted-foreground", className)}
      {...props}
    />
  );
}

type SelectContentProps = Omit<
  React.ComponentProps<typeof SelectContentPrimitive>,
  "className" | "children"
> & {
  className?: string;
  children?: React.ReactNode;
};

// The popup, drawn like a Popover, at least as wide as the trigger and no taller than the room
// it has. It opens below the trigger, scaling from it. Without children it lists the select's
// `items`; with a SelectInput, put the items in a SelectList.
function SelectContent({ className, children, ...props }: SelectContentProps) {
  return (
    <SelectContentPrimitive
      className={cn(
        "z-50 flex max-h-(--available-height) min-w-(--anchor-width) flex-col overflow-y-auto overscroll-contain",
        "rounded-xl border bg-popover p-1 text-popover-foreground shadow-edge-md outline-none",
        "origin-(--transform-origin) transition duration-(--duration-fast) ease-out",
        "data-starting-style:scale-95 data-starting-style:opacity-0",
        "data-ending-style:scale-95 data-ending-style:opacity-0",
        className,
      )}
      {...props}
    >
      {children ?? ((state) => <SelectItems items={state.items} />)}
    </SelectContentPrimitive>
  );
}

type SelectListProps = Omit<
  React.ComponentProps<typeof SelectListPrimitive>,
  "className" | "children"
> & {
  className?: string;
  children?: React.ReactNode;
};

// The listbox, when the popup holds more than items, like a SelectInput above them. It scrolls on
// its own, so the search field stays put. Without children it lists the `items` that match.
function SelectList({ className, children, ...props }: SelectListProps) {
  return (
    <SelectListPrimitive
      className={cn("max-h-72 min-h-0 overflow-y-auto overscroll-contain outline-none", className)}
      {...props}
    >
      {children ?? ((state) => <SelectItems items={state.items} />)}
    </SelectListPrimitive>
  );
}

type SelectInputProps = Omit<React.ComponentProps<typeof SelectInputPrimitive>, "className"> & {
  className?: string;
};

// A search field at the top of the popup that filters the list while focus stays in it. Drawn like
// CommandInput: a row with a search icon and a border below, edge to edge across the popup, with
// the caret to show its focus. Name it with `aria-label`.
function SelectInput({ className, ...props }: SelectInputProps) {
  return (
    <div
      data-slot="select-input-wrapper"
      className="-mx-1 -mt-1 mb-1 flex h-10 shrink-0 items-center gap-2 border-b px-3"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="size-4 shrink-0 text-muted-foreground"
      >
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </svg>
      <SelectInputPrimitive
        className={cn(
          "h-full w-full min-w-0 bg-transparent text-base text-foreground outline-none md:text-sm",
          "placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50",
          className,
        )}
        {...props}
      />
    </div>
  );
}

type SelectItemProps<T = string> = Omit<
  React.ComponentProps<typeof SelectItemPrimitive<T>>,
  "className" | "children"
> & {
  className?: string;
  children?: React.ReactNode;
};

// An option. The highlighted one, by keyboard or pointer, gets the accent, and a selected one
// shows a check at the end. Plain text is wrapped in SelectItemText, so a search's match is
// marked; pass `label` when the content isn't plain text.
function SelectItem<T = string>({ className, children, ...props }: SelectItemProps<T>) {
  return (
    <SelectItemPrimitive<T>
      className={cn(
        "relative flex w-full min-w-0 cursor-default items-center gap-2 rounded-md py-1.5 ps-2 pe-8 text-sm text-foreground",
        "outline-none select-none",
        "data-highlighted:bg-accent data-highlighted:text-accent-foreground",
        "data-disabled:pointer-events-none data-disabled:opacity-50",
        "[&_mark]:bg-transparent [&_mark]:font-semibold [&_mark]:text-current",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...(props as React.ComponentProps<typeof SelectItemPrimitive<T>>)}
    >
      {typeof children === "string" ? <SelectItemText>{children}</SelectItemText> : children}
      <SelectItemIndicator className="absolute end-2 flex size-4 items-center justify-center">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </SelectItemIndicator>
    </SelectItemPrimitive>
  );
}

type SelectGroupProps = Omit<React.ComponentProps<typeof SelectGroupPrimitive>, "className"> & {
  className?: string;
};

// A group of items, named by its SelectGroupLabel. It hides while a search matches none of them.
function SelectGroup({ className, ...props }: SelectGroupProps) {
  return <SelectGroupPrimitive className={cn("flex flex-col", className)} {...props} />;
}

type SelectGroupLabelProps = Omit<
  React.ComponentProps<typeof SelectGroupLabelPrimitive>,
  "className"
> & {
  className?: string;
};

// The group's heading, small and muted.
function SelectGroupLabel({ className, ...props }: SelectGroupLabelProps) {
  return (
    <SelectGroupLabelPrimitive
      className={cn("px-2 py-1.5 text-xs font-medium text-muted-foreground", className)}
      {...props}
    />
  );
}

type SelectSeparatorProps = Omit<
  React.ComponentProps<typeof SelectSeparatorPrimitive>,
  "className"
> & {
  className?: string;
};

// A line between items or groups, edge to edge across the popup. Hidden from screen readers.
function SelectSeparator({ className, ...props }: SelectSeparatorProps) {
  return (
    <SelectSeparatorPrimitive
      className={cn("-mx-1 my-1 h-px shrink-0 bg-border", className)}
      {...props}
    />
  );
}

type SelectEmptyProps = Omit<React.ComponentProps<typeof SelectEmptyPrimitive>, "className"> & {
  className?: string;
};

// Shown while a search matches nothing. It stays in the page as a live region, so its message is
// announced when it appears, and takes up no room until then.
function SelectEmpty({ className, ...props }: SelectEmptyProps) {
  return (
    <SelectEmptyPrimitive
      className={cn("px-2 py-6 text-center text-sm text-muted-foreground empty:p-0", className)}
      {...props}
    />
  );
}

// Renders `items` given as data with the styled parts: strings and `{ value, label }` items,
// `{ type: "group" }` groups and `{ type: "separator" }` lines.
function SelectItems({ items }: { items: ListData<unknown> }) {
  return items.map((entry, index) => {
    if (typeof entry === "string") {
      return (
        <SelectItem key={entry} value={entry}>
          {entry}
        </SelectItem>
      );
    }
    if (isSeparator(entry)) {
      return <SelectSeparator key={`separator-${index}`} />;
    }
    if (isGroup(entry)) {
      return (
        <SelectGroup key={`group-${index}`}>
          {entry.label && <SelectGroupLabel>{entry.label}</SelectGroupLabel>}
          <SelectItems items={entry.items as ListData<unknown>} />
        </SelectGroup>
      );
    }
    return (
      <SelectItem
        key={`item-${index}`}
        value={entry.value}
        label={entry.label}
        disabled={entry.disabled}
      >
        {entry.label}
      </SelectItem>
    );
  });
}

type Entry = ListData<unknown>[number];

function isSeparator(entry: Entry): entry is Extract<Entry, { type: "separator" }> {
  return (
    typeof entry === "object" && entry !== null && "type" in entry && entry.type === "separator"
  );
}

function isGroup(entry: Entry): entry is Extract<Entry, { type: "group" }> {
  return typeof entry === "object" && entry !== null && "type" in entry && entry.type === "group";
}

export type {
  SelectContentProps,
  SelectEmptyProps,
  SelectGroupLabelProps,
  SelectGroupProps,
  SelectInputProps,
  SelectItemProps,
  SelectListProps,
  SelectProps,
  SelectSeparatorProps,
  SelectTriggerProps,
  SelectValueProps,
};
export {
  Select,
  SelectContent,
  SelectEmpty,
  SelectGroup,
  SelectGroupLabel,
  SelectInput,
  SelectItem,
  SelectList,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
};
