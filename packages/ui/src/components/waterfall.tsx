"use client";

import {
  WaterfallAxis as WaterfallAxisPrimitive,
  WaterfallBar as WaterfallBarPrimitive,
  WaterfallCell as WaterfallCellPrimitive,
  WaterfallColumnHeader as WaterfallColumnHeaderPrimitive,
  type WaterfallData,
  type WaterfallDataItem,
  WaterfallHeaderRow as WaterfallHeaderRowPrimitive,
  WaterfallIndicator as WaterfallIndicatorPrimitive,
  WaterfallMark as WaterfallMarkPrimitive,
  Waterfall as WaterfallPrimitive,
  WaterfallRowHeader as WaterfallRowHeaderPrimitive,
  WaterfallRow as WaterfallRowPrimitive,
  WaterfallTick as WaterfallTickPrimitive,
} from "@ui-sdk/react/waterfall";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "#/lib/utils";

type WaterfallContextValue = {
  spans: Map<string, WaterfallDataItem>;
  range: [number, number] | undefined;
};

const WaterfallContext = React.createContext<WaterfallContextValue>({
  spans: new Map(),
  range: undefined,
});

// Every span by its value, parents before their children.
function spansByValue(items: WaterfallData, spans = new Map<string, WaterfallDataItem>()) {
  for (const item of items) {
    spans.set(item.value, item);
    if (item.children) spansByValue(item.children, spans);
  }
  return spans;
}

// Children of a part may be a function of its state. This resolves them inside a wrapper.
function resolve<State>(
  children: React.ReactNode | ((state: State) => React.ReactNode),
  state: State,
) {
  return typeof children === "function" ? children(state) : children;
}

type WaterfallProps = Omit<React.ComponentProps<typeof WaterfallPrimitive>, "className"> & {
  /** Styles the frame that scrolls, like `max-h-80`. Every other prop goes to the treegrid in it. */
  className?: string;
};

// A trace's spans, like network requests or a build's steps, as rows on one time axis: a
// `treegrid` with one tab stop, named with `aria-label`. Pass every span as `items`, with those it
// started as its `children`, and render a flat WaterfallRow for each. Clicking a row, or Enter or
// Space on it, selects it (`value`, `defaultValue`, `onValueChange`); clicking an indicator, or
// Right and Left, expands and collapses it (`expanded`, `defaultExpanded`, `onExpandedChange`).
// `range` zooms and pans the axis, `format` sets how times read, `getBarLabel` what screen readers
// hear for a bar, and a `controller` from `createWaterfallController()` drives it from anywhere.
//
// Without children it draws a "Name" and a "Timeline" column and a row for every span. The columns
// keep their widths and the timeline takes what's left, so a narrow waterfall scrolls sideways in
// its frame while the names stay put. Limit the frame's height, like `max-h-80`, and the header
// stays in view too.
function Waterfall({ className, children, ...props }: WaterfallProps) {
  const { items, range } = props;
  const spans = React.useMemo(() => spansByValue(items), [items]);
  const context = React.useMemo(() => ({ spans, range }), [spans, range]);
  const nested = items.some((item) => item.children);
  return (
    <WaterfallContext.Provider value={context}>
      <div
        data-slot="waterfall-frame"
        className={cn(
          "w-full overflow-auto rounded-lg border bg-background text-sm text-foreground",
          // Rows and cells that take focus scroll clear of the header and the names.
          "scroll-ps-44 has-data-[slot=waterfall-header-row]:scroll-pt-9",
          "has-data-[slot=waterfall-mark]:scroll-pt-15",
          className,
        )}
      >
        <WaterfallPrimitive
          data-nested={nested ? "" : undefined}
          className={cn(
            "group/waterfall relative isolate w-max min-w-full",
            "has-data-[slot=waterfall-header-row]:pt-9 has-data-[slot=waterfall-mark]:pt-15",
          )}
          {...props}
        >
          {children ?? (
            <>
              <WaterfallHeaderRow>
                <WaterfallColumnHeader>Name</WaterfallColumnHeader>
                <WaterfallColumnHeader aria-label="Timeline">
                  <WaterfallAxis />
                </WaterfallColumnHeader>
              </WaterfallHeaderRow>
              {[...spans.values()].map((span) => (
                <WaterfallRow key={span.value} value={span.value}>
                  <WaterfallRowHeader>
                    {span.children && <WaterfallIndicator />}
                    {span.label}
                  </WaterfallRowHeader>
                  <WaterfallBar />
                </WaterfallRow>
              ))}
            </>
          )}
        </WaterfallPrimitive>
      </div>
    </WaterfallContext.Provider>
  );
}

type WaterfallHeaderRowProps = Omit<
  React.ComponentProps<typeof WaterfallHeaderRowPrimitive>,
  "className"
