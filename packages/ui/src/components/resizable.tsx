"use client";

import {
  ResizableHandle as ResizableHandlePrimitive,
  ResizablePanel as ResizablePanelPrimitive,
  Resizable as ResizablePrimitive,
} from "@ui-sdk/react/resizable";
import type * as React from "react";
import { cn } from "#/lib/utils";

type ResizableProps = Omit<React.ComponentProps<typeof ResizablePrimitive>, "className"> & {
  className?: string;
};

// Panels people can resize, like a file list beside an editor: ResizablePanels with a
// ResizableHandle between each two. It fills its parent, so size the parent or give it a height,
// like `h-72`. Panels sit side by side, or stack with `orientation="vertical"`, and a group can go
// inside another group's panel. It's uncontrolled, starting from the panels' `defaultSize` or its
// own `defaultLayout`, or controlled with `layout` and `onLayoutChange`, which runs on every frame
// of a drag and whose details carry the reason and can `cancel()` the change. `onLayoutCommit` runs
// once a change is done, for saving; `autoSaveId` saves to localStorage, or to `storage`, by itself.
// `disabled` fixes every handle, `step` and `largeStep` set how far the arrow keys move one, and a
// `controller`, from `createResizableController()`, resizes and collapses panels from anywhere.
function Resizable({ className, ...props }: ResizableProps) {
  return <ResizablePrimitive className={cn("h-full w-full", className)} {...props} />;
}

type ResizablePanelProps = Omit<
  React.ComponentProps<typeof ResizablePanelPrimitive>,
  "className"
> & {
  className?: string;
};

// One panel. `defaultSize`, `minSize` and `maxSize` take a percentage as a number, or a string like
// `"240px"` or `"16rem"`, and panels without a `defaultSize` share what's left. A `collapsible`
// panel closes to its `collapsedSize`, 0 by default, when dragged well past its minimum, or with
// Enter or a double-click on its handle. It clips what doesn't fit; pass `overflow-auto` to scroll
// it instead. Give it an `id` to name it in a controller or a saved layout.
function ResizablePanel({ className, ...props }: ResizablePanelProps) {
  return <ResizablePanelPrimitive className={cn("overflow-hidden", className)} {...props} />;
}

type ResizableHandleProps = Omit<
  React.ComponentProps<typeof ResizableHandlePrimitive>,
  "className"
> & {
  className?: string;
  /** Shows a grip in the middle of the line, so it's plain that it can be dragged. */
  grip?: boolean;
};

// The line between two panels, to drag or to focus and move with the arrow keys. Name it with
// `aria-label`, like "Resize files". It's a hairline that can be grabbed from 10px around it, or
// 24px by touch, and it thickens under the pointer, more strongly while dragged. A double-click
// puts it back where it started, or collapses the collapsible panel beside it. `grip` shows a grip
// on it, `children` replace the grip with your own, and `disabled` fixes it in place.
function ResizableHandle({ className, grip, children, ...props }: ResizableHandleProps) {
  return (
    <ResizableHandlePrimitive
      className={cn(
        "group/resizable-handle relative z-10 flex items-center justify-center bg-border outline-none",
        "data-[orientation=horizontal]:w-px data-[orientation=vertical]:h-px",
        "before:absolute before:opacity-0 before:transition before:duration-(--duration-fast) before:ease-out",
        "data-[orientation=horizontal]:before:-inset-x-px data-[orientation=horizontal]:before:inset-y-0",
        "data-[orientation=vertical]:before:inset-x-0 data-[orientation=vertical]:before:-inset-y-px",
        "before:bg-ring data-hovering:before:opacity-100",
        "data-dragging:before:bg-primary data-dragging:before:opacity-100",
        "focus-visible:bg-ring focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
      {...props}
    >
      {children ?? (grip ? <ResizableGrip /> : null)}
    </ResizableHandlePrimitive>
  );
}

// The grip: a small pill with a row of dots along the line. It's as wide as the handle's hit area,
// so all of it drags.
function ResizableGrip() {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative flex shrink-0 items-center justify-center rounded-xs border bg-background text-muted-foreground",
        "transition-colors duration-(--duration-fast) ease-out",
        "h-6 w-2.5 group-data-[orientation=vertical]/resizable-handle:h-2.5 group-data-[orientation=vertical]/resizable-handle:w-6",
        "group-focus-visible/resizable-handle:border-ring group-focus-visible/resizable-handle:text-foreground",
        "group-data-hovering/resizable-handle:border-ring group-data-hovering/resizable-handle:text-foreground",
        "group-data-dragging/resizable-handle:border-primary group-data-dragging/resizable-handle:text-foreground",
        "group-data-disabled/resizable-handle:text-muted-foreground/50",
      )}
    >
      <svg
        viewBox="0 0 4 16"
        fill="currentColor"
        className="h-4 w-1 shrink-0 group-data-[orientation=vertical]/resizable-handle:rotate-90"
      >
        <circle cx="2" cy="4" r="1" />
        <circle cx="2" cy="8" r="1" />
        <circle cx="2" cy="12" r="1" />
      </svg>
    </div>
  );
}

export {
  createResizableController,
  type ResizableChangeOptions,
  type ResizableController,
  type ResizableHandleState,
  type ResizableLayoutChangeDetails,
  type ResizableLayoutChangeReason,
  type ResizableLayoutCommitDetails,
  type ResizablePanelState,
  type ResizableSize,
  type ResizableState,
  type ResizableStorage,
  resizableStorageKey,
} from "@ui-sdk/react/resizable";
export type { ResizableHandleProps, ResizablePanelProps, ResizableProps };
export { Resizable, ResizableHandle, ResizablePanel };
