"use client";

import {
  AutocompleteClear as AutocompleteClearPrimitive,
  AutocompleteContent as AutocompleteContentPrimitive,
  AutocompleteEmpty as AutocompleteEmptyPrimitive,
  AutocompleteGroupLabel as AutocompleteGroupLabelPrimitive,
  AutocompleteGroup as AutocompleteGroupPrimitive,
  AutocompleteInput as AutocompleteInputPrimitive,
  AutocompleteItemIcon as AutocompleteItemIconPrimitive,
  AutocompleteItem as AutocompleteItemPrimitive,
  AutocompleteItemText as AutocompleteItemTextPrimitive,
  AutocompleteList as AutocompleteListPrimitive,
  Autocomplete as AutocompletePrimitive,
  AutocompleteSeparator as AutocompleteSeparatorPrimitive,
  AutocompleteStatus as AutocompleteStatusPrimitive,
  AutocompleteTrigger as AutocompleteTriggerPrimitive,
  type ListData,
} from "@ui-sdk/react/autocomplete";
import * as React from "react";
import { buttonVariants } from "#/components/button";
import { cn } from "#/lib/utils";

// What an AutocompleteInputGroup tells the parts around it: that it's there, so the input inside
// drops its own border, and its element, so the popup lines up with the whole box rather than
// the input alone.
type GroupContextValue = {
  group: HTMLElement | null;
  setGroup: (element: HTMLElement | null) => void;
};

const GroupContext = React.createContext<GroupContextValue>({
  group: null,
  setGroup: () => {},
});

const InGroupContext = React.createContext(false);

type AutocompleteProps = React.ComponentProps<typeof AutocompletePrimitive>;

// A text field that suggests as you type. The text is the value: choosing a suggestion fills it
// in, but anything typed is valid and submits under `name`. Use Combobox when the value has to be
// one of the options. Renders no element of its own. Inside a Field, its input takes the field's
// label, description, invalid and disabled state.
function Autocomplete({ children, ...props }: AutocompleteProps) {
  const [group, setGroup] = React.useState<HTMLElement | null>(null);
  const context = React.useMemo(() => ({ group, setGroup }), [group]);
  return (
    <GroupContext.Provider value={context}>
      <AutocompletePrimitive {...props}>{children}</AutocompletePrimitive>
    </GroupContext.Provider>
  );
}

type AutocompleteInputProps = Omit<
  React.ComponentProps<typeof AutocompleteInputPrimitive>,
  "className"
> & {
  className?: string;
};

// The text field, a combobox. On its own it looks like Input; inside an AutocompleteInputGroup it
// leaves the border and focus ring to the group. Focus stays here while arrow keys move the
// highlight through the suggestions.
function AutocompleteInput({ className, ...props }: AutocompleteInputProps) {
  const inGroup = React.useContext(InGroupContext);
  return (
    <AutocompleteInputPrimitive
      className={cn(
        inGroup
          ? "h-full w-full min-w-0 flex-1 bg-transparent text-foreground outline-none"
          : cn(
              "h-9 w-full min-w-0 rounded-lg border border-input bg-transparent bg-clip-padding px-3 text-foreground",
              "text-base shadow-xs md:text-sm dark:bg-input/30",
              "outline-none transition duration-(--duration-normal) ease-out",
              "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
              "aria-invalid:border-destructive aria-invalid:focus-visible:border-destructive",
              "aria-invalid:focus-visible:ring-destructive/30",
            ),
        "placeholder:text-muted-foreground",
        "disabled:cursor-not-allowed disabled:opacity-50",
        "[&::-webkit-search-cancel-button]:hidden",
        className,
      )}
      {...props}
    />
  );
}

type AutocompleteInputGroupProps = React.ComponentProps<"div">;