> & {
  className?: string;
};

// The column headers. It lies over the whole waterfall and lets the pointer through, so the lines
// of its ticks and marks run down every row; only the band at the top is drawn as a header.
function WaterfallHeaderRow({ className, ...props }: WaterfallHeaderRowProps) {
  return (
    <WaterfallHeaderRowPrimitive
      className={cn("pointer-events-none absolute inset-0 flex", className)}
      {...props}
    />
  );
}

type WaterfallCellAlign = "start" | "end";

type WaterfallColumnHeaderProps = Omit<
  React.ComponentProps<typeof WaterfallColumnHeaderPrimitive>,
  "className" | "children"
> & {
  className?: string;
  children?: React.ReactNode;
  /** Which side its text sits on. Match the column's cells. */
  align?: WaterfallCellAlign;
};

// A column's header. The first one heads the names and stays put as the rest scrolls sideways. The
// one with the WaterfallAxis, and any WaterfallMark, heads the timeline: it takes the room the
// others leave, and needs an `aria-label`. The rest are as wide as a WaterfallCell; to change a
// column's width, give its header and its cells the same `w-*`.
function WaterfallColumnHeader({
  className,
  children,
  align = "start",
  ...props
}: WaterfallColumnHeaderProps) {
  return (
    <WaterfallColumnHeaderPrimitive
      className={cn(
        "waterfall-column relative font-medium text-muted-foreground",
        "first:sticky first:start-0 first:z-40",
        // The band behind the text, which hides the rows that scroll under it.
        "before:sticky before:top-0 before:z-20 before:block before:h-9 before:border-b before:border-border before:bg-background",
        "group-has-data-[slot=waterfall-mark]/waterfall:before:h-15",
        "first:before:border-e",
        className,
      )}
      {...props}
    >
      <div
        className={cn(
          "pointer-events-auto sticky top-0 z-30 -mt-9 h-9 content-center truncate px-3 text-xs",
          "group-has-data-[slot=waterfall-mark]/waterfall:-mt-15 group-has-data-[slot=waterfall-mark]/waterfall:h-15",
          align === "end" && "text-end",
          // Around the axis and marks it's the timeline itself, as tall as the waterfall.
          "has-data-[slot=waterfall-axis]:pointer-events-none has-data-[slot=waterfall-axis]:absolute has-data-[slot=waterfall-axis]:inset-x-3 has-data-[slot=waterfall-axis]:inset-y-0",
          "has-data-[slot=waterfall-axis]:z-auto has-data-[slot=waterfall-axis]:m-0 has-data-[slot=waterfall-axis]:h-auto has-data-[slot=waterfall-axis]:overflow-visible has-data-[slot=waterfall-axis]:p-0",
        )}
      >
        {children}
      </div>
    </WaterfallColumnHeaderPrimitive>
  );
}

type WaterfallAxisProps = Omit<React.ComponentProps<typeof WaterfallAxisPrimitive>, "className"> & {
  className?: string;
};

// The ruler of round times over the bars, at most `maxTicks` of them (6 by default). Without
// children it draws a WaterfallTick for each; a function of its state gets the `ticks` to draw your
// own. Screen readers skip it, since each bar says its own times.
function WaterfallAxis({ className, children, ...props }: WaterfallAxisProps) {
  return (
    <WaterfallAxisPrimitive className={cn("absolute inset-0", className)} {...props}>
      {children ??
        (({ ticks }) => ticks.map((tick) => <WaterfallTick key={tick.time} time={tick.time} />))}
    </WaterfallAxisPrimitive>
  );
}

type WaterfallTickProps = Omit<React.ComponentProps<typeof WaterfallTickPrimitive>, "className"> & {
  className?: string;
};

// One `time` on the axis: its label, and a faint line down the rows behind their bars. It shows
// the formatted time unless given children, and nothing while its time is outside the range.
function WaterfallTick({ className, children, ...props }: WaterfallTickProps) {
  return (
    <WaterfallTickPrimitive
      className={cn("absolute inset-y-0 start-(--waterfall-tick)", className)}
      {...props}
    >
      {(state) =>
        !state.outside && (
          <>
            <span className="absolute inset-y-0 start-0 z-1 w-px bg-border" />
            <span className="sticky top-0 z-30 block h-9 content-center ps-1.5 text-xs font-normal whitespace-nowrap text-muted-foreground tabular-nums">
              {/* Isolated, so "600 ms" keeps its order in right-to-left text. */}
              <bdi>{children === undefined ? state.label : resolve(children, state)}</bdi>
            </span>
          </>
        )
      }
    </WaterfallTickPrimitive>
  );
}

type WaterfallMarkProps = Omit<React.ComponentProps<typeof WaterfallMarkPrimitive>, "className"> & {
  className?: string;
};

