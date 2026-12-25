"use client";

import {
  TreeGroup as TreeGroupPrimitive,
  TreeItemCheckbox as TreeItemCheckboxPrimitive,
  type TreeItemData,
  TreeItemIndicator as TreeItemIndicatorPrimitive,
  TreeItemLabel as TreeItemLabelPrimitive,
  TreeItem as TreeItemPrimitive,
  type TreeMode,
  Tree as TreePrimitive,
  treeFromPaths,
} from "@ui-sdk/react/tree";
import * as React from "react";
import { Spinner } from "#/components/spinner";
import { cn } from "#/lib/utils";

// Whether the tree has checkboxes, so TreeItems knows to draw them.
const CheckableContext = React.createContext(false);

type TreeProps<Mode extends TreeMode = "single"> = Omit<
  React.ComponentProps<typeof TreePrimitive<Mode>>,
  "className"
> & {
  className?: string;
  /** Draws a line down from each open branch, past the items in it. */
  guides?: boolean;
};

// Nested items that expand and collapse, with one tab stop and arrow keys between them. Name it
// with `aria-label`. Without children it draws its `items`, or file `paths`. The expanded branches,
// the selection (`mode` picks none, one or many) and the checkboxes (`checkable`) are three separate
// values, each controlled or not. `onAction` hears a press or Enter, like opening a file; return a
// Promise to keep the item pending. `loadChildren` fetches a branch's children when it first opens,
// `current` marks the current page, and a `controller` from `createTreeController()` expands,
// selects and reveals items from outside. When you draw the items yourself, still pass `items`, so
// the tree knows what's inside collapsed branches.
function Tree<Mode extends TreeMode = "single">({
  className,
  guides = false,
  children,
  ...props
}: TreeProps<Mode>) {
  const { items, paths, checkable = false } = props;
  const data = React.useMemo(() => items ?? (paths && treeFromPaths(paths)), [items, paths]);
  return (
    <CheckableContext.Provider value={checkable}>
      <TreePrimitive<Mode>
        data-guides={guides ? "" : undefined}
        className={cn("w-full min-w-0", className)}
        {...(props as React.ComponentProps<typeof TreePrimitive<Mode>>)}
      >
        {children ?? (data && <TreeItems items={data} />)}
      </TreePrimitive>
    </CheckableContext.Provider>
  );
}

type TreeItemProps = Omit<React.ComponentProps<typeof TreeItemPrimitive>, "className"> & {
  className?: string;
};

// An item, around its TreeItemLabel and, for a branch, a TreeGroup. Its `value` is unique in the
// tree. Set `branch` when its children load later. It holds the focus and draws the ring on its
// label only, so the ring doesn't go around its children.
function TreeItem({ className, branch, children, ...props }: TreeItemProps) {
  // ui-sdk looks for its own TreeGroup in the children, and finds this file's only once it mounts.
  // Finding it here makes the item a branch in server-rendered HTML too.
  const grouped = React.Children.toArray(typeof children === "function" ? null : children).some(
    (child) => React.isValidElement(child) && child.type === TreeGroup,
  );
  return (
    <TreeItemPrimitive
      branch={branch ?? (grouped || undefined)}
      className={cn(
        "min-w-0 outline-none",
        "focus-visible:*:data-[slot=tree-label]:-outline-offset-1 focus-visible:*:data-[slot=tree-label]:outline-1 focus-visible:*:data-[slot=tree-label]:outline-solid focus-visible:*:data-[slot=tree-label]:outline-ring focus-visible:*:data-[slot=tree-label]:ring-2 focus-visible:*:data-[slot=tree-label]:ring-ring/50",
        "focus-visible:*:data-[slot=tree-label]:ring-inset",
        className,
      )}
      {...props}
    >
      {children}
    </TreeItemPrimitive>
  );
}

type TreeItemLabelProps = Omit<React.ComponentProps<typeof TreeItemLabelPrimitive>, "className"> & {
  className?: string;
};

