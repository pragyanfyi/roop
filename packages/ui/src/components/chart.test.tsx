import { act, fireEvent, render, screen } from "@testing-library/react";
import { createRef } from "react";
import { Area, AreaChart, Bar, BarChart, LabelList, Line, LineChart, XAxis } from "recharts";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  useChart,
} from "./chart";

const data = [
  { month: "January", desktop: 186, mobile: 80 },
  { month: "February", desktop: 1305, mobile: 200 },
  { month: "March", desktop: 237, mobile: 120 },
];

const config = {
  desktop: { label: "Desktop", color: "var(--chart-1)" },
  mobile: { label: "Mobile", color: "var(--chart-3)" },
} satisfies ChartConfig;

const slot = (name: string) => document.querySelector(`[data-slot="${name}"]`);

// jsdom lays nothing out, so Recharts would measure a 0×0 box and draw nothing. Give every element
// a size, and report it to ResizeObserver as soon as it observes.
beforeEach(() => {
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue(
    DOMRect.fromRect({ width: 400, height: 200 }),
  );
  vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockReturnValue(400);
  vi.spyOn(HTMLElement.prototype, "clientHeight", "get").mockReturnValue(200);
  vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockReturnValue(400);
  vi.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockReturnValue(200);
  vi.stubGlobal(
    "ResizeObserver",
    class {
      constructor(private callback: ResizeObserverCallback) {}
      observe(target: Element) {
        const entry = {
          target,
          contentRect: DOMRect.fromRect({ width: 400, height: 200 }),
        } as ResizeObserverEntry;
        this.callback([entry], this as unknown as ResizeObserver);
      }
      unobserve() {}
      disconnect() {}
    },
  );
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

function Chart(props: {
  tooltip?: React.ReactNode;
  legend?: React.ReactNode;
  config?: ChartConfig;
}) {
  return (
    <ChartContainer config={props.config ?? config} data-testid="chart">
      <BarChart data={data} aria-labelledby="chart-title">
        <XAxis dataKey="month" />
        {props.tooltip}
        {props.legend}
        <Bar dataKey="desktop" fill="var(--color-desktop)" isAnimationActive={false} />
        <Bar dataKey="mobile" fill="var(--color-mobile)" isAnimationActive={false} />
      </BarChart>
    </ChartContainer>
  );
}

async function renderChart(ui: React.ReactElement) {
  const result = render(ui);
  // Recharts measures and lays out over a few renders.
  await act(async () => {});
  return result;
}

describe("ChartContainer", () => {
  it("reserves its box, merges className and forwards props and ref", async () => {
    const ref = createRef<HTMLDivElement>();
    await renderChart(
      <ChartContainer ref={ref} config={config} id="sales" className="h-64" title="Sales">
        <BarChart data={data} />
      </ChartContainer>,
    );
    const container = ref.current;
    expect(container).toBe(slot("chart"));
    expect(container).toHaveAttribute("id", "sales");
    expect(container).toHaveAttribute("title", "Sales");
    expect(container).toHaveClass("aspect-video", "w-full", "h-64", "text-xs", "tabular-nums");
    expect(container).not.toHaveAttribute("role");
  });

  it("sets a --color-<key> for each series in the config", async () => {
    await renderChart(<Chart />);
    const container = screen.getByTestId("chart");
    expect(container.style.getPropertyValue("--color-desktop")).toBe("var(--chart-1)");
    expect(container.style.getPropertyValue("--color-mobile")).toBe("var(--chart-3)");
  });

  it("follows config changes and drops colors it no longer has", async () => {
    const { rerender } = await renderChart(<Chart />);
    const container = screen.getByTestId("chart");
    rerender(<Chart config={{ desktop: { label: "Desktop", color: "var(--chart-2)" } }} />);
    expect(container.style.getPropertyValue("--color-desktop")).toBe("var(--chart-2)");
    expect(container.style.getPropertyValue("--color-mobile")).toBe("");
  });

  it("only takes keys that are names and values that are colors", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    await renderChart(
      <Chart
        config={{
          safe: { color: "color-mix(in oklch, var(--chart-2) 60%, oklch(0.5 0.1 250 / 50%))" },
          hex: { color: "#2563eb" },
          "x;}body{background:red": { color: "red" },
          "a b": { color: "red" },
          semicolon: { color: "red; background: url(https://example.com/x)" },
          braces: { color: "red}body{color:red" },
          url: { color: "url(https://example.com/x.svg#a)" },
          image: { color: "image(red)" },
          quote: { color: "var(--a, 'x')" },
        }}
      />,
    );
    const style = screen.getByTestId("chart").style;
    expect(style.getPropertyValue("--color-safe")).toContain("color-mix");
    expect(style.getPropertyValue("--color-hex")).toBe("#2563eb");
    const names = Array.from(style).filter((name) => name.startsWith("--color-"));
    expect(names.sort()).toEqual(["--color-hex", "--color-safe"]);
    expect(warn).toHaveBeenCalledTimes(7);
  });

  it("draws the chart once it has measured its box, as one named tab stop", async () => {
    await renderChart(
      <>
        <h2 id="chart-title">Visitors</h2>
        <Chart />
      </>,
    );
    const surface = screen.getByRole("application", { name: "Visitors" });
    expect(surface.tagName.toLowerCase()).toBe("svg");
    expect(surface).toHaveAttribute("tabindex", "0");
    expect(screen.getByTestId("chart")).toContainElement(surface);
    expect(document.querySelectorAll(".recharts-bar-rectangle")).toHaveLength(6);
  });

  it("gives Recharts' parts roop's tokens through its theme", async () => {
    await renderChart(<Chart />);
    const tick = document.querySelector(".recharts-cartesian-axis-tick-value");
    expect(tick).toHaveAttribute("fill", "var(--muted-foreground)");
    expect(document.querySelector(".recharts-cartesian-axis-line")).toBeInTheDocument();
    expect(screen.getByTestId("chart")).toHaveClass(
      "[&_.recharts-cartesian-axis-line]:stroke-border",
    );
  });

  it("draws value labels only when asked", async () => {
    const chart = (labels: boolean) => (
      <ChartContainer config={config}>
        <AreaChart data={data}>
          <Area dataKey="desktop" fill="var(--color-desktop)" isAnimationActive={false}>
            {labels && <LabelList dataKey="desktop" position="top" />}
          </Area>
        </AreaChart>
      </ChartContainer>
    );
    const { unmount } = await renderChart(chart(false));
    expect(document.querySelector(".recharts-area-curve")).toBeInTheDocument();
    expect(document.querySelector(".recharts-label-list text")).toBeNull();
    unmount();

    await renderChart(chart(true));
    // The container's class turns labels with a series' color to the foreground.
    const label = document.querySelector(".recharts-label-list text");
    expect(label?.getAttribute("fill")).toMatch(/^var\(--c/);
  });

  it("throws when a part is used outside a ChartContainer", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    function Reader() {
      useChart();
      return null;
    }
    expect(() => render(<Reader />)).toThrow("inside a ChartContainer");
  });
});

describe("ChartTooltip", () => {
  it("shows ChartTooltipContent by default, with labels from the config and grouped values", async () => {
    await renderChart(<Chart tooltip={<ChartTooltip defaultIndex={1} />} />);
    const tooltip = slot("chart-tooltip-content") as HTMLElement;
    expect(tooltip).toHaveAttribute("role", "status");
    expect(tooltip).toHaveClass("bg-popover", "text-popover-foreground", "shadow-edge-md");
    expect(tooltip).toHaveTextContent("February");
    expect(tooltip).toHaveTextContent("Desktop");
    expect(tooltip).toHaveTextContent("Mobile");
    expect(tooltip).toHaveTextContent(new Intl.NumberFormat().format(1305));
    expect(tooltip.querySelectorAll("svg rect")[0]).toHaveAttribute("fill", "var(--color-desktop)");
  });

  it("moves to the next point with the arrow keys", async () => {
    await renderChart(<Chart tooltip={<ChartTooltip />} />);
    const surface = screen.getByRole("application");
    act(() => surface.focus());
    fireEvent.keyDown(surface, { key: "ArrowRight" });
    await act(async () => {});
    const first = (slot("chart-tooltip-content") as HTMLElement).textContent;
    fireEvent.keyDown(surface, { key: "ArrowRight" });
    await act(async () => {});
    const second = (slot("chart-tooltip-content") as HTMLElement).textContent;
    expect(first).not.toEqual(second);
    expect(`${first}${second}`).toMatch(/January|February/);
  });

  it("formats values, hides the label and changes the mark", async () => {
    const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
    await renderChart(
      <Chart
        tooltip={
          <ChartTooltip
            defaultIndex={0}
            content={
              <ChartTooltipContent
                hideLabel
                indicator="line"
                valueFormatter={(value) => currency.format(Number(value))}
              />
            }
          />
        }
      />,
    );
    const tooltip = slot("chart-tooltip-content") as HTMLElement;
    expect(tooltip).not.toHaveTextContent("January");
    expect(tooltip).toHaveTextContent("$186.00");
    expect(tooltip).toHaveTextContent("$80.00");
    expect(tooltip.querySelector("svg")).toHaveClass("w-1");
  });

  it("names rows by a data field with nameKey", async () => {
    const pieConfig = {
      visitors: { label: "Visitors" },
      chrome: { label: "Chrome", color: "var(--chart-1)" },
    } satisfies ChartConfig;
    await renderChart(
      <ChartContainer config={pieConfig}>
        <LineChart data={[{ browser: "chrome", visitors: 10 }]}>
          <ChartTooltip
            defaultIndex={0}
            content={<ChartTooltipContent nameKey="browser" labelKey="visitors" />}
          />
          <Line dataKey="visitors" isAnimationActive={false} />
        </LineChart>
      </ChartContainer>,
    );
    const tooltip = slot("chart-tooltip-content") as HTMLElement;
    expect(tooltip).toHaveTextContent("Visitors");
    expect(tooltip).toHaveTextContent("Chrome");
  });

  it("keeps an empty live region while nothing is active", async () => {
    await renderChart(<Chart tooltip={<ChartTooltip />} />);
    expect(slot("chart-tooltip-content")).toBeNull();
    expect(document.querySelector(".recharts-tooltip-wrapper [role=status]")).toBeInTheDocument();
  });
});

describe("ChartLegend", () => {
  it("lists each series' label and icon from the config", async () => {
    function Icon({ className }: { className?: string }) {
      return <svg data-testid="icon" className={className} />;
    }
    await renderChart(
      <Chart
        legend={<ChartLegend />}
        config={{ ...config, mobile: { ...config.mobile, icon: Icon } }}
      />,
    );
    const legend = slot("chart-legend-content") as HTMLElement;
    const items = legend.querySelectorAll("li");
    expect(items).toHaveLength(2);
    expect(items[0]).toHaveTextContent("Desktop");
    expect(items[1]).toHaveTextContent("Mobile");
    expect(items[1]).toContainElement(screen.getByTestId("icon"));
    expect(items[0]?.querySelector("rect")).toHaveAttribute("fill", "var(--color-desktop)");
  });

  it("lists entries in the config's order, not by name", async () => {
    await renderChart(
      <Chart
        legend={<ChartLegend />}
        config={{ mobile: config.mobile, desktop: config.desktop }}
      />,
    );
    const items = (slot("chart-legend-content") as HTMLElement).querySelectorAll("li");
    expect([...items].map((item) => item.textContent)).toEqual(["Mobile", "Desktop"]);
  });

  it("hides icons with hideIcon", async () => {
    function Icon() {
      return <svg data-testid="icon" />;
    }
    await renderChart(
      <Chart
        legend={<ChartLegend content={<ChartLegendContent hideIcon />} />}
        config={{ ...config, mobile: { ...config.mobile, icon: Icon } }}
      />,
    );
    expect(screen.queryByTestId("icon")).toBeNull();
    expect(slot("chart-legend-content")).toHaveTextContent("Mobile");
  });
});