// A moment across every row, like "Page loaded": a line over the bars at its `time`, with its
// children as a label on a second line of the header. Put it beside the WaterfallAxis. A label in
// the last third sits before its line so it stays inside; marks close together overlap. It hides while its time is outside the range.
function WaterfallMark({ className, children, ...props }: WaterfallMarkProps) {
  return (
    <WaterfallMarkPrimitive
      className={cn(
        "absolute inset-y-0 start-(--waterfall-mark) w-0 data-outside:hidden",
        className,
      )}
      {...props}
    >
      {(state) => (
        <>
          <span className="absolute top-9 bottom-0 z-3 w-px bg-primary" />
          <span
            data-side={state.position > 66 ? "start" : "end"}
            className={cn(
              "sticky top-9 z-30 mt-9 block h-5 w-max max-w-40 content-center truncate rounded-e-xs bg-primary px-1.5 text-xs font-medium text-primary-foreground",
              "data-[side=start]:-translate-x-full data-[side=start]:rounded-s-xs data-[side=start]:rounded-e-none rtl:data-[side=start]:translate-x-full",
            )}
          >
            {resolve(children, state)}
          </span>
        </>
      )}
    </WaterfallMarkPrimitive>
  );
}

type WaterfallRowProps = Omit<React.ComponentProps<typeof WaterfallRowPrimitive>, "className"> & {
  className?: string;
  /** Marks a span that failed: its name and bar turn destructive. */
  invalid?: boolean;
};

// One span's row, by its `value`. Rows are flat siblings: each one's depth, bar and whether it
// shows come from the waterfall's `items`. Put a WaterfallRowHeader in it first, then its
// WaterfallCells and WaterfallBar in the order of the column headers. `invalid` turns the name and
// bar destructive; say what failed in a cell or in `getBarLabel` too, since color alone doesn't.
function WaterfallRow({ className, invalid, ...props }: WaterfallRowProps) {
  const { spans, range } = React.useContext(WaterfallContext);
  const span = spans.get(props.value);
  const outside =
    span && range && (span.start > range[1] || span.start + Math.max(0, span.duration) < range[0]);
  return (
    <WaterfallRowPrimitive
      data-invalid={invalid ? "" : undefined}
      data-outside={outside ? "" : undefined}
      className={cn(
        "group/row relative flex h-9 w-full cursor-pointer bg-background outline-none",
        "hover:bg-muted data-selected:bg-accent",
        "after:pointer-events-none after:absolute after:inset-0 after:z-10 after:rounded-sm",
        "focus-visible:after:-outline-offset-1 focus-visible:after:outline-1 focus-visible:after:outline-solid focus-visible:after:outline-ring focus-visible:after:ring-3 focus-visible:after:ring-ring/50 focus-visible:after:ring-inset",
        className,
      )}
      {...props}
    />
  );
}

type WaterfallRowHeaderProps = Omit<
  React.ComponentProps<typeof WaterfallRowHeaderPrimitive>,
  "className"
> & {
  className?: string;
};

// The cell that names the span, indented by its depth, with a WaterfallIndicator before the label
// of a span with children. It stays put as the timeline scrolls sideways, and a long name is cut
// short; widen it with a `w-*` on this and on the first column header.
function WaterfallRowHeader({ className, ...props }: WaterfallRowHeaderProps) {
  return (
    <WaterfallRowHeaderPrimitive
      className={cn(
        "waterfall-indent sticky start-0 z-5 w-44 shrink-0 content-center truncate border-e bg-inherit pe-3 outline-none",
        // A leaf in a tree lines up with its siblings that have an indicator.
        "group-data-nested/waterfall:not-data-branch:before:inline-block group-data-nested/waterfall:not-data-branch:before:w-6",
        "data-selected:font-medium group-data-invalid/row:text-destructive",
        "after:absolute after:inset-y-0 after:start-0 after:w-0.5 data-selected:after:bg-primary",
        "focus-visible:-outline-offset-1 focus-visible:outline-1 focus-visible:outline-solid focus-visible:outline-ring focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset",
        className,
      )}
      {...props}
    />
  );
}

type WaterfallIndicatorProps = Omit<
  React.ComponentProps<typeof WaterfallIndicatorPrimitive>,
  "className"
> & {
  className?: string;
};

