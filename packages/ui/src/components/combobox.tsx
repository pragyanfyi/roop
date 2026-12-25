"use client";

import {
  ComboboxChip as ComboboxChipPrimitive,
  ComboboxChipRemove as ComboboxChipRemovePrimitive,
  ComboboxChipsOverflow as ComboboxChipsOverflowPrimitive,
  ComboboxChips as ComboboxChipsPrimitive,
  ComboboxClear as ComboboxClearPrimitive,
  ComboboxContent as ComboboxContentPrimitive,
  ComboboxCreate as ComboboxCreatePrimitive,
  ComboboxEmpty as ComboboxEmptyPrimitive,
  ComboboxGroupLabel as ComboboxGroupLabelPrimitive,
  ComboboxGroup as ComboboxGroupPrimitive,
  ComboboxInput as ComboboxInputPrimitive,
  ComboboxItemIcon as ComboboxItemIconPrimitive,
  ComboboxItemIndicator as ComboboxItemIndicatorPrimitive,
  ComboboxItem as ComboboxItemPrimitive,
  ComboboxItemText as ComboboxItemTextPrimitive,
  ComboboxLabel as ComboboxLabelPrimitive,
  ComboboxList as ComboboxListPrimitive,
  Combobox as ComboboxPrimitive,
  type ComboboxProps as ComboboxPrimitiveProps,
  ComboboxSelectAll as ComboboxSelectAllPrimitive,
  ComboboxSeparator as ComboboxSeparatorPrimitive,
  ComboboxStatus as ComboboxStatusPrimitive,
  ComboboxTrigger as ComboboxTriggerPrimitive,
  ComboboxValue,
  ComboboxValueIcon as ComboboxValueIconPrimitive,
  type ComboboxValueState,
  createComboboxController,
  type ListData,
} from "@ui-sdk/react/combobox";
import * as React from "react";
import { buttonVariants } from "#/components/button";
import { cn } from "#/lib/utils";

// The popup lines up with the bordered group around the input and its buttons, not just the
// input, so it's as wide as the whole control. The group registers itself here and the content
// reads it. `inGroup` tells the input to drop its own border inside the group.
type ComboboxAnchorContextValue = {
  anchor: HTMLElement | null;
  setAnchor: (element: HTMLElement | null) => void;
};

const ComboboxAnchorContext = React.createContext<ComboboxAnchorContextValue | null>(null);
const InGroupContext = React.createContext(false);
const InChipsContext = React.createContext(false);

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

type ComboboxProps<
  T = string,
  Multiple extends boolean | undefined = false,
> = ComboboxPrimitiveProps<T, Multiple> & {
  /** The input's placeholder, when the combobox renders its own parts (no children). */
  placeholder?: string;
};

// Holds the value, the query and the open state, and renders no element of its own. Without
// children it renders the parts for its `items`: a group with the input (or chips and an input,
// with `multiple`) and the trigger, then the popup with an empty message and the list. Inside a
// Field it takes the field's name and disabled state, and its input gets the label, description
// and `aria-invalid`.
function Combobox<T = string, Multiple extends boolean | undefined = false>({
  placeholder,
  children,
  ...props
}: ComboboxProps<T, Multiple>) {
  const [anchor, setAnchor] = React.useState<HTMLElement | null>(null);
  const context = React.useMemo(() => ({ anchor, setAnchor }), [anchor]);
  // TypeScript can't follow the rest of a generic union back to the primitive's props.
  const options = props as ComboboxPrimitiveProps<T, Multiple>;
  return (
    <ComboboxAnchorContext.Provider value={context}>
      <ComboboxPrimitive<T, Multiple> {...options}>
        {children ?? (
          <>
            <ComboboxInputGroup>
              {props.multiple ? (
                <ComboboxChips>
                  <ComboboxValueChips />
                  <ComboboxInput placeholder={placeholder} />
                </ComboboxChips>
              ) : (
                <ComboboxInput placeholder={placeholder} />
              )}
              <ComboboxTrigger />
            </ComboboxInputGroup>
            <ComboboxContent>
              <ComboboxEmpty />
              <ComboboxList />
            </ComboboxContent>
          </>
        )}
      </ComboboxPrimitive>
    </ComboboxAnchorContext.Provider>
  );
}

type ComboboxLabelProps = Omit<React.ComponentProps<typeof ComboboxLabelPrimitive>, "className"> & {
  className?: string;
};

