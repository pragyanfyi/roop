"use client";

import * as React from "react";
import {
  type DefaultLegendContentProps,
  Legend,
  type LegendPayload,
  type LegendProps,
  type RechartsTheme,
  RechartsThemeProvider,
  ResponsiveContainer,
  Tooltip,
  type TooltipContentProps,
  type TooltipPayloadEntry,
  type TooltipProps,
  type TooltipValueType,
} from "recharts";
import { cn } from "#/lib/utils";

// Adapted from shadcn/ui's chart (MIT, https://ui.shadcn.com/docs/components/chart): the same
// parts, config and `var(--color-<key>)` colors, on roop's tokens.

/** What each series key in a chart's data is called, and how it's drawn. */
type ChartConfig = Record<
  string,
  {
    /** The series' name in tooltips and the legend. */
    label?: React.ReactNode;
    /** Shown beside the label in tooltips and the legend. */
    icon?: React.ComponentType<{ className?: string }>;
    /**
     * The series' color, set on the container as `--color-<key>`, like `var(--chart-2)`. A theme
     * token follows light and dark by itself. Only color values are taken: no `url()`, quotes,
     * semicolons or braces.
     */
    color?: string;
  }
>;

const ChartContext = React.createContext<{ config: ChartConfig } | null>(null);

function useChart() {
  const context = React.useContext(ChartContext);
  if (!context) throw new Error("Chart parts must be used inside a ChartContainer.");
  return context;
}