// The item's row, drawn like a menu item and indented by its level. Its text names the item, and
// long text is cut off with an ellipsis. Put a TreeItemIndicator first, then a TreeItemCheckbox and
// an icon if it has them. `render` makes it a link, and children can be a function of the item's
// state, to swap a folder's icon while it's open. The selected item and the `current` page get the
// accent; a disabled item dims, and a pending one dims while its Promise runs.
function TreeItemLabel({ className, children, onClick, ...props }: TreeItemLabelProps) {
  return (
    <TreeItemLabelPrimitive
      onClick={(event) => {
        // ui-sdk clicks a focused item's link on Enter even while the item is disabled.
        if (event.currentTarget.hasAttribute("data-disabled")) event.preventDefault();
        onClick?.(event);
      }}
      className={cn(
        "tree-indent in-data-guides:tree-guides",
        "relative flex w-full min-w-0 cursor-default items-center gap-2 rounded-md py-1.5 pe-2 text-sm text-foreground",
        "outline-none select-none",
        "hover:bg-accent/50",
        "data-selected:bg-accent data-selected:text-accent-foreground",
        "data-current:bg-accent data-current:font-medium data-current:text-accent-foreground",
        "data-disabled:pointer-events-none data-disabled:opacity-50",
        "data-pending:cursor-progress data-pending:opacity-60",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        "[&>svg]:text-muted-foreground",
        className,
      )}
      {...props}
    >
      {typeof children === "function"
        ? (state) => truncateText(children(state))
        : truncateText(children)}
    </TreeItemLabelPrimitive>
  );
}

// Wraps each run of plain text in a span that can shrink. Text put straight into a flex row
// can't be cut off with an ellipsis.
function truncateText(children: React.ReactNode) {
  const nodes: React.ReactNode[] = [];
  let text = "";
  const flush = () => {
    if (text.trim()) {
      nodes.push(
        <span key={`text-${nodes.length}`} className="min-w-0 truncate">
          {text}
        </span>,
      );
    }
    text = "";
  };
  for (const child of React.Children.toArray(children)) {
    if (typeof child === "string" || typeof child === "number") {
      text += child;
    } else {
      flush();
      nodes.push(child);
    }
  }
  flush();
  return nodes;
}

type TreeItemIndicatorProps = Omit<
  React.ComponentProps<typeof TreeItemIndicatorPrimitive>,
  "className"
> & {
  className?: string;
};

// The chevron that expands and collapses a branch without selecting it; Alt or Option opens
// everything inside. It turns down while open, spins while children load, and becomes a retry arrow
// if they fail. Use it on items without children too: it keeps the space, so labels line up.
function TreeItemIndicator({ className, children, ...props }: TreeItemIndicatorProps) {
  return (
    <TreeItemIndicatorPrimitive
      className={cn(
        "relative flex size-4 shrink-0 items-center justify-center text-muted-foreground",
        "data-branch:after:absolute data-branch:after:-inset-1.5",
        "data-failed:text-destructive",
        className,
      )}
      {...props}
    >
      {children ??
        ((state) => {
          if (state.loading) {
            // The item itself is marked busy, so the spinner is only for the eye.
            return <Spinner aria-hidden="true" />;
          }
          if (state.failed) {
            return (
              <IndicatorIcon>
                <path d="M21 12a9 9 0 1 1-9-9c2.5 0 4.9 1 6.7 2.7L21 8M21 3v5h-5" />
              </IndicatorIcon>
            );
          }
          if (!state.branch) return null;
          return (
            <IndicatorIcon
              className={cn(
                "transition-transform duration-(--duration-fast) ease-out motion-reduce:transition-none",
                state.expanded ? "rotate-90" : "rtl:rotate-180",
              )}
            >
              <path d="m9 6 6 6-6 6" />
            </IndicatorIcon>
          );
        })}
    </TreeItemIndicatorPrimitive>
  );
}

function IndicatorIcon({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("size-4", className)}
    >
      {children}
    </svg>
  );
}

