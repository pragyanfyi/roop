"use client";

import {
  type CommandData,
  CommandEmpty as CommandEmptyPrimitive,
  CommandGroupLabel as CommandGroupLabelPrimitive,
  CommandGroup as CommandGroupPrimitive,
  CommandInput as CommandInputPrimitive,
  CommandItemIcon as CommandItemIconPrimitive,
  CommandItem as CommandItemPrimitive,
  CommandItemText as CommandItemTextPrimitive,
  CommandList as CommandListPrimitive,
  CommandPage as CommandPagePrimitive,
  Command as CommandPrimitive,
  CommandSeparator as CommandSeparatorPrimitive,
  CommandShortcut as CommandShortcutPrimitive,
  CommandStatus as CommandStatusPrimitive,
} from "@ui-sdk/react/command";
import { createDialogController } from "@ui-sdk/react/dialog";
import * as React from "react";
import {
  Dialog,
  DialogContent,
  type DialogContentProps,
  DialogDescription,
  DialogHeader,
  type DialogProps,
  DialogTitle,
  DialogTrigger,
  type DialogTriggerProps,
} from "#/components/dialog";
import { Kbd } from "#/components/kbd";
import { ScrollArea, ScrollAreaScrollbar, ScrollAreaViewport } from "#/components/scroll-area";
import { cn } from "#/lib/utils";

// Set by CommandDialog, so a Command inside it closes the dialog once a command has run.
const CommandDialogContext = React.createContext<{ close: () => void } | null>(null);

type CommandProps = Omit<React.ComponentProps<typeof CommandPrimitive>, "className"> & {
  className?: string;
};

// A search field over a list of commands that stays open: typing filters them, arrow keys move
// the highlight while focus stays in the field, and Enter runs it. `onAction` hears the value of
// the command that ran; return a Promise to mark it pending. Put a CommandInput, a CommandEmpty
// and a CommandList inside, or pass `items` as data. `filter` picks fuzzy (the default),
// `"contains"`, `"startsWith"`, a function or `false`; `status` drives loading; a `controller`
// from `createCommandController()` drives it from anywhere. Inside a CommandDialog, a command
// that runs closes the dialog, after its Promise resolves.
function Command({ className, onAction, ...props }: CommandProps) {
  const dialog = React.useContext(CommandDialogContext);
  const run: CommandProps["onAction"] = dialog
    ? (value, details) => {
        const result = onAction?.(value, details);
        if (result instanceof Promise) {
          return result.then((resolved) => {
            dialog.close();
            return resolved;
          });
        }
        dialog.close();
        return result;
      }
    : onAction;
  return (
    <CommandPrimitive
      className={cn(
        "flex size-full flex-col overflow-hidden rounded-xl border bg-popover text-popover-foreground",
        className,
      )}
      onAction={run}
      {...props}
    />
  );
}

type CommandInputProps = Omit<React.ComponentProps<typeof CommandInputPrimitive>, "className"> & {
  className?: string;
};

// The search field, in a row with a search icon and a border below. Focus stays here while the
// highlight moves, so name it with `aria-label`. Escape clears it, then goes back a page.
function CommandInput({ className, ...props }: CommandInputProps) {
  return (
    <div
      data-slot="command-input-wrapper"
      className="flex h-12 shrink-0 items-center gap-2 border-b px-3"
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
      <CommandInputPrimitive
        className={cn(
          "flex h-full w-full min-w-0 bg-transparent text-base outline-none md:text-sm",
          "placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50",
          className,
        )}
        {...props}
      />
    </div>
  );
}

type CommandListProps = Omit<React.ComponentProps<typeof CommandListPrimitive>, "className"> & {
  className?: string;
};