// A key becomes part of a custom property's name, so it may only hold name characters.
const SAFE_KEY = /^[\w-]+$/;
// Characters a color value can need. Leaves out what could end the value or start another rule
// (`;`, `:`, braces, quotes, backslashes, `<`, `!`, `@`), whatever the value is used in.
const SAFE_COLOR = /^[\w\s#%.,()/+-]+$/;
// The functions a color can be written with. Anything else, like `url()` or `image()`, could load
// a resource once the color is used as a `fill`.
const COLOR_FUNCTIONS = new Set([
  "var",
  "rgb",
  "rgba",
  "hsl",
  "hsla",
  "hwb",
  "lab",
  "lch",
  "oklab",
  "oklch",
  "color",
  "color-mix",
  "light-dark",
  "calc",
]);

/** Whether `color` is safe to set as a series color: a color value and nothing else. */
function isSafeColor(color: string) {
  if (!SAFE_COLOR.test(color)) return false;
  for (const [, name = ""] of color.matchAll(/([\w-]*)\(/g))
    if (!COLOR_FUNCTIONS.has(name.toLowerCase())) return false;
  return true;
}

/** The `--color-<key>` properties a config sets. Keys or colors that aren't safe are left out. */
function chartColors(config: ChartConfig) {
  const colors: Record<string, string> = {};
  for (const [key, item] of Object.entries(config)) {
    const color = item.color?.trim();
    if (!color) continue;
    if (SAFE_KEY.test(key) && isSafeColor(color)) colors[`--color-${key}`] = color;
    else
      console.warn(
        `ChartContainer: left out the color for "${key}". See ChartConfig for what it takes.`,
      );
  }
  return colors;
}

// Recharts' own colors, all from roop's tokens, so a theme or preset re-skins every chart. Recharts
// passes the values to the DOM as they are, and explicit props on a part still win.
// Leave `label` out of a series: Recharts' Area then draws a value on every point, asked for or not.
// The container colors value labels instead.
function series(color: string) {
  return {
    fill: color,
    stroke: color,
    active: { fill: "var(--background)", stroke: color },
  };
}

const chartTheme: RechartsTheme = {
  graphicalItems: [
    series("var(--chart-1)"),
    series("var(--chart-2)"),
    series("var(--chart-3)"),
    series("var(--chart-4)"),
    series("var(--chart-5)"),
  ],
  typography: { fill: "var(--muted-foreground)" },
  label: { style: { fill: "var(--foreground)" } },
  pageBackground: "var(--background)",
  // Recharts colors an axis' labels with its stroke. The container turns its lines to the border.
  axis: { stroke: "var(--muted-foreground)" },
  grid: { stroke: "var(--border)", fill: "none" },
  cursor: { stroke: "var(--border)", fill: "var(--muted)" },
  barBackground: { fill: "var(--muted)" },
  reference: { stroke: "var(--muted-foreground)", fill: "var(--muted)" },
  errorBar: { stroke: "var(--muted-foreground)" },
  brush: { fill: "var(--muted)", stroke: "var(--border)" },
};

type ChartContainerProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** Each series key in the data, with its label, icon and color. */
  config: ChartConfig;
  /** One Recharts chart, like a BarChart. It fills the container. */
  children: React.ComponentProps<typeof ResponsiveContainer>["children"];
};

// The box a Recharts chart fills, with roop's look. Write the chart inside it with Recharts' own
// parts, and color each series with `var(--color-<key>)` from `config`. The box keeps its size
// while the chart measures it, `aspect-video` unless a class sets a height, so nothing moves when
// the chart draws, and the server renders the empty box.
//
// The chart is one tab stop: the arrow keys move its tooltip from point to point. The focus ring is
// drawn around the box. Name the chart with `title` or `aria-labelledby` on the Recharts chart,
// which is the element that takes focus. Recharts skips its animations for reduced motion.
function ChartContainer({ className, config, children, ref, ...props }: ChartContainerProps) {
  const node = React.useRef<HTMLDivElement>(null);
  const colors = React.useMemo(() => chartColors(config), [config]);

  // Set through the CSSOM, not a <style> element or a style attribute, so a value can only ever be
  // one property's value. The chart only draws in the browser, after it measures the box, so the
  // colors are there before it does.
  React.useLayoutEffect(() => {
    const element = node.current;
    if (!element) return;
    for (const [name, color] of Object.entries(colors)) element.style.setProperty(name, color);
    return () => {
      for (const name of Object.keys(colors)) element.style.removeProperty(name);
    };
  }, [colors]);

  const context = React.useMemo(() => ({ config }), [config]);

  return (
    <ChartContext.Provider value={context}>
      <div
        ref={(element) => {
          node.current = element;
          if (typeof ref === "function") return ref(element);
          if (ref) ref.current = element;
        }}
        data-slot="chart"
        className={cn(
          "relative flex aspect-video w-full min-w-0 justify-center rounded-md text-xs tabular-nums",
          // Text of your own, like a custom label's `<text>`, is black in an SVG unless it inherits
          // a fill. Recharts writes a value label beside its mark in the series' color, which can be
          // too pale to read, so it takes the foreground too, on the `<tspan>` because the `<text>`
          // has an inline fill.
          "fill-foreground [&_.recharts-label-list_text[fill*='--c']>tspan]:fill-foreground",
          // Recharts focuses the SVG and leaves the browser's outline on it, clipped at its edges.
          // The ring goes around the box instead, outside the axes, like every other control's.
          "[&_.recharts-cartesian-axis-line]:stroke-border [&_.recharts-cartesian-axis-tick-line]:stroke-border",
          "[&_.recharts-polar-angle-axis-line]:stroke-border [&_.recharts-polar-angle-axis-tick-line]:stroke-border [&_.recharts-polar-radius-axis-line]:stroke-border",
          "[&_.recharts-layer]:outline-none [&_.recharts-sector]:outline-none [&_.recharts-surface]:outline-none",
          "has-[.recharts-surface:focus-visible]:outline-1 has-[.recharts-surface:focus-visible]:outline-solid has-[.recharts-surface:focus-visible]:outline-ring",
          "has-[.recharts-surface:focus-visible]:ring-3 has-[.recharts-surface:focus-visible]:ring-ring/50",
          className,
        )}
        {...props}
      >
        <RechartsThemeProvider value={chartTheme}>
          <ResponsiveContainer>{children}</ResponsiveContainer>
        </RechartsThemeProvider>
      </div>
    </ChartContext.Provider>
  );
}

type ChartTooltipProps = TooltipProps;

// Recharts' Tooltip, showing a ChartTooltipContent unless you pass your own `content`. Every other
// prop is Recharts', like `cursor={false}` or `defaultIndex`.
function ChartTooltip({ content, ...props }: ChartTooltipProps) {
  return <Tooltip content={content ?? <ChartTooltipContent />} {...props} />;
}

type ChartIndicator = "dot" | "line" | "dashed";

type ChartTooltipContentProps = Partial<Omit<TooltipContentProps, "formatter">> & {
  className?: string;
  /** How each series is marked: a square, a bar or a dashed bar. */
  indicator?: ChartIndicator;
  /** Leaves out the label above the rows, like the x value. */
  hideLabel?: boolean;
  /** Leaves out the color marks. */
  hideIndicator?: boolean;
  /** Overrides every row's mark color. */
  color?: string;
  /** The config key, or the data field holding one, that names each row. */
  nameKey?: string;
  /** The config key, or the data field holding one, for the label. */
  labelKey?: string;
  /** Styles the label. */
  labelClassName?: string;
  /** Formats each row's value, like `(value) => currency.format(value)`. */
  valueFormatter?: (
    value: TooltipValueType,
    name: number | string | undefined,
    item: TooltipPayloadEntry,
  ) => React.ReactNode;
  /** Replaces each row entirely. */
  formatter?: (
    value: TooltipValueType,
    name: number | string,
    item: TooltipPayloadEntry,
    index: number,
    payload: unknown,
  ) => React.ReactNode;
};

const numberFormat = new Intl.NumberFormat();

// A number in the reader's locale, and a range, like a band's low and high, as `low–high`.
function formatValue(value: TooltipValueType): string {
  if (typeof value === "number") return numberFormat.format(value);
  if (typeof value === "string") return value;
  return value.map(formatValue).join("–");
}

// A row for each series at the point under the pointer or keyboard, on roop's popup surface: the
// series' mark, its label from the config and its value in tabular figures. It's a live region,
// so screen readers hear each point as the arrow keys move.
function ChartTooltipContent({
  active,
  payload,
  label,
  labelFormatter,
  className,
  indicator = "dot",
  hideLabel = false,
  hideIndicator = false,
  color,
  nameKey,
  labelKey,
  labelClassName,
  valueFormatter,
  formatter,
}: ChartTooltipContentProps) {
  const { config } = useChart();
  const items = active ? (payload ?? []).filter((item) => item.type !== "none") : [];

  if (!items.length) return <div role="status" aria-live="polite" className="sr-only" />;

  const [first] = items;
  const labelItem = configFor(
    config,
    first,
    `${labelKey ?? first?.dataKey ?? first?.name ?? "value"}`,
  );
  const labelValue =
    !labelKey && typeof label === "string"
      ? ((Object.hasOwn(config, label) ? config[label]?.label : undefined) ?? label)
      : labelItem?.label;
  const heading = hideLabel
    ? null
    : labelFormatter
      ? labelFormatter(labelValue, items)
      : labelValue;
  const nestLabel = items.length === 1 && indicator !== "dot";
  const labelNode =
    heading == null || heading === "" ? null : (
      <div className={cn("font-medium text-popover-foreground", labelClassName)}>{heading}</div>
    );

  return (
    <div
      role="status"
      aria-live="polite"
      data-slot="chart-tooltip-content"
      className={cn(
        "grid min-w-32 items-start gap-1.5 rounded-lg border bg-popover px-2.5 py-1.5",
        "text-xs text-popover-foreground shadow-edge-md",
        className,
      )}
    >
      {nestLabel ? null : labelNode}
      <div className="grid gap-1.5">
        {items.map((item, index) => {
          const itemConfig = configFor(
            config,
            item,
            `${nameKey ?? item.name ?? item.dataKey ?? "value"}`,
          );
          const markColor = color ?? fillOf(item.payload) ?? item.color;
          const Icon = itemConfig?.icon;
          if (formatter && item.value !== undefined && item.name !== undefined)
            return (
              <div
                key={`${item.dataKey ?? index}`}
                className="flex w-full flex-wrap items-center gap-2"
              >
                {formatter(item.value, item.name, item, index, item.payload)}
              </div>
            );
          return (
            <div
              key={`${item.dataKey ?? index}`}
              className={cn(
                "flex w-full items-stretch gap-2",
                indicator === "dot" && "items-center",
              )}
            >
              {!hideIndicator && <ChartIndicatorMark indicator={indicator} color={markColor} />}
              <div
                className={cn(
                  "flex flex-1 justify-between gap-4 leading-none",
                  nestLabel ? "items-end" : "items-center",
                )}
              >
                <div className="grid gap-1.5">
                  {nestLabel ? labelNode : null}
                  <span className="flex items-center gap-1.5 text-muted-foreground">
                    {Icon && <Icon className="size-3 shrink-0" />}
                    {itemConfig?.label ?? item.name}
                  </span>
                </div>
                {item.value != null && (
                  <span className="font-medium text-popover-foreground tabular-nums">
                    {valueFormatter
                      ? valueFormatter(item.value, item.name, item)
                      : formatValue(item.value)}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// The color mark beside a series' name. An SVG, so the color is a `fill` and not a style.
function ChartIndicatorMark({
  indicator,
  color,
}: {
  indicator: ChartIndicator | "square";
  color: string | undefined;
}) {
  if (indicator === "line" || indicator === "dashed")
    return (
      <svg
        aria-hidden="true"
        className="w-1 shrink-0 self-stretch overflow-visible"
        preserveAspectRatio="none"
        viewBox="0 0 4 10"
      >
        {indicator === "line" ? (
          <rect width="4" height="10" rx="1" fill={color} />
        ) : (
          <line
            x1="2"
            x2="2"
            y1="0"
            y2="10"
            stroke={color}
            strokeWidth="1.5"
            strokeDasharray="2 1.5"
            vectorEffect="non-scaling-stroke"
          />
        )}
      </svg>
    );
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 10 10"
      className={cn("shrink-0", indicator === "dot" ? "size-2.5" : "size-2")}
    >
      <rect width="10" height="10" rx="2" fill={color} />
    </svg>
  );
}

type ChartLegendProps = Omit<LegendProps, "ref">;

// Recharts' Legend, showing a ChartLegendContent unless you pass your own `content`. Recharts sorts
// the entries by name; this lists them in the config's order instead, unless `itemSorter` is set.
function ChartLegend({ content, itemSorter, ...props }: ChartLegendProps) {
  const { config } = useChart();
  const inConfigOrder = React.useCallback(
    (item: LegendPayload) => {
      const index = Object.keys(config).indexOf(String(item.dataKey));
      return index === -1 ? Number.POSITIVE_INFINITY : index;
    },
    [config],
  );
  return (
    <Legend
      content={content ?? <ChartLegendContent />}
      itemSorter={itemSorter === undefined ? inConfigOrder : itemSorter}
      {...props}
    />
  );
}

type ChartLegendContentProps = Partial<
  Pick<DefaultLegendContentProps, "payload" | "verticalAlign">
> & {
  className?: string;
  /** Leaves out the config's icons. */
  hideIcon?: boolean;
  /** The config key, or the data field holding one, that names each entry. */
  nameKey?: string;
};

// The series' colors and labels from the config, in a row that wraps on narrow charts.
function ChartLegendContent({
  className,
  payload,
  verticalAlign = "bottom",
  hideIcon = false,
  nameKey,
}: ChartLegendContentProps) {
  const { config } = useChart();
  const items = (payload ?? []).filter((item) => item.type !== "none");
  if (!items.length) return null;

  return (
    <ul
      data-slot="chart-legend-content"
      className={cn(
        "flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-muted-foreground",
        verticalAlign === "top" ? "pb-3" : "pt-3",
        className,
      )}
    >
      {items.map((item, index) => {
        const itemConfig = configFor(config, item, `${nameKey ?? item.dataKey ?? "value"}`);
        const Icon = itemConfig?.icon;
        return (
          <li key={`${item.dataKey ?? index}`} className="flex items-center gap-1.5">
            <ChartIndicatorMark indicator="square" color={item.color} />
            {Icon && !hideIcon && <Icon className="size-3 shrink-0" />}
            {itemConfig?.label ?? item.value}
          </li>
        );
      })}
    </ul>
  );
}

// A field of an object, if it's a string, like a data point's own `fill`, which a chart that
// colors each point, like a Pie, sets in the data.
function stringField(object: unknown, key: string) {
  if (typeof object !== "object" || object === null || !Object.hasOwn(object, key)) return;
  const value = (object as Record<string, unknown>)[key];
  return typeof value === "string" ? value : undefined;
}

function fillOf(point: unknown) {
  return stringField(point, "fill");
}

// The config entry for a tooltip row or legend entry. `key` is a config key, or the name of a field
// in the entry or its data point whose value is one, like `nameKey="browser"`.
function configFor(
  config: ChartConfig,
  entry: TooltipPayloadEntry | LegendPayload | undefined,
  key: string,
) {
  const point = entry && "payload" in entry ? entry.payload : undefined;
  const configKey = stringField(entry, key) ?? stringField(point, key) ?? key;
  for (const candidate of [configKey, key])
    if (Object.hasOwn(config, candidate)) return config[candidate];
  return undefined;
}

export type {
  ChartConfig,
  ChartContainerProps,
  ChartIndicator,
  ChartLegendContentProps,
  ChartLegendProps,
  ChartTooltipContentProps,
  ChartTooltipProps,
};
export {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  useChart,
};