// The bordered box, like DatePickerGroup, for an input with a clear button, a trigger or an icon.
// It draws the border and focus ring for the input inside, and the popup lines up with it.
function AutocompleteInputGroup({ className, ref, ...props }: AutocompleteInputGroupProps) {
  const { setGroup } = React.useContext(GroupContext);
  const setRef = React.useCallback(
    (element: HTMLDivElement | null) => {
      setGroup(element);
      if (typeof ref === "function") ref(element);
      else if (ref) ref.current = element;
    },
    [ref, setGroup],
  );
  return (
    <InGroupContext.Provider value={true}>
      <div
        ref={setRef}
        data-slot="autocomplete-input-group"
        className={cn(
          "flex h-9 w-full min-w-0 items-center gap-1 rounded-lg border border-input bg-clip-padding ps-3 pe-1",
          "text-base shadow-xs md:text-sm dark:bg-input/30",
          "transition duration-(--duration-normal) ease-out",
          "has-[input:focus-visible]:border-ring has-[input:focus-visible]:ring-3 has-[input:focus-visible]:ring-ring/50",
          "has-[input[aria-invalid=true]]:border-destructive",
          "has-[input[aria-invalid=true]:focus-visible]:border-destructive",
          "has-[input[aria-invalid=true]:focus-visible]:ring-destructive/30",
          "has-[input:disabled]:cursor-not-allowed has-[input:disabled]:border-input/50",
          "[&>svg]:pointer-events-none [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-muted-foreground",
          className,
        )}
        {...props}
      />
    </InGroupContext.Provider>
  );
}

const iconButtonClasses = cn(
  buttonVariants({ variant: "ghost", size: "icon" }),
  "size-7 shrink-0 rounded-md text-muted-foreground hover:text-foreground",
);

type AutocompleteTriggerProps = Omit<
  React.ComponentProps<typeof AutocompleteTriggerPrimitive>,
  "className"
> & {
  className?: string;
};