// The arrow that expands and collapses a span with children, pointing down while it's expanded.
// Its hit area is larger than it looks. Screen readers skip it, since the row says whether it's
// expanded. Children replace the arrow, and turn with it.
function WaterfallIndicator({ className, children, ...props }: WaterfallIndicatorProps) {
  return (
    <WaterfallIndicatorPrimitive
      className={cn(
        "relative me-1 inline-flex size-5 cursor-pointer items-center justify-center rounded-sm align-middle text-muted-foreground",
        "after:absolute after:-inset-2 hover:text-foreground",
        "transition-transform duration-(--duration-fast) ease-out motion-reduce:transition-none",
        "data-expanded:rotate-90 rtl:data-expanded:-rotate-90",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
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
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="rtl:-scale-x-100"
        >
          <path d="m9 18 6-6-6-6" />
        </svg>
      )}
    </WaterfallIndicatorPrimitive>
  );
}

type WaterfallCellProps = Omit<React.ComponentProps<typeof WaterfallCellPrimitive>, "className"> & {
  className?: string;
  /** Which side its content sits on, like `"end"` for numbers. Match the column's header. */
  align?: WaterfallCellAlign;
};

// A cell of your own, like a status, a size or a duration, under its WaterfallColumnHeader.
function WaterfallCell({ className, align = "start", ...props }: WaterfallCellProps) {
  return (
    <WaterfallCellPrimitive
      className={cn(
        "w-20 shrink-0 content-center truncate px-3 text-muted-foreground tabular-nums outline-none",
        align === "end" && "text-end",
        "focus-visible:-outline-offset-1 focus-visible:outline-1 focus-visible:outline-solid focus-visible:outline-ring focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset",
        className,
      )}
      {...props}
    />
  );
}

const waterfallBarVariants = cva(
  [
    "waterfall-bar absolute inset-y-2.5 z-2 flex overflow-hidden rounded-xs",
    // Keeps the palest and darkest chart colors visible against the page.
    "ring-1 ring-foreground/10 ring-inset",
    "transition-all duration-(--duration-normal) ease-out motion-reduce:transition-none",
    "group-data-outside/row:hidden group-data-invalid/row:bg-destructive",
  ],
  {
    variants: {
      variant: {
        "chart-1": "bg-chart-1",
        "chart-2": "bg-chart-2",
        "chart-3": "bg-chart-3",
        "chart-4": "bg-chart-4",
        "chart-5": "bg-chart-5",
      },
    },
    defaultVariants: {
      variant: "chart-2",
    },
  },
);

type WaterfallBarVariant = NonNullable<VariantProps<typeof waterfallBarVariants>["variant"]>;

type WaterfallBarProps = Omit<React.ComponentProps<typeof WaterfallBarPrimitive>, "className"> & {
  className?: string;
  /** The bar's color, from the theme's chart colors, like one for each kind of span. */
  variant?: WaterfallBarVariant;
};

// The cell on the time axis, with a bar from the span's start to its end. A very short span still
// gets a sliver to see, and one outside the `range` gets no bar. Children go inside the bar, like
// the phases of a request. Screen readers hear when the span starts and how long it lasts.
function WaterfallBar({ className, variant, children, ...props }: WaterfallBarProps) {
  return (
    <WaterfallBarPrimitive
      className={cn(
        "min-w-80 flex-1 px-3 outline-none",
        "focus-visible:-outline-offset-1 focus-visible:outline-1 focus-visible:outline-solid focus-visible:outline-ring focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset",
        className,
      )}
      {...props}
    >
      {(state) => (
        <div className="relative h-full">
          <div data-slot="waterfall-bar-fill" className={waterfallBarVariants({ variant })}>
            {resolve(children, state)}
          </div>
        </div>
      )}
    </WaterfallBarPrimitive>
  );
}

export {
  createWaterfallController,
  type ListHighlightDetails as WaterfallHighlightDetails,
  visibleWaterfallRows,
  type WaterfallAxisState,
  type WaterfallBarLabelDetails,
  type WaterfallChangeOptions,
  type WaterfallController,
  type WaterfallData,
  type WaterfallDataItem,
  type WaterfallDataRow,
  type WaterfallExpandedChangeReason,
  type WaterfallRowState,
  type WaterfallState,
  type WaterfallTickData,
  type WaterfallTimeState,
  type WaterfallValueChangeReason,
} from "@ui-sdk/react/waterfall";
export type {
  WaterfallAxisProps,
  WaterfallBarProps,
  WaterfallBarVariant,
  WaterfallCellAlign,
  WaterfallCellProps,
  WaterfallColumnHeaderProps,
  WaterfallHeaderRowProps,
  WaterfallIndicatorProps,
  WaterfallMarkProps,
  WaterfallProps,
  WaterfallRowHeaderProps,
  WaterfallRowProps,
  WaterfallTickProps,
};
export {
  Waterfall,
  WaterfallAxis,
  WaterfallBar,
  WaterfallCell,
  WaterfallColumnHeader,
  WaterfallHeaderRow,
  WaterfallIndicator,
  WaterfallMark,
  WaterfallRow,
  WaterfallRowHeader,
  WaterfallTick,
  waterfallBarVariants,
};
