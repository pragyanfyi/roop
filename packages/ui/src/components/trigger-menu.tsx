"use client";

import {
  createTriggerMenuController,
  type TextEditorAdapter,
  type TriggerArgument,
  type TriggerDefinition,
  TriggerMenuContent as TriggerMenuContentPrimitive,
  type TriggerMenuController,
  type TriggerMenuData,
  type TriggerMenuDataGroup,
  type TriggerMenuDataItem,
  TriggerMenuEmpty as TriggerMenuEmptyPrimitive,
  TriggerMenuGroupLabel as TriggerMenuGroupLabelPrimitive,
  TriggerMenuGroup as TriggerMenuGroupPrimitive,
  TriggerMenuHint as TriggerMenuHintPrimitive,
  TriggerMenuInput as TriggerMenuInputPrimitive,
  TriggerMenuItemIcon as TriggerMenuItemIconPrimitive,
  TriggerMenuItem as TriggerMenuItemPrimitive,
  TriggerMenuList as TriggerMenuListPrimitive,
  TriggerMenu as TriggerMenuPrimitive,
  type TriggerMenuProps,
  type TriggerMenuSelectDetails,
  TriggerMenuSeparator as TriggerMenuSeparatorPrimitive,
  TriggerMenuStatus as TriggerMenuStatusPrimitive,
  textFieldAdapter,
} from "@ui-sdk/react/trigger-menu";
import * as React from "react";
import { cn } from "#/lib/utils";

// How a TriggerMenuContent tells its TriggerMenu it's there, so the menu stops rendering a
// default one. Wherever the content sits, even inside another component, it registers here.
const PlaceContext = React.createContext<(() => () => void) | null>(null);

// Suggestions that open at the caret when a trigger like `@`, `/` or `#` is typed, narrow as you
// type and insert the choice into the text. `triggers` says what each one lists, as data or a
// loader. Renders no element of its own. Put a TriggerMenuInput inside for the field, or put the
// whole menu inside a Token Input, whose editor it suggests tokens into. Without a
// TriggerMenuContent it renders the current trigger's items in a styled popup.
function TriggerMenu<T = string>({ children, ...props }: TriggerMenuProps<T>) {
  const [placed, setPlaced] = React.useState(0);
  const register = React.useCallback(() => {
    setPlaced((count) => count + 1);
    return () => setPlaced((count) => count - 1);
  }, []);
  return (
    <TriggerMenuPrimitive<T> {...props}>
      <PlaceContext.Provider value={register}>{children}</PlaceContext.Provider>
      {placed === 0 && (
        <PlaceContext.Provider value={null}>
          <TriggerMenuContent />
        </PlaceContext.Provider>
      )}
    </TriggerMenuPrimitive>
  );
}

type TriggerMenuInputProps = Omit<
  React.ComponentProps<typeof TriggerMenuInputPrimitive>,
  "className"
> & {
  className?: string;
};

const fieldClasses = cn(
  "w-full min-w-0 rounded-lg border border-input bg-transparent bg-clip-padding px-3 text-foreground",
  "text-base shadow-xs md:text-sm dark:bg-input/30",
  "outline-none transition duration-(--duration-normal) ease-out",
  "placeholder:text-muted-foreground",
  "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
  "aria-invalid:border-destructive aria-invalid:focus-visible:border-destructive",
  "aria-invalid:focus-visible:ring-destructive/30",
  "disabled:cursor-not-allowed disabled:opacity-50",
);

// The field the menu suggests into. It's a textarea that looks like Textarea, or, with
// `render={<input />}`, a single line that looks like Input. Focus stays here while arrow keys move
// the highlight. Inside a Field it takes the field's label, description, invalid and disabled
// state.
function TriggerMenuInput({ className, render, ...props }: TriggerMenuInputProps) {
  const singleLine = React.isValidElement(render) && render.type === "input";
  return (
    <TriggerMenuInputPrimitive
      render={render}
      className={cn(
        fieldClasses,
        singleLine ? "h-9" : "min-h-16 resize-y py-2",
        "[&::-webkit-search-cancel-button]:hidden",
        className,
      )}
      {...props}
    />
  );
}

type TriggerMenuContentProps = Omit<
  React.ComponentProps<typeof TriggerMenuContentPrimitive>,
  "className"
> & {
  className?: string;
};