// The listbox of commands, in a ScrollArea up to `max-h-72` tall; `className` goes to the scroll
// area, so pass another `max-h-*` there. The highlighted command scrolls into view as the arrow
// keys move. Without children it renders the command's `items`, ranked as the user types, styled.
function CommandList({ className, children, ...props }: CommandListProps) {
  return (
    <ScrollArea className={cn("flex max-h-72 min-h-0 flex-col", className)}>
      <ScrollAreaViewport tabIndex={-1} className="min-h-0 flex-1 overscroll-contain scroll-py-1">
        <CommandListPrimitive className="flex flex-col p-1 outline-none" {...props}>
          {children ?? ((state) => <CommandItems items={state.items} />)}
        </CommandListPrimitive>
      </ScrollAreaViewport>
      <ScrollAreaScrollbar />
    </ScrollArea>
  );
}

type CommandItemProps = Omit<React.ComponentProps<typeof CommandItemPrimitive>, "className"> & {
  className?: string;
};

// A command. A click, or Enter while it's highlighted, runs it: its `onSelect`, then the root's
// `onAction` with its `value`. The highlight follows the keyboard, the pointer or typing while
// focus stays in the field, so it's drawn with `data-highlighted`, in the accent. `keywords` add
// search terms, `shortcut` like "mod+p" runs it from anywhere while the list is mounted, and
// `page` opens a CommandPage. A pending command dims; a disabled one is skipped. While any
// command has an icon, those without one keep its space.
function CommandItem({ className, ...props }: CommandItemProps) {
  return (
    <CommandItemPrimitive
      className={cn(
        "relative flex w-full cursor-default items-center gap-2 rounded-md px-2 py-1.5 text-sm outline-none select-none",
        "data-highlighted:bg-accent data-highlighted:text-accent-foreground",
        "data-disabled:pointer-events-none data-disabled:opacity-50",
        "data-pending:cursor-progress data-pending:opacity-60",
        "in-data-has-icons:not-data-has-icon:ps-8",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    />
  );
}

type CommandItemTextProps = Omit<
  React.ComponentProps<typeof CommandItemTextPrimitive>,
  "className"
> & {
  className?: string;
};

// The command's text, with what the search matched in bold. Without string content, it shows the
// command's `label`.
function CommandItemText({ className, ...props }: CommandItemTextProps) {
  return (
    <CommandItemTextPrimitive
      className={cn(
        "min-w-0 truncate [&_mark]:bg-transparent [&_mark]:font-semibold [&_mark]:text-current",
        className,
      )}
      {...props}
    />
  );
}

type CommandItemIconProps = Omit<
  React.ComponentProps<typeof CommandItemIconPrimitive>,
  "className"
> & {
  className?: string;
};

// A decorative icon at the start of a command, muted until the command is highlighted. Screen
// readers and filtering skip it; `mirror` flips it in right-to-left text.
function CommandItemIcon({ className, ...props }: CommandItemIconProps) {
  return (
    <CommandItemIconPrimitive
      className={cn(
        "flex size-4 shrink-0 items-center justify-center text-muted-foreground",
        "in-data-highlighted:text-accent-foreground data-mirror:rtl:-scale-x-100 [&_svg]:size-4",
        className,
      )}
      {...props}
    />
  );
}

type CommandShortcutProps = Omit<
  React.ComponentProps<typeof CommandShortcutPrimitive>,
  "className"
> & {
  className?: string;
};

// The command's shortcut as a Kbd at the end of the row, in the platform's keys, like ⌘P or
// Ctrl+P. Inside a CommandItem it shows the item's `shortcut`; pass `shortcut` to show others.
function CommandShortcut({ className, ...props }: CommandShortcutProps) {
  return (
    <CommandShortcutPrimitive
      render={<Kbd />}
      className={cn("ms-auto in-data-highlighted:bg-background empty:hidden", className)}
      {...props}
    />
  );
}

type CommandGroupProps = Omit<React.ComponentProps<typeof CommandGroupPrimitive>, "className"> & {
  className?: string;
};

// Related commands under a CommandGroupLabel. It hides while none of them matches.
function CommandGroup({ className, ...props }: CommandGroupProps) {
  return <CommandGroupPrimitive className={cn("flex flex-col", className)} {...props} />;
}

type CommandGroupLabelProps = Omit<
  React.ComponentProps<typeof CommandGroupLabelPrimitive>,
  "className"
> & {
  className?: string;
};

// The group's heading, which names it.
function CommandGroupLabel({ className, ...props }: CommandGroupLabelProps) {
  return (
    <CommandGroupLabelPrimitive
      className={cn("px-2 py-1.5 text-xs font-medium text-muted-foreground", className)}
      {...props}
    />
  );
}

type CommandSeparatorProps = Omit<
  React.ComponentProps<typeof CommandSeparatorPrimitive>,
  "className"
> & {
  className?: string;
};

// A line between commands or groups. It hides while the list is filtered.
function CommandSeparator({ className, ...props }: CommandSeparatorProps) {
  return (
    <CommandSeparatorPrimitive
      className={cn("-mx-1 my-1 h-px shrink-0 bg-border", className)}
      {...props}
    />
  );
}

type CommandEmptyProps = Omit<React.ComponentProps<typeof CommandEmptyPrimitive>, "className"> & {
  className?: string;
};

// Shown while no command matches, and announced when it appears. Says "No results found." unless
// given children, which can be a function of `{ empty, loading, query }`. Put it outside the list.
function CommandEmpty({ className, children, ...props }: CommandEmptyProps) {
  return (
    <CommandEmptyPrimitive
      className={cn("py-6 text-center text-sm text-muted-foreground empty:hidden", className)}
      {...props}
    >
      {children ?? "No results found."}
    </CommandEmptyPrimitive>
  );
}

type CommandStatusProps = Omit<React.ComponentProps<typeof CommandStatusPrimitive>, "className"> & {
  className?: string;
};

// A polite live region for loading and failures. With children, usually a function of
// `{ loading, … }`, it's a muted line above the list, like "Loading issues…", and takes no room
// while it says nothing. Without them it's visually hidden. Put it outside the list.
function CommandStatus({ className, children, ...props }: CommandStatusProps) {
  return (
    <CommandStatusPrimitive
      className={cn(
        children === undefined
          ? "sr-only"
          : "flex shrink-0 items-center gap-2 text-xs text-muted-foreground not-empty:px-3 not-empty:py-2",
        className,
      )}
      {...props}
    >
      {children}
    </CommandStatusPrimitive>
  );
}

type CommandPageProps = React.ComponentProps<typeof CommandPagePrimitive>;

// Commands shown while this page is on top; renders no element. Without `value` it's the first
// page. A CommandItem with `page` opens it, and Backspace in the empty field goes back.
function CommandPage(props: CommandPageProps) {
  return <CommandPagePrimitive {...props} />;
}

type CommandItemsProps = {
  items: CommandData;
};

// Renders commands given as data with the styled parts: commands with their shortcut, groups
// with their label, and separators. CommandList uses it when it has no children.
function CommandItems({ items }: CommandItemsProps) {
  return items.map((entry, index) => {
    if (typeof entry === "string") {
      return (
        <CommandItem key={entry} value={entry}>
          <CommandItemText>{entry}</CommandItemText>
        </CommandItem>
      );
    }
    if ("type" in entry && entry.type === "separator") {
      return <CommandSeparator key={`separator-${index}`} />;
    }
    if ("type" in entry && entry.type === "group") {
      return (
        <CommandGroup key={`group-${entry.label ?? index}`}>
          {entry.label && <CommandGroupLabel>{entry.label}</CommandGroupLabel>}
          <CommandItems items={entry.items} />
        </CommandGroup>
      );
    }
    return (
      <CommandItem
        key={entry.value}
        value={entry.value}
        label={entry.label}
        keywords={entry.keywords}
        disabled={entry.disabled}
        shortcut={entry.shortcut}
      >
        <CommandItemText>{entry.label}</CommandItemText>
        {entry.shortcut && <CommandShortcut />}
      </CommandItem>
    );
  });
}

type CommandDialogProps = DialogProps & {
  /** Closes the dialog once a command inside it has run. */
  closeOnAction?: boolean;
};

// A Dialog for a command palette. Put a CommandDialogTrigger, like `shortcut="mod+k"`, and a
// CommandDialogContent holding a Command inside. A command that runs closes it, unless
// `closeOnAction={false}`. It takes Dialog's props: `open` and `onOpenChange`, or a `controller`.
function CommandDialog({ closeOnAction = true, controller, ...props }: CommandDialogProps) {
  const [fallback] = React.useState(() => createDialogController());
  const own = controller ?? fallback;
  const context = React.useMemo(
    () => (closeOnAction ? { close: () => own.close() } : null),
    [closeOnAction, own],
  );
  return (
    <CommandDialogContext.Provider value={context}>
      <Dialog controller={own} {...props} />
    </CommandDialogContext.Provider>
  );
}

type CommandDialogTriggerProps = Omit<DialogTriggerProps, "children"> & {
  children?: React.ReactNode;
};

// A search field look-alike that opens the palette: an outline Button with muted text and, with
// `shortcut` like "mod+k", the keys as a Kbd at its end. The shortcut opens it from anywhere.
function CommandDialogTrigger({
  className,
  children,
  shortcut,
  ...props
}: CommandDialogTriggerProps) {
  return (
    <DialogTrigger
      shortcut={shortcut}
      className={cn("justify-start gap-2 font-normal text-muted-foreground", className)}
      {...props}
    >
      {children}
      {shortcut && <Kbd aria-hidden="true" keys={shortcut} className="ms-auto" />}
    </DialogTrigger>
  );
}

type CommandDialogContentProps = Omit<DialogContentProps, "children"> & {
  children?: React.ReactNode;
  /** Names the dialog for screen readers; it isn't shown. */
  title?: string;
  /** Describes the dialog for screen readers; it isn't shown. */
  description?: string;
};

// The palette: a Dialog without padding or a close button, with a Command filling it edge to
// edge. The title and description are visually hidden, so name it with `title`.
function CommandDialogContent({
  className,
  children,
  title = "Command palette",
  description = "Search for a command to run.",
  showCloseButton = false,
  ...props
}: CommandDialogContentProps) {
  return (
    <DialogContent
      showCloseButton={showCloseButton}
      className={cn(
        "gap-0 p-0",
        "*:data-[slot=command]:rounded-none *:data-[slot=command]:border-0",
        className,
      )}
      {...props}
    >
      <DialogHeader className="sr-only">
        <DialogTitle>{title}</DialogTitle>
        <DialogDescription>{description}</DialogDescription>
      </DialogHeader>
      {children}
    </DialogContent>
  );
}

export {
  type CommandActionDetails,
  type CommandController,
  type CommandData,
  type CommandDataGroup,
  type CommandDataItem,
  type CommandPagesChangeReason,
  type CommandQueryChangeReason,
  type CommandValueChangeReason,
  createCommandController,
} from "@ui-sdk/react/command";
export type {
  CommandDialogContentProps,
  CommandDialogProps,
  CommandDialogTriggerProps,
  CommandEmptyProps,
  CommandGroupLabelProps,
  CommandGroupProps,
  CommandInputProps,
  CommandItemIconProps,
  CommandItemProps,
  CommandItemsProps,
  CommandItemTextProps,
  CommandListProps,
  CommandPageProps,
  CommandProps,
  CommandSeparatorProps,
  CommandShortcutProps,
  CommandStatusProps,
};
export {
  Command,
  CommandDialog,
  CommandDialogContent,
  CommandDialogTrigger,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandItemIcon,
  CommandItems,
  CommandItemText,
  CommandList,
  CommandPage,
  CommandSeparator,
  CommandShortcut,
  CommandStatus,
};