// A ghost icon Button that opens and closes the suggestions without typing. It's out of the tab
// order, since the input opens them with ArrowDown. Named "Show suggestions"; pass `aria-label`
// to say what it opens.
function AutocompleteTrigger({ className, children, ...props }: AutocompleteTriggerProps) {
  return (
    <AutocompleteTriggerPrimitive
      aria-label="Show suggestions"
      className={cn(iconButtonClasses, className)}
      {...props}
    >
      {children ?? (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
          className="transition-transform duration-(--duration-fast) ease-out in-data-open:rotate-180"
        >
          <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </AutocompleteTriggerPrimitive>
  );
}

type AutocompleteClearProps = Omit<
  React.ComponentProps<typeof AutocompleteClearPrimitive>,
  "className"
> & {
  className?: string;
};

// A ghost icon Button that empties the field and keeps focus in it. It renders only while there's
// text to clear.
function AutocompleteClear({ className, children, ...props }: AutocompleteClearProps) {
  return (
    <AutocompleteClearPrimitive
      aria-label="Clear"
      className={cn(iconButtonClasses, className)}
      {...props}
    >
      {children ?? (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </AutocompleteClearPrimitive>
  );
}

type AutocompleteContentProps = Omit<
  React.ComponentProps<typeof AutocompleteContentPrimitive>,
  "className"
> & {
  className?: string;
};

// The popup, drawn like a Popover and DatePickerContent. It opens below the field at the field's
// width (the group's, inside an AutocompleteInputGroup), scaling from it, and fits the space left
// in the viewport. Without children it holds the list.
function AutocompleteContent({
  className,
  sideOffset = 4,
  anchor,
  children,
  ...props
}: AutocompleteContentProps) {
  const { group } = React.useContext(GroupContext);
  return (
    <AutocompleteContentPrimitive
      sideOffset={sideOffset}
      anchor={anchor ?? group}
      className={cn(
        "z-50 flex max-h-(--available-height) w-(--anchor-width) min-w-48 flex-col overflow-hidden",
        "rounded-xl border bg-popover p-1 text-popover-foreground shadow-edge-md outline-none",
        "origin-(--transform-origin) transition duration-(--duration-fast) ease-out",
        "data-starting-style:scale-95 data-starting-style:opacity-0",
        "data-ending-style:scale-95 data-ending-style:opacity-0",
        className,
      )}
      {...props}
    >
      {children ?? <AutocompleteList />}
    </AutocompleteContentPrimitive>
  );
}

type AutocompleteListProps = Omit<
  React.ComponentProps<typeof AutocompleteListPrimitive>,
  "className"
> & {
  className?: string;
};

// The listbox. It scrolls once it's taller than 18rem. Without children it renders the
// autocomplete's `items`, filtered, with these styled parts: strings and `{ value, label }` items,
// `{ type: "group" }` groups and `{ type: "separator" }` lines.
function AutocompleteList({ className, children, ...props }: AutocompleteListProps) {
  return (
    <AutocompleteListPrimitive
      className={cn("max-h-72 min-h-0 overflow-y-auto overscroll-contain empty:hidden", className)}
      {...props}
    >
      {children ?? ((state) => renderItems(state.items))}
    </AutocompleteListPrimitive>
  );
}

function renderItems(items: ListData<string>): React.ReactNode {
  return items.map((entry, index) => {
    if (typeof entry === "string") {
      return (
        <AutocompleteItem key={entry} value={entry}>
          <AutocompleteItemText />
        </AutocompleteItem>
      );
    }
    if ("type" in entry && entry.type === "separator") {
      return <AutocompleteSeparator key={`separator-${index}`} />;
    }
    if ("type" in entry && entry.type === "group") {
      return (
        <AutocompleteGroup key={entry.label ?? `group-${index}`}>
          {entry.label && <AutocompleteGroupLabel>{entry.label}</AutocompleteGroupLabel>}
          {renderItems(entry.items)}
        </AutocompleteGroup>
      );
    }
    return (
      <AutocompleteItem
        key={entry.value}
        value={entry.value}
        label={entry.label}
        keywords={entry.keywords}
        disabled={entry.disabled}
      >
        <AutocompleteItemText />
      </AutocompleteItem>
    );
  });
}

type AutocompleteItemProps = Omit<
  React.ComponentProps<typeof AutocompleteItemPrimitive>,
  "className"
> & {
  className?: string;
};

// A suggestion. Choosing it, with Enter or a click, fills the field with its `label`, or its
// `value` when there's none. The highlighted one gets the accent, like a Date Picker preset.
function AutocompleteItem({ className, ...props }: AutocompleteItemProps) {
  return (
    <AutocompleteItemPrimitive
      className={cn(
        "flex w-full cursor-default items-center gap-2 rounded-md px-2 py-1.5 text-sm outline-none select-none",
        "data-highlighted:bg-accent data-highlighted:text-accent-foreground",
        "data-disabled:pointer-events-none data-disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

type AutocompleteItemTextProps = Omit<
  React.ComponentProps<typeof AutocompleteItemTextPrimitive>,
  "className"
> & {
  className?: string;
};

// The suggestion's text, with the part the field's text matched in bold. Without string content
// it shows the suggestion's label.
function AutocompleteItemText({ className, ...props }: AutocompleteItemTextProps) {
  return (
    <AutocompleteItemTextPrimitive
      className={cn(
        "min-w-0 flex-1 truncate",
        "[&_mark]:bg-transparent [&_mark]:font-semibold [&_mark]:text-current",
        className,
      )}
      {...props}
    />
  );
}

type AutocompleteItemIconProps = Omit<
  React.ComponentProps<typeof AutocompleteItemIconPrimitive>,
  "className"
> & {
  className?: string;
};

// A decorative icon at the start of a suggestion. It's skipped by screen readers and filtering;
// `mirror` flips it in right-to-left text.
function AutocompleteItemIcon({ className, ...props }: AutocompleteItemIconProps) {
  return (
    <AutocompleteItemIconPrimitive
      className={cn(
        "flex size-4 shrink-0 items-center justify-center text-muted-foreground",
        "data-mirror:rtl:-scale-x-100 [&_svg]:size-4",
        className,
      )}
      {...props}
    />
  );
}

type AutocompleteGroupProps = Omit<
  React.ComponentProps<typeof AutocompleteGroupPrimitive>,
  "className"
> & {
  className?: string;
};

// Related suggestions under an AutocompleteGroupLabel. It hides while none of its items match.
function AutocompleteGroup({ className, ...props }: AutocompleteGroupProps) {
  return <AutocompleteGroupPrimitive className={cn("flex flex-col", className)} {...props} />;
}

type AutocompleteGroupLabelProps = Omit<
  React.ComponentProps<typeof AutocompleteGroupLabelPrimitive>,
  "className"
> & {
  className?: string;
};

// The group's heading, which names it.
function AutocompleteGroupLabel({ className, ...props }: AutocompleteGroupLabelProps) {
  return (
    <AutocompleteGroupLabelPrimitive
      className={cn("px-2 py-1.5 text-xs font-medium text-muted-foreground", className)}
      {...props}
    />
  );
}

type AutocompleteSeparatorProps = Omit<
  React.ComponentProps<typeof AutocompleteSeparatorPrimitive>,
  "className"
> & {
  className?: string;
};

// A line between suggestions or groups, hidden from screen readers and while filtering leaves
// nothing on one side.
function AutocompleteSeparator({ className, ...props }: AutocompleteSeparatorProps) {
  return (
    <AutocompleteSeparatorPrimitive
      className={cn("-mx-1 my-1 h-px shrink-0 bg-border", className)}
      {...props}
    />
  );
}

type AutocompleteEmptyProps = Omit<
  React.ComponentProps<typeof AutocompleteEmptyPrimitive>,
  "className"
> & {
  className?: string;
};

// Shown, and announced, while no suggestion matches. Its children can be a function of
// `{ empty, loading, query }`, to say something else while results load.
function AutocompleteEmpty({ className, ...props }: AutocompleteEmptyProps) {
  return (
    <AutocompleteEmptyPrimitive
      className={cn("px-2 py-6 text-center text-sm text-muted-foreground empty:hidden", className)}
      {...props}
    />
  );
}

type AutocompleteStatusProps = Omit<
  React.ComponentProps<typeof AutocompleteStatusPrimitive>,
  "className"
> & {
  className?: string;
};

// A polite live region above the list for loading and result counts, like "Searching…" or
// "3 cities". Its children are usually a function of `{ loading, count, status }`. It takes no
// room while it says nothing.
function AutocompleteStatus({ className, ...props }: AutocompleteStatusProps) {
  return (
    <AutocompleteStatusPrimitive
      className={cn(
        "flex items-center gap-2 text-xs text-muted-foreground not-empty:px-2 not-empty:py-1.5",
        className,
      )}
      {...props}
    />
  );
}

export type {
  AutocompleteClearProps,
  AutocompleteContentProps,
  AutocompleteEmptyProps,
  AutocompleteGroupLabelProps,
  AutocompleteGroupProps,
  AutocompleteInputGroupProps,
  AutocompleteInputProps,
  AutocompleteItemIconProps,
  AutocompleteItemProps,
  AutocompleteItemTextProps,
  AutocompleteListProps,
  AutocompleteProps,
  AutocompleteSeparatorProps,
  AutocompleteStatusProps,
  AutocompleteTriggerProps,
};
export {
  Autocomplete,
  AutocompleteClear,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteGroup,
  AutocompleteGroupLabel,
  AutocompleteInput,
  AutocompleteInputGroup,
  AutocompleteItem,
  AutocompleteItemIcon,
  AutocompleteItemText,
  AutocompleteList,
  AutocompleteSeparator,
  AutocompleteStatus,
  AutocompleteTrigger,
};