// The popup, drawn like a Popover and the Combobox and Autocomplete lists. It opens just below the
// trigger at the caret, lined up with it, scaling from it, and flips above when there's no room.
// `side`, `align`, the offsets and `anchor` place it elsewhere. Without children it holds the
// list, and says "Loading…" while a loader runs with nothing to show yet.
function TriggerMenuContent({ className, children, ...props }: TriggerMenuContentProps) {
  const register = React.useContext(PlaceContext);
  React.useLayoutEffect(() => register?.(), [register]);
  return (
    <TriggerMenuContentPrimitive
      className={cn(
        "z-50 flex max-h-(--available-height) w-64 max-w-(--available-width) flex-col overflow-hidden",
        "rounded-xl border bg-popover p-1 text-popover-foreground shadow-edge-md outline-none",
        "origin-(--transform-origin) transition duration-(--duration-fast) ease-out",
        "data-starting-style:scale-95 data-starting-style:opacity-0",
        "data-ending-style:scale-95 data-ending-style:opacity-0",
        className,
      )}
      {...props}
    >
      {children ?? (
        <>
          <TriggerMenuStatus>
            {(state) => (state.loading && state.count === 0 ? "Loading…" : "")}
          </TriggerMenuStatus>
          <TriggerMenuList />
        </>
      )}
    </TriggerMenuContentPrimitive>
  );
}

type TriggerMenuListProps = Omit<
  React.ComponentProps<typeof TriggerMenuListPrimitive>,
  "className"
> & {
  className?: string;
};

// The listbox, scrolling once it's taller than 18rem. Without children it renders the current
// trigger's items, filtered, as styled items, groups and separators. Results that are about to be
// replaced fade while newer ones load.
function TriggerMenuList({ className, children, ...props }: TriggerMenuListProps) {
  return (
    <TriggerMenuListPrimitive
      className={cn(
        "max-h-72 min-h-0 scroll-py-1 overflow-y-auto overscroll-contain empty:hidden",
        "transition-opacity duration-(--duration-fast) aria-busy:opacity-60",
        className,
      )}
      {...props}
    >
      {children ?? ((state) => <TriggerMenuItems items={state.items} />)}
    </TriggerMenuListPrimitive>
  );
}

type TriggerMenuItemsProps = {
  items: TriggerMenuData<unknown>;
};

// Renders items given as data with roop's parts. TriggerMenuList uses it when it has no children.
function TriggerMenuItems({ items }: TriggerMenuItemsProps) {
  return items.map((entry, index) => {
    if (typeof entry === "string") {
      return (
        <TriggerMenuItem key={entry} value={entry}>
          {entry}
        </TriggerMenuItem>
      );
    }
    if ("type" in entry && entry.type === "separator") {
      return <TriggerMenuSeparator key={`separator-${index}`} />;
    }
    if ("type" in entry && entry.type === "group") {
      return (
        <TriggerMenuGroup key={`group-${entry.label ?? index}`}>
          {entry.label && <TriggerMenuGroupLabel>{entry.label}</TriggerMenuGroupLabel>}
          <TriggerMenuItems items={entry.items} />
        </TriggerMenuGroup>
      );
    }
    const { value, label, disabled, keywords } = entry as TriggerMenuDataItem<unknown>;
    return (
      <TriggerMenuItem
        key={typeof value === "string" ? value : `${index}-${label}`}
        value={value}
        label={label}
        disabled={disabled}
        keywords={keywords}
      >
        {label}
      </TriggerMenuItem>
    );
  });
}

type TriggerMenuItemProps<T = string> = Omit<
  React.ComponentProps<typeof TriggerMenuItemPrimitive<T>>,
  "className"
> & {
  className?: string;
};

// A suggestion. Choosing it, with Enter, Tab or a click, inserts its `label` (or its text) after
// the trigger. The highlight follows the keyboard or the pointer while focus stays in the field,
// so it's drawn with `data-highlighted`, in the accent. While any item has an icon, items without
// one keep its space.
function TriggerMenuItem<T = string>({ className, ...props }: TriggerMenuItemProps<T>) {
  return (
    <TriggerMenuItemPrimitive<T>
      className={cn(
        "flex w-full cursor-default items-center gap-2 rounded-md px-2 py-1.5 text-sm outline-none select-none",
        "data-highlighted:bg-accent data-highlighted:text-accent-foreground",
        "data-disabled:pointer-events-none data-disabled:opacity-50",
        "in-data-has-icons:not-data-has-icon:ps-8",
        className,
      )}
      {...props}
    />
  );
}

type TriggerMenuItemIconProps = Omit<
  React.ComponentProps<typeof TriggerMenuItemIconPrimitive>,
  "className"
> & {
  className?: string;
};

// A decorative icon at the start of a suggestion. Screen readers, filtering and the inserted text
// skip it; `mirror` flips it in right-to-left text.
function TriggerMenuItemIcon({ className, ...props }: TriggerMenuItemIconProps) {
  return (
    <TriggerMenuItemIconPrimitive
      className={cn(
        "flex size-4 shrink-0 items-center justify-center text-muted-foreground",
        "data-mirror:rtl:-scale-x-100 [&_svg]:size-4",
        className,
      )}
      {...props}
    />
  );
}

type TriggerMenuGroupProps = Omit<
  React.ComponentProps<typeof TriggerMenuGroupPrimitive>,
  "className"