// A visible label for the input, drawn like Label, for a combobox outside a Field. Inside one, use
// FieldLabel instead.
function ComboboxLabel({ className, ...props }: ComboboxLabelProps) {
  return (
    <ComboboxLabelPrimitive
      className={cn(
        "flex w-fit items-center gap-2 text-sm leading-none font-medium text-foreground select-none",
        "data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

type ComboboxInputGroupProps = React.ComponentProps<"div">;

// The bordered box, like DatePickerGroup: it draws the border and the focus ring for the input
// inside, holds the chips, clear button and trigger, and anchors the popup, so the list is as wide
// as the whole control. Disabled, it fades its border; the input and buttons fade themselves.
function ComboboxInputGroup({ className, ref, ...props }: ComboboxInputGroupProps) {
  const setAnchor = React.useContext(ComboboxAnchorContext)?.setAnchor;
  const groupRef = React.useCallback(
    (element: HTMLDivElement | null) => {
      setAnchor?.(element);
      if (typeof ref === "function") ref(element);
      else if (ref) ref.current = element;
    },
    [setAnchor, ref],
  );
  return (
    <InGroupContext.Provider value={true}>
      <div
        ref={groupRef}
        data-slot="combobox-input-group"
        className={cn(
          "flex min-h-9 w-full min-w-0 items-center gap-1 rounded-lg border border-input bg-clip-padding ps-3 pe-1",
          "text-base shadow-xs md:text-sm dark:bg-input/30",
          "transition duration-(--duration-normal) ease-out",
          "has-data-[slot=combobox-chips]:ps-1",
          "has-[input:focus-visible]:border-ring has-[input:focus-visible]:ring-3 has-[input:focus-visible]:ring-ring/50",
          "has-[input[aria-invalid=true]]:border-destructive",
          "has-[input[aria-invalid=true]:focus-visible]:border-destructive",
          "has-[input[aria-invalid=true]:focus-visible]:ring-destructive/30",
          "has-[input:disabled]:cursor-not-allowed has-[input:disabled]:border-input/50",
          className,
        )}
        {...props}
      />
    </InGroupContext.Provider>
  );
}

type ComboboxInputProps = Omit<React.ComponentProps<typeof ComboboxInputPrimitive>, "className"> & {
  className?: string;
};

// The text field that filters the list and shows the chosen item's label. On its own it looks like
// Input; inside a ComboboxInputGroup the group draws the border, and inside ComboboxChips it sits
// after the chips and takes the rest of the line.
function ComboboxInput({ className, ...props }: ComboboxInputProps) {
  const inGroup = React.useContext(InGroupContext);
  const inChips = React.useContext(InChipsContext);
  return (
    <ComboboxInputPrimitive
      className={cn(
        "w-full min-w-0 bg-transparent text-foreground outline-none",
        "placeholder:text-muted-foreground",
        "disabled:cursor-not-allowed disabled:opacity-50",
        inChips
          ? "h-6 min-w-16 flex-1 px-1"
          : inGroup
            ? "h-8 flex-1"
            : cn(
                "h-9 rounded-lg border border-input bg-clip-padding px-3",
                "text-base shadow-xs md:text-sm dark:bg-input/30",
                "transition duration-(--duration-normal) ease-out",
                "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
                "aria-invalid:border-destructive aria-invalid:focus-visible:border-destructive",
                "aria-invalid:focus-visible:ring-destructive/30",
              ),
        className,
      )}
      {...props}
    />
  );
}

const iconButtonClasses = cn(
  buttonVariants({ variant: "ghost", size: "icon" }),
  "size-7 shrink-0 rounded-md text-muted-foreground hover:text-foreground",
);

type ComboboxTriggerProps = Omit<
  React.ComponentProps<typeof ComboboxTriggerPrimitive>,
  "className"
> & {
  className?: string;
};

// A ghost icon Button that opens and closes the list. It stays out of the tab order, since the
// input opens the list too. Named "Show options"; pass `aria-label` to say what the options are.
function ComboboxTrigger({ className, children, ...props }: ComboboxTriggerProps) {
  return (
    <ComboboxTriggerPrimitive
      aria-label="Show options"
      className={cn(
        iconButtonClasses,
        "[&_svg]:transition-transform [&_svg]:duration-(--duration-fast) data-open:[&_svg]:rotate-180",
        className,
      )}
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
          <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </ComboboxTriggerPrimitive>
  );
}

type ComboboxClearProps = Omit<React.ComponentProps<typeof ComboboxClearPrimitive>, "className"> & {
  className?: string;
};

// A ghost icon Button that clears the selection and the query, keeping focus in the input. It
// renders only while there's something to clear.
function ComboboxClear({ className, children, ...props }: ComboboxClearProps) {
  return (
    <ComboboxClearPrimitive
      aria-label="Clear"
      className={cn(iconButtonClasses, className)}
      {...props}
    >
      {children ?? <XIcon />}
    </ComboboxClearPrimitive>
  );
}

type ComboboxValueIconProps = Omit<
  React.ComponentProps<typeof ComboboxValueIconPrimitive>,
  "className"
> & {
  className?: string;
};

// The selected item's ComboboxItemIcon, copied beside the input. Put it first in the group.
function ComboboxValueIcon({ className, ...props }: ComboboxValueIconProps) {
  return (
    <ComboboxValueIconPrimitive
      className={cn(
        "flex shrink-0 items-center text-muted-foreground [&_svg]:size-4 [&_svg]:shrink-0",
        className,
      )}
      {...props}
    />
  );
}

type ComboboxChipsProps = Omit<React.ComponentProps<typeof ComboboxChipsPrimitive>, "className"> & {
  className?: string;
};

// With `multiple`, holds the chips and the input on lines that wrap. The chips form a toolbar named
// by the label: arrow keys move between them, and Backspace in the empty input removes the last.
function ComboboxChips({ className, ...props }: ComboboxChipsProps) {
  return (
    <InChipsContext.Provider value={true}>
      <ComboboxChipsPrimitive
        className={cn("flex min-w-0 flex-1 flex-wrap items-center gap-1 py-1", className)}
        {...props}
      />
    </InChipsContext.Provider>
  );
}

type ComboboxChipProps<T = string> = Omit<
  React.ComponentProps<typeof ComboboxChipPrimitive<T>>,
  "className"
> & {
  className?: string;
};

// One selected value, as a secondary badge. Without children it shows the value's label and a
// ComboboxChipRemove named "Remove <label>".
function ComboboxChip<T = string>({ className, children, ...props }: ComboboxChipProps<T>) {
  return (
    <ComboboxChipPrimitive<T>
      className={cn(
        "inline-flex h-6 max-w-full min-w-0 items-center gap-1 rounded-md bg-secondary px-2 text-xs font-medium text-secondary-foreground",
        "has-data-[slot=combobox-chip-remove]:pe-0.5",
        "outline-none focus-visible:outline-1 focus-visible:outline-solid focus-visible:outline-ring focus-visible:ring-3 focus-visible:ring-ring/50",
        className,
      )}
      {...props}
    >
      {children ??
        ((state) => (
          <>
            <span className="truncate">{state.label}</span>
            <ComboboxChipRemove aria-label={`Remove ${state.label}`} />
          </>
        ))}
    </ComboboxChipPrimitive>
  );
}

type ComboboxChipRemoveProps = Omit<
  React.ComponentProps<typeof ComboboxChipRemovePrimitive>,
  "className"
> & {
  className?: string;
};

// The small x inside a chip that removes its value. Name it with `aria-label`. It renders nothing
// while the combobox is disabled or read-only.
function ComboboxChipRemove({ className, children, ...props }: ComboboxChipRemoveProps) {
  return (
    <ComboboxChipRemovePrimitive
      className={cn(
        "inline-flex size-5 shrink-0 items-center justify-center rounded-sm text-muted-foreground",
        "outline-none transition duration-(--duration-fast) ease-out",
        "hover:bg-foreground/10 hover:text-foreground",
        "focus-visible:outline-1 focus-visible:outline-solid focus-visible:outline-ring focus-visible:ring-2 focus-visible:ring-ring/50",
        "data-disabled:hidden [&_svg]:size-3",
        className,
      )}
      {...props}
    >
      {children ?? <XIcon />}
    </ComboboxChipRemovePrimitive>
  );
}

type ComboboxValueChipsProps = {
  /** Renders each selected value. Defaults to a ComboboxChip with a remove button. */
  children?: (value: unknown, label: string, index: number) => React.ReactNode;
};

// A ComboboxChip for each selected value, for a `multiple` combobox. Put it in ComboboxChips,
// before the input.
function ComboboxValueChips({ children }: ComboboxValueChipsProps) {
  return (
    <ComboboxValue>
      {(state: ComboboxValueState) =>
        Array.isArray(state.value)
          ? state.value.map((value: unknown, index) => {
              const label = state.labels[index] ?? String(value);
              return (
                <React.Fragment key={typeof value === "string" ? value : `${index}-${label}`}>
                  {children ? children(value, label, index) : <ComboboxChip value={value} />}
                </React.Fragment>
              );
            })
          : null
      }
    </ComboboxValue>
  );
}

type ComboboxChipsOverflowProps = Omit<
  React.ComponentProps<typeof ComboboxChipsOverflowPrimitive>,
  "className"
> & {
  className?: string;
};

// Keeps the chips on one line: rendered inside ComboboxChips, it hides the chips that don't fit and
// counts them, as "+2 more".
function ComboboxChipsOverflow({ className, ...props }: ComboboxChipsOverflowProps) {
  return (
    <ComboboxChipsOverflowPrimitive
      className={cn("shrink-0 px-1 text-xs font-medium text-muted-foreground", className)}
      {...props}
    />
  );
}

type ComboboxContentProps = Omit<
  React.ComponentProps<typeof ComboboxContentPrimitive>,
  "className"
> & {
  className?: string;
};

// The popup, drawn like a Popover and DatePickerContent. It opens below the ComboboxInputGroup (or
// the input, outside one), as wide as it, scaling from it, and no taller than the space left.
function ComboboxContent({ className, sideOffset = 4, anchor, ...props }: ComboboxContentProps) {
  const groupAnchor = React.useContext(ComboboxAnchorContext)?.anchor;
  return (
    <ComboboxContentPrimitive
      sideOffset={sideOffset}
      anchor={anchor ?? groupAnchor ?? undefined}
      className={cn(
        "z-50 flex max-h-(--available-height) w-(--anchor-width) min-w-48 flex-col overflow-hidden",
        "rounded-xl border bg-popover p-1 text-popover-foreground shadow-edge-md outline-none",
        "origin-(--transform-origin) transition duration-(--duration-fast) ease-out",
        "data-starting-style:scale-95 data-starting-style:opacity-0",
        "data-ending-style:scale-95 data-ending-style:opacity-0",
        className,
      )}
      {...props}
    />
  );
}

type ComboboxListProps = Omit<React.ComponentProps<typeof ComboboxListPrimitive>, "className"> & {
  className?: string;
};

// The listbox, scrolling once it's taller than 18rem. Without children it renders the combobox's
// `items`, filtered, as styled items, groups and separators.
function ComboboxList({ className, children, ...props }: ComboboxListProps) {
  return (
    <ComboboxListPrimitive
      className={cn("max-h-72 min-h-0 scroll-py-1 overflow-y-auto overscroll-contain", className)}
      {...props}
    >
      {children ?? ((state) => <ComboboxItems items={state.items} />)}
    </ComboboxListPrimitive>
  );
}

type ComboboxItemsProps = {
  items: ListData<unknown>;
};

// Renders items given as data with roop's parts. ComboboxList uses it when it has no children.
function ComboboxItems({ items }: ComboboxItemsProps) {
  return items.map((entry, index) => {
    if (typeof entry === "string") {
      return (
        <ComboboxItem key={entry} value={entry}>
          {entry}
        </ComboboxItem>
      );
    }
    if ("type" in entry && entry.type === "separator") {
      return <ComboboxSeparator key={`separator-${index}`} />;
    }
    if ("type" in entry && entry.type === "group") {
      return (
        <ComboboxGroup key={`group-${entry.label ?? index}`}>
          {entry.label && <ComboboxGroupLabel>{entry.label}</ComboboxGroupLabel>}
          <ComboboxItems items={entry.items} />
        </ComboboxGroup>
      );
    }
    const { value, label, disabled, keywords } = entry;
    return (
      <ComboboxItem
        key={typeof value === "string" ? value : `${index}-${label}`}
        value={value}
        label={label}
        disabled={disabled}
        keywords={keywords}
      >
        {label}
      </ComboboxItem>
    );
  });
}

// What an option looks like: the item, the select-all and the create option share it. The
// highlight follows the keyboard or the pointer while focus stays in the input, so it's drawn with
// `data-highlighted`, not `:focus`.
const optionClasses = cn(
  "relative flex w-full cursor-default items-center gap-2 rounded-md py-1.5 ps-2 pe-8 text-sm outline-none select-none",
  "data-highlighted:bg-accent data-highlighted:text-accent-foreground",
  "data-disabled:pointer-events-none data-disabled:opacity-50",
  "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
);

const indicatorClasses =
  "pointer-events-none absolute end-2 flex size-4 items-center justify-center";

type ComboboxItemProps<T = string> = Omit<
  React.ComponentProps<typeof ComboboxItemPrimitive<T>>,
  "className"
> & {
  className?: string;
};

// An option, with a check at its end while it's selected. Pressing it selects it, or toggles it
// with `multiple`. Pass `label` when the content isn't plain text, and `keywords` for more words
// to match. Disabled items are skipped by the arrow keys.
function ComboboxItem<T = string>({ className, children, ...props }: ComboboxItemProps<T>) {
  return (
    <ComboboxItemPrimitive<T> className={cn(optionClasses, className)} {...props}>
      {(state) => (
        <>
          {typeof children === "function" ? children(state) : children}
          <ComboboxItemIndicatorPrimitive className={indicatorClasses}>
            <CheckIcon />
          </ComboboxItemIndicatorPrimitive>
        </>
      )}
    </ComboboxItemPrimitive>
  );
}

type ComboboxItemTextProps = Omit<
  React.ComponentProps<typeof ComboboxItemTextPrimitive>,
  "className"
> & {
  className?: string;
};

// The item's label, with the part the query matched marked in the foreground's weight rather than
// the browser's highlighter.
function ComboboxItemText({ className, ...props }: ComboboxItemTextProps) {
  return (
    <ComboboxItemTextPrimitive
      className={cn(
        "min-w-0 flex-1 truncate",
        "[&_mark]:bg-transparent [&_mark]:font-semibold [&_mark]:text-current",
        className,
      )}
      {...props}
    />
  );
}

type ComboboxItemIconProps = Omit<
  React.ComponentProps<typeof ComboboxItemIconPrimitive>,
  "className"
> & {
  className?: string;
};

// A decorative icon before an item's text, kept out of its name and of filtering. `mirror` flips
// it in right-to-left text, for icons that point a way.
function ComboboxItemIcon({ className, ...props }: ComboboxItemIconProps) {
  return (
    <ComboboxItemIconPrimitive
      className={cn(
        "flex shrink-0 items-center text-muted-foreground data-mirror:rtl:-scale-x-100",
        className,
      )}
      {...props}
    />
  );
}

type ComboboxGroupProps = Omit<React.ComponentProps<typeof ComboboxGroupPrimitive>, "className"> & {
  className?: string;
};

// A group of items, named by its ComboboxGroupLabel. It hides while none of its items match.
function ComboboxGroup({ className, ...props }: ComboboxGroupProps) {
  return <ComboboxGroupPrimitive className={cn("flex flex-col", className)} {...props} />;
}

type ComboboxGroupLabelProps = Omit<
  React.ComponentProps<typeof ComboboxGroupLabelPrimitive>,
  "className"
> & {
  className?: string;
};

function ComboboxGroupLabel({ className, ...props }: ComboboxGroupLabelProps) {
  return (
    <ComboboxGroupLabelPrimitive
      className={cn("px-2 py-1.5 text-xs font-medium text-muted-foreground", className)}
      {...props}
    />
  );
}

type ComboboxSeparatorProps = Omit<
  React.ComponentProps<typeof ComboboxSeparatorPrimitive>,
  "className"
> & {
  className?: string;
};

// A line between items or groups. It hides with the groups around it while filtering.
function ComboboxSeparator({ className, ...props }: ComboboxSeparatorProps) {
  return (
    <ComboboxSeparatorPrimitive
      className={cn("-mx-1 my-1 h-px shrink-0 bg-border", className)}
      {...props}
    />
  );
}

type ComboboxEmptyProps = Omit<React.ComponentProps<typeof ComboboxEmptyPrimitive>, "className"> & {
  className?: string;
};

// Shown while no item matches, and announced when it appears. It stays in the page as a live
// region, so it only takes up room while it has something to say. Says "No results found." unless
// given children.
function ComboboxEmpty({ className, children, ...props }: ComboboxEmptyProps) {
  return (
    <ComboboxEmptyPrimitive
      className={cn(
        "shrink-0 text-center text-sm text-muted-foreground",
        "data-empty:py-6 data-loading:py-6",
        className,
      )}
      {...props}
    >
      {children ?? "No results found."}
    </ComboboxEmptyPrimitive>
  );
}

type ComboboxStatusProps = Omit<
  React.ComponentProps<typeof ComboboxStatusPrimitive>,
  "className"
> & {
  className?: string;
};

// A polite live region for loading and result counts, usually a function of its state.
function ComboboxStatus({ className, ...props }: ComboboxStatusProps) {
  return (
    <ComboboxStatusPrimitive
      className={cn("shrink-0 px-2 py-1.5 text-sm text-muted-foreground empty:p-0", className)}
      {...props}
    />
  );
}

type ComboboxSelectAllProps = Omit<
  React.ComponentProps<typeof ComboboxSelectAllPrimitive>,
  "className"
> & {
  className?: string;
};

// With `multiple`, an option that selects every matching, enabled item: in its group inside a
// ComboboxGroup, or in the whole list. It shows a check while all are selected and a dash while
// some are. Says "Select all" unless given children.
function ComboboxSelectAll({ className, children, ...props }: ComboboxSelectAllProps) {
  return (
    <ComboboxSelectAllPrimitive className={cn(optionClasses, "font-medium", className)} {...props}>
      {(state) => (
        <>
          {typeof children === "function" ? children(state) : (children ?? "Select all")}
          {(state.checked || state.indeterminate) && (
            <span aria-hidden="true" className={indicatorClasses}>
              {state.checked ? (
                <CheckIcon />
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14" strokeLinecap="round" />
                </svg>
              )}
            </span>
          )}
        </>
      )}
    </ComboboxSelectAllPrimitive>
  );
}

type ComboboxCreateProps = Omit<
  React.ComponentProps<typeof ComboboxCreatePrimitive>,
  "className"
> & {
  className?: string;
};

// An option that offers the query as a new item while it matches no label exactly. `onCreate`
// saves it; return a Promise to show it pending. Says "Create “<query>”" unless given children.
function ComboboxCreate({ className, children, ...props }: ComboboxCreateProps) {
  return (
    <ComboboxCreatePrimitive
      className={cn(optionClasses, "data-pending:opacity-50", className)}
      {...props}
    >
      {(state) =>
        typeof children === "function" ? (
          children(state)
        ) : (
          <>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
              className="size-4 text-muted-foreground"
            >
              <path d="M12 5v14M5 12h14" strokeLinecap="round" />
            </svg>
            {children ?? (state.pending ? `Creating “${state.query}”…` : `Create “${state.query}”`)}
          </>
        )
      }
    </ComboboxCreatePrimitive>
  );
}

export type {
  ComboboxChipProps,
  ComboboxChipRemoveProps,
  ComboboxChipsOverflowProps,
  ComboboxChipsProps,
  ComboboxClearProps,
  ComboboxContentProps,
  ComboboxCreateProps,
  ComboboxEmptyProps,
  ComboboxGroupLabelProps,
  ComboboxGroupProps,
  ComboboxInputGroupProps,
  ComboboxInputProps,
  ComboboxItemIconProps,
  ComboboxItemProps,
  ComboboxItemsProps,
  ComboboxItemTextProps,
  ComboboxLabelProps,
  ComboboxListProps,
  ComboboxProps,
  ComboboxSelectAllProps,
  ComboboxSeparatorProps,
  ComboboxStatusProps,
  ComboboxTriggerProps,
  ComboboxValueChipsProps,
  ComboboxValueIconProps,
};
export {
  Combobox,
  ComboboxChip,
  ComboboxChipRemove,
  ComboboxChips,
  ComboboxChipsOverflow,
  ComboboxClear,
  ComboboxContent,
  ComboboxCreate,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxGroupLabel,
  ComboboxInput,
  ComboboxInputGroup,
  ComboboxItem,
  ComboboxItemIcon,
  ComboboxItems,
  ComboboxItemText,
  ComboboxLabel,
  ComboboxList,
  ComboboxSelectAll,
  ComboboxSeparator,
  ComboboxStatus,
  ComboboxTrigger,
  ComboboxValue,
  ComboboxValueChips,
  ComboboxValueIcon,
  createComboboxController,
};