type TreeItemCheckboxProps = Omit<
  React.ComponentProps<typeof TreeItemCheckboxPrimitive>,
  "className"
> & {
  className?: string;
};

// The item's checkbox in a `checkable` tree, drawn like Checkbox, with a dash while only some of a
// branch is checked. Pressing it, or Space on the item, checks a branch and everything in it.
// Screen readers hear the item's own checked state instead.
function TreeItemCheckbox({ className, children, ...props }: TreeItemCheckboxProps) {
  return (
    <TreeItemCheckboxPrimitive
      className={cn(
        "relative inline-flex size-4 shrink-0 items-center justify-center rounded-xs border border-input bg-transparent text-primary-foreground shadow-xs dark:bg-input/30",
        "transition duration-(--duration-fast) ease-out",
        "after:absolute after:-inset-1.5",
        "data-checked:border-primary data-checked:bg-primary",
        "data-indeterminate:border-primary data-indeterminate:bg-primary",
        className,
      )}
      {...props}
    >
      {children ??
        ((state) =>
          state.checked && (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              aria-hidden="true"
              className="size-3.5"
            >
              <path
                d={state.checked === "indeterminate" ? "M5 12h14" : "M20 6 9 17l-5-5"}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ))}
    </TreeItemCheckboxPrimitive>
  );
}

type TreeGroupProps = Omit<React.ComponentProps<typeof TreeGroupPrimitive>, "className"> & {
  className?: string;
};

// A branch's children, whose height animates open and closed. Collapsed, it unmounts, unless
// `keepMounted` keeps it hidden or `hiddenUntilFound` keeps it findable by the browser's Find,
// which opens it. Both can be set on the Tree for every group.
function TreeGroup({ className, ...props }: TreeGroupProps) {
  return (
    <TreeGroupPrimitive
      className={cn(
        "h-(--tree-group-height) overflow-hidden",
        "transition-all duration-(--duration-normal) ease-out motion-reduce:transition-none",
        "data-starting-style:h-0 data-ending-style:h-0",
        className,
      )}
      {...props}
    />
  );
}

type TreeItemsProps = {
  items: TreeItemData[];
};

// Draws `items` given as data with the styled parts: a chevron, a checkbox in a `checkable` tree,
// the label, as a link with `href`, and the children. A Tree without children uses it.
function TreeItems({ items }: TreeItemsProps) {
  const checkable = React.useContext(CheckableContext);
  return items.map((item) => (
    <TreeItem
      key={item.value}
      value={item.value}
      branch={item.children !== undefined}
      disabled={item.disabled}
    >
      <TreeItemLabel render={item.href ? <a href={item.href} /> : undefined}>
        <TreeItemIndicator />
        {checkable && <TreeItemCheckbox />}
        {item.label}
      </TreeItemLabel>
      {item.children && (
        <TreeGroup>
          <TreeItems items={item.children} />
        </TreeGroup>
      )}
    </TreeItem>
  ));
}

export {
  createTreeController,
  type ListHighlightDetails,
  type TreeActionDetails,
  type TreeAnnouncement,
  type TreeChangeOptions,
  type TreeCheckedChangeReason,
  type TreeCheckedState,
  type TreeCheckStrategy,
  type TreeCollection,
  type TreeController,
  type TreeExpandedChangeReason,
  type TreeGroupState,
  type TreeItemData,
  type TreeItemState,
  type TreeMode,
  type TreeRow,
  type TreeState,
  type TreeValue,
  type TreeValueChangeReason,
  toggleTreeChecked,
  treeCheckedStates,
  treeFromPaths,
  visibleTreeRows,
} from "@ui-sdk/react/tree";
export type {
  TreeGroupProps,
  TreeItemCheckboxProps,
  TreeItemIndicatorProps,
  TreeItemLabelProps,
  TreeItemProps,
  TreeItemsProps,
  TreeProps,
};
export { Tree, TreeGroup, TreeItem, TreeItemCheckbox, TreeItemIndicator, TreeItemLabel, TreeItems };