> & {
  className?: string;
};

// Related suggestions under a TriggerMenuGroupLabel.
function TriggerMenuGroup({ className, ...props }: TriggerMenuGroupProps) {
  return <TriggerMenuGroupPrimitive className={cn("flex flex-col", className)} {...props} />;
}

type TriggerMenuGroupLabelProps = Omit<
  React.ComponentProps<typeof TriggerMenuGroupLabelPrimitive>,
  "className"
> & {
  className?: string;
};

// The group's heading, which names it.
function TriggerMenuGroupLabel({ className, ...props }: TriggerMenuGroupLabelProps) {
  return (
    <TriggerMenuGroupLabelPrimitive
      className={cn("px-2 py-1.5 text-xs font-medium text-muted-foreground", className)}
      {...props}
    />
  );
}

type TriggerMenuSeparatorProps = Omit<
  React.ComponentProps<typeof TriggerMenuSeparatorPrimitive>,
  "className"
> & {
  className?: string;
};

// A line between suggestions or groups, hidden from screen readers.
function TriggerMenuSeparator({ className, ...props }: TriggerMenuSeparatorProps) {
  return (
    <TriggerMenuSeparatorPrimitive
      className={cn("-mx-1 my-1 h-px shrink-0 bg-border", className)}
      {...props}
    />
  );
}

type TriggerMenuEmptyProps = Omit<
  React.ComponentProps<typeof TriggerMenuEmptyPrimitive>,
  "className"
> & {
  className?: string;
};

// Shown while no suggestion matches. Rendering it keeps the menu open with no matches; without
// it, the menu closes until something matches. Says "No results found." unless given children,
// which can be a function of `{ empty, loading, query }`.
function TriggerMenuEmpty({ className, children, ...props }: TriggerMenuEmptyProps) {
  return (
    <TriggerMenuEmptyPrimitive
      className={cn(
        "shrink-0 px-2 py-6 text-center text-sm text-muted-foreground empty:hidden",
        className,
      )}
      {...props}
    >
      {children ?? "No results found."}
    </TriggerMenuEmptyPrimitive>
  );
}

type TriggerMenuStatusProps = Omit<
  React.ComponentProps<typeof TriggerMenuStatusPrimitive>,
  "className"
> & {
  className?: string;
};

// A polite live region. Without children it tells screen readers the count and the keys once
// typing pauses, and is visually hidden, so put one beside the field. With children, usually a
// function of `{ loading, count, argument }`, it's a line at the top of the popup, like
// "Loading channels…", and takes no room while it says nothing.
function TriggerMenuStatus({ className, children, ...props }: TriggerMenuStatusProps) {
  return (
    <TriggerMenuStatusPrimitive
      className={cn(
        children === undefined
          ? "sr-only"
          : "flex shrink-0 items-center gap-2 text-xs text-muted-foreground not-empty:px-2 not-empty:py-1.5",
        className,
      )}
      {...props}
    >
      {children}
    </TriggerMenuStatusPrimitive>
  );
}

type TriggerMenuHintProps = Omit<
  React.ComponentProps<typeof TriggerMenuHintPrimitive>,
  "className"
> & {
  className?: string;
};

// Ghost text at the caret for a command's arguments still to type, like `<status> [until]`. It's
// placed beside the caret for you, in the field's text size, and hidden from screen readers.
function TriggerMenuHint({ className, ...props }: TriggerMenuHintProps) {
  return (
    <TriggerMenuHintPrimitive
      className={cn(
        "z-10 text-base whitespace-pre text-muted-foreground select-none md:text-sm",
        className,
      )}
      {...props}
    />
  );
}

export type {
  TextEditorAdapter,
  TriggerArgument,
  TriggerDefinition,
  TriggerMenuContentProps,
  TriggerMenuController,
  TriggerMenuData,
  TriggerMenuDataGroup,
  TriggerMenuDataItem,
  TriggerMenuEmptyProps,
  TriggerMenuGroupLabelProps,
  TriggerMenuGroupProps,
  TriggerMenuHintProps,
  TriggerMenuInputProps,
  TriggerMenuItemIconProps,
  TriggerMenuItemProps,
  TriggerMenuItemsProps,
  TriggerMenuListProps,
  TriggerMenuProps,
  TriggerMenuSelectDetails,
  TriggerMenuSeparatorProps,
  TriggerMenuStatusProps,
};
export {
  createTriggerMenuController,
  TriggerMenu,
  TriggerMenuContent,
  TriggerMenuEmpty,
  TriggerMenuGroup,
  TriggerMenuGroupLabel,
  TriggerMenuHint,
  TriggerMenuInput,
  TriggerMenuItem,
  TriggerMenuItemIcon,
  TriggerMenuItems,
  TriggerMenuList,
  TriggerMenuSeparator,
  TriggerMenuStatus,
  textFieldAdapter,
};
