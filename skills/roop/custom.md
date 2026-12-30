# Behavior roop doesn't have

ui-sdk is the behavior layer under roop: keyboard, focus, selection, popups, drag and drop, virtual lists. First check that roop really lacks it: a search over options is `Combobox`, resizable panes are `Resizable`, a file tree is `Tree`.

```tsx
// ✗ Pointer events by hand: no keyboard, no touch, nothing for screen readers
<div draggable onDragStart={…} onDrop={…}>

// ✗ Another behavior library beside the one that's already installed
import { DndContext } from "@dnd-kit/core";

// ✗ ui-sdk's unstyled parts, or your own markup, for pieces roop has
import { Button } from "@ui-sdk/react/button";
<li className="rounded-lg border bg-white p-3 shadow">

// ✓ The one missing behavior from ui-sdk's core, and roop for everything you see
import { createReorder, definePrimitive } from "@ui-sdk/core";
import { createParts } from "@ui-sdk/react/primitive";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
```

## Find the behavior

```bash
# ✗ Guessing ui-sdk's API, or reading all of core.md (over 300 KB)

# ✓ Its own skill matches the installed version. In a monorepo, look in the package that has roop.
cat node_modules/@ui-sdk/core/skills/ui-sdk/SKILL.md
# Take its path 2, "a component ui-sdk doesn't ship". Path 1 is unstyled parts, which roop covers.
grep -nE "^# (create|bind)" node_modules/@ui-sdk/react/docs/core.md        # one heading per behavior
grep -n -A115 "^# createReorder" node_modules/@ui-sdk/react/docs/core.md   # then only that section
```

Its skill asks for tests and agent support on every task. Write tests if the project has them, and add agent support only if the user asks.

## The shape of it

Reordering by drag and by keyboard, start to finish. Another behavior changes what's in `api` and `slots`, not the shape: a primitive holds the behavior, `createParts` turns it into elements, and roop draws what's inside.

```tsx
// sortable.tsx, in the project's ui folder if it's reusable, or beside its feature if not
"use client";

import {
  type ChangeDetails, createChange, createReorder, definePrimitive,
  type ReorderDraft, type ReorderReason,
} from "@ui-sdk/core";
import { createParts } from "@ui-sdk/react/primitive";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";

type SortableOptions = {
  value: string[];
  onValueChange?: (value: string[], details: ChangeDetails<ReorderReason>) => void;
};

const sortable = definePrimitive({
  name: "sortable",
  options: { value: "list", onValueChange: "callback" },
  controlled: ["value"],
  state: ({ value }: SortableOptions) => ({ value, moving: null as ReorderDraft | null }),
  sync: ({ value }) => ({ value }),
  api: (context) => {
    const change = createChange(context);
    return {
      reorder: createReorder(context, {
        slot: "item", key: "value", draft: "moving",
        set: (value, details) => change("value", value, details),
      }),
    };
  },
  slots: (slot) => ({
    root: slot<object, { order: string[] }>({
      role: "list",
      state: (state, { api }) => ({ order: api.reorder.order(state) }),
    }),
    item: slot<{ value: string }>({
      role: "listitem",
      props: { value: "string" },
      attrs: (state, { api, key }) => ({
        "data-dragging": api.reorder.dragging(state, key) ? "" : undefined,
      }),
      bind: (el, part) => part.api.reorder.bind(el, part),
    }),
    grip: slot<{ value: string }>({
      props: { value: "string" },
      attrs: () => ({ style: "touch-action:none" }),
      on: {
        keydown: (event, { api, key }) => void api.reorder.keydown(event, key),
        pointerdown: (event, { api, key }) => api.reorder.pointerdown(event, key),
      },
    }),
  }),
});

const Parts = createParts(sortable, { root: "ul", item: "li", grip: "button" });

function Sortable({ children, ...props }: SortableOptions & { children: (id: string) => ReactNode; "aria-label": string }) {
  return (
    <Parts.Root className="flex flex-col gap-2" {...props}>
      {(state) =>
        state.order.map((id) => (
          <Parts.Item
            key={id}
            value={id}
            className="data-dragging:relative data-dragging:z-10 data-dragging:translate-x-(--drag-x) data-dragging:translate-y-(--drag-y)"
          >
            {children(id)}
          </Parts.Item>
        ))
      }
    </Parts.Root>
  );
}

function SortableGrip(props: { value: string; "aria-label": string; children: ReactNode }) {
  return <Parts.Grip render={<Button variant="ghost" size="icon-sm" />} {...props} />;
}

export { Sortable, SortableGrip };
```

```tsx
// Using it: the behavior is new, and every piece people see is roop's
<Sortable aria-label="Checklist" value={order} onValueChange={setOrder}>
  {(id) => (
    <Card size="sm">
      <CardContent className="flex items-center gap-2">
        <SortableGrip value={id} aria-label={`Move ${tasks[id].title}`}><GripVerticalIcon aria-hidden /></SortableGrip>
        <span className="min-w-0 flex-1">{tasks[id].title}</span>
        <Badge variant="outline">{tasks[id].status}</Badge>
      </CardContent>
    </Card>
  )}
</Sortable>
```

## Make it look like the rest

```tsx
// ✗ A look of its own
<button className="border-2 border-blue-500 focus:outline-blue-500 aria-pressed:bg-blue-100">

// ✓ Surface, focus, selected and motion classes copied from the closest roop component
<button
  className={cn(
    "rounded-lg border border-input outline-none transition duration-(--duration-fast) ease-out",
    "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
    "hover:bg-muted aria-pressed:bg-accent aria-pressed:text-accent-foreground",
  )}
/>
```

The focus ring sits 3px outside the element, so leave room for it in anything that clips.
