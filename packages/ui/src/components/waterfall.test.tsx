import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { settle } from "@ui-sdk/core/testing";
import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import {
  createWaterfallController,
  visibleWaterfallRows,
  Waterfall,
  WaterfallAxis,
  WaterfallBar,
  WaterfallCell,
  WaterfallColumnHeader,
  type WaterfallData,
  WaterfallHeaderRow,
  WaterfallIndicator,
  WaterfallMark,
  type WaterfallProps,
  WaterfallRow,
  WaterfallRowHeader,
  WaterfallTick,
} from "./waterfall";

const trace: WaterfallData = [
  {
    value: "checkout",
    label: "checkout",
    start: 0,
    duration: 1000,
    children: [
      { value: "auth", label: "auth", start: 0, duration: 100 },
      {
        value: "payment",
        label: "payment",
        start: 400,
        duration: 500,
        children: [{ value: "gateway", label: "gateway", start: 500, duration: 1 }],
      },
    ],
  },
  { value: "email", label: "email", start: 900, duration: 100 },
];

const spans = visibleWaterfallRows(trace, ["checkout", "payment"]).map(({ item }) => item);

function Trace({ failed, ...props }: Partial<WaterfallProps> & { failed?: string }) {
  return (
    <Waterfall aria-label="Trace" items={trace} {...props}>
      <WaterfallHeaderRow>
        <WaterfallColumnHeader>Span</WaterfallColumnHeader>
        <WaterfallColumnHeader align="end">Time</WaterfallColumnHeader>
        <WaterfallColumnHeader aria-label="Timeline">
          <WaterfallAxis maxTicks={4} />
          <WaterfallMark time={250}>Early</WaterfallMark>
          <WaterfallMark time={750}>Late</WaterfallMark>
        </WaterfallColumnHeader>
      </WaterfallHeaderRow>
      {spans.map((span) => (
        <WaterfallRow key={span.value} value={span.value} invalid={failed === span.value}>
          <WaterfallRowHeader>
            {span.children && <WaterfallIndicator />}
            {span.label}
          </WaterfallRowHeader>
          <WaterfallCell align="end">{span.duration}</WaterfallCell>
          <WaterfallBar variant="chart-3" />
        </WaterfallRow>
      ))}
    </Waterfall>
  );
}

const grid = () => screen.getByRole("treegrid", { name: "Trace" });
const header = (name: string) => screen.getByRole("rowheader", { name, hidden: true });
const row = (name: string) => header(name).closest("[role=row]") as HTMLElement;
const slot = (el: Element, name: string) => el.querySelector(`[data-slot=${name}]`) as HTMLElement;
const key = (el: Element, name: string) => fireEvent.keyDown(el, { key: name });

// ui-sdk's `checkPattern` has no treegrid pattern, so these check its roles and keys.
describe("Waterfall", () => {
  it("draws a header, an axis and a row for every span without children", async () => {
    render(<Waterfall aria-label="Trace" items={trace} />);
    await act(settle);
    expect(within(grid()).getAllByRole("columnheader")).toHaveLength(2);
    expect(screen.getByRole("columnheader", { name: "Timeline" })).toBeInTheDocument();
    expect(slot(grid(), "waterfall-axis")).toHaveAttribute("aria-hidden", "true");
    expect(slot(grid(), "waterfall-tick")).toBeInTheDocument();
    expect(within(grid()).getAllByRole("rowheader", { hidden: true })).toHaveLength(5);
    expect(row("checkout")).toBeVisible();
    expect(row("auth")).not.toBeVisible();
    expect(slot(row("checkout"), "waterfall-indicator")).toBeInTheDocument();
    expect(slot(row("email"), "waterfall-indicator")).toBeNull();
  });

  it("puts className on the frame and everything else on the treegrid", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<Trace className="max-h-72" id="trace" ref={ref} />);
    const frame = grid().parentElement;
    expect(frame).toHaveAttribute("data-slot", "waterfall-frame");
    expect(frame).toHaveClass("max-h-72", "overflow-auto");
    expect(grid()).toHaveAttribute("id", "trace");
    expect(ref.current).toBe(grid());
  });

  it("tells each row's level, place and state", async () => {
    render(<Trace defaultExpanded={["checkout"]} defaultValue="auth" />);
    await act(settle);
    expect(row("checkout")).toHaveAttribute("aria-expanded", "true");
    expect(row("payment")).toHaveAttribute("aria-expanded", "false");
    expect(row("payment")).toHaveAttribute("aria-level", "2");
    expect(row("payment")).toHaveAttribute("aria-posinset", "2");
    expect(row("payment")).toHaveAttribute("aria-setsize", "2");
    expect(row("auth")).toHaveAttribute("aria-selected", "true");
    expect(row("auth")).not.toHaveAttribute("aria-expanded");
    expect(row("auth").style.getPropertyValue("--waterfall-level")).toBe("2");
  });

  it("places bars, ticks and marks on the axis", async () => {
    render(<Trace />);
    await act(settle);
    expect(row("payment").style.getPropertyValue("--waterfall-start")).toBe("40%");
    expect(row("payment").style.getPropertyValue("--waterfall-size")).toBe("50%");
    expect(slot(row("payment"), "waterfall-bar-fill")).toHaveClass("waterfall-bar", "bg-chart-3");
    const ticks = grid().querySelectorAll<HTMLElement>("[data-slot=waterfall-tick]");
    expect([...ticks].map((tick) => tick.textContent)).toEqual([
      "0 sec",
      "0.2 sec",
      "0.4 sec",
      "0.6 sec",
    ]);
    expect(ticks[1]?.style.getPropertyValue("--waterfall-tick")).toBe("20%");
    expect(screen.getByText("Early")).toHaveAttribute("data-side", "end");
    expect(screen.getByText("Late")).toHaveAttribute("data-side", "start");
  });

  it("follows the range, and leaves out what's outside it", async () => {
    const { rerender } = render(<Trace range={[400, 800]} />);
    await act(settle);
    expect(row("payment").style.getPropertyValue("--waterfall-size")).toBe("100%");
    expect(row("auth")).toHaveAttribute("data-outside");
    expect(row("email")).toHaveAttribute("data-outside");
    expect(row("gateway")).not.toHaveAttribute("data-outside");
    expect(slot(row("auth"), "waterfall-bar-fill")).toHaveClass("group-data-outside/row:hidden");
    expect(screen.getByText("Early").parentElement).toHaveAttribute("data-outside");
    expect(screen.getByText("Late").parentElement).not.toHaveAttribute("data-outside");
    rerender(<Trace />);
    expect(row("auth")).not.toHaveAttribute("data-outside");
  });

  it("formats times on the axis and in each bar's name", async () => {
    const { rerender } = render(<Trace locale="en" />);
    await act(settle);
    const bar = (name: string) => slot(row(name), "waterfall-bar");
    expect(bar("payment")).toHaveAttribute("aria-label", "Starts at 400 ms, lasts 500 ms");
    rerender(
      <Trace
        format={(ms) => `${ms / 1000}s`}
        getBarLabel={(item, { start, duration }) => `${item.label}: ${start} for ${duration}`}
      />,
    );
    expect(bar("payment")).toHaveAttribute("aria-label", "payment: 0.4s for 0.5s");
    expect(slot(grid(), "waterfall-tick")).toHaveTextContent("0s");
  });

  it("draws custom ticks, and none outside the range", async () => {
    render(
      <Waterfall aria-label="Trace" items={trace} range={[0, 500]}>
        <WaterfallHeaderRow>
          <WaterfallColumnHeader aria-label="Timeline">
            <WaterfallAxis>
              <WaterfallTick time={250}>Half</WaterfallTick>
              <WaterfallTick time={400}>{({ time }) => `t${time}`}</WaterfallTick>
              <WaterfallTick time={900}>Gone</WaterfallTick>
            </WaterfallAxis>
          </WaterfallColumnHeader>
        </WaterfallHeaderRow>
      </Waterfall>,
    );
    await act(settle);
    expect(screen.getByText("Half")).toBeInTheDocument();
    expect(screen.getByText("t400")).toBeInTheDocument();
    expect(screen.queryByText("Gone")).not.toBeInTheDocument();
  });

  it("expands from the indicator without selecting, and selects from the row", async () => {
    const onValueChange = vi.fn();
    const onExpandedChange = vi.fn();
    render(<Trace onValueChange={onValueChange} onExpandedChange={onExpandedChange} />);
    await act(settle);
    fireEvent.click(slot(row("checkout"), "waterfall-indicator"));
    await act(settle);
    expect(row("auth")).toBeVisible();
    expect(onExpandedChange).toHaveBeenLastCalledWith(
      ["checkout"],
      expect.objectContaining({ reason: "trigger-press" }),
    );
    expect(onValueChange).not.toHaveBeenCalled();
    fireEvent.click(slot(row("auth"), "waterfall-bar"));
    await act(settle);
    expect(row("auth")).toHaveAttribute("aria-selected", "true");
    expect(onValueChange).toHaveBeenLastCalledWith(
      "auth",
      expect.objectContaining({ reason: "item-press" }),
    );
  });

  it("is one tab stop walked with the arrow keys", async () => {
    render(<Trace />);
    await act(settle);
    expect(grid().querySelectorAll("[tabindex='0']")).toHaveLength(1);
    act(() => row("checkout").focus());
    key(row("checkout"), "ArrowRight");
    await act(settle);
    expect(row("checkout")).toHaveAttribute("aria-expanded", "true");
    key(row("checkout"), "ArrowDown");
    expect(row("auth")).toHaveFocus();
    key(row("auth"), "ArrowRight");
    expect(header("auth")).toHaveFocus();
    key(header("auth"), "End");
    expect(slot(row("auth"), "waterfall-bar")).toHaveFocus();
    key(slot(row("auth"), "waterfall-bar"), "ArrowDown");
    expect(slot(row("payment"), "waterfall-bar")).toHaveFocus();
    expect(grid().querySelectorAll("[tabindex='0']")).toHaveLength(1);
    act(() => row("payment").focus());
    key(row("payment"), "Enter");
    expect(row("payment")).toHaveAttribute("aria-selected", "true");
    key(row("payment"), "ArrowLeft");
    expect(row("checkout")).toHaveFocus();
    key(row("checkout"), "e");
    expect(row("email")).toHaveFocus();
  });

  it("swaps Left and Right in right-to-left text", async () => {
    render(
      <div dir="rtl">
        <Trace />
      </div>,
    );
    await act(settle);
    act(() => row("checkout").focus());
    key(row("checkout"), "ArrowLeft");
    await act(settle);
    expect(row("checkout")).toHaveAttribute("aria-expanded", "true");
    key(row("checkout"), "ArrowRight");
    await act(settle);
    expect(row("checkout")).toHaveAttribute("aria-expanded", "false");
  });

  it("is controlled, and a change can be canceled", async () => {
    function Controlled() {
      const [expanded, setExpanded] = React.useState(["checkout"]);
      const [value, setValue] = React.useState<string | null>("auth");
      return (
        <Trace
          expanded={expanded}
          onExpandedChange={(next, details) =>
            next.includes("payment") ? details.cancel() : setExpanded(next)
          }
          value={value}
          onValueChange={(next, details) => (next === "email" ? details.cancel() : setValue(next))}
        />
      );
    }
    render(<Controlled />);
    await act(settle);
    fireEvent.click(slot(row("payment"), "waterfall-indicator"));
    fireEvent.click(row("email"));
    await act(settle);
    expect(row("gateway")).not.toBeVisible();
    expect(row("auth")).toHaveAttribute("aria-selected", "true");
    fireEvent.click(row("payment"));
    fireEvent.click(slot(row("checkout"), "waterfall-indicator"));
    await act(settle);
    expect(row("payment")).toHaveAttribute("data-selected");
    expect(row("payment")).not.toBeVisible();
  });

  it("is driven from outside by a controller", async () => {
    const controller = createWaterfallController();
    const onHighlight = vi.fn();
    render(<Trace controller={controller} onHighlight={onHighlight} />);
    await act(settle);
    act(() => controller.reveal("gateway"));
    await act(settle);
    expect(controller.getExpanded()).toEqual(expect.arrayContaining(["checkout", "payment"]));
    expect(row("gateway")).toHaveFocus();
    expect(onHighlight).toHaveBeenLastCalledWith("gateway", expect.objectContaining({ index: 3 }));
    act(() => {
      controller.setValue("email");
      controller.collapseAll();
    });
    await act(settle);
    expect(controller.getValue()).toBe("email");
    expect(row("auth")).not.toBeVisible();
    act(() => {
      controller.expandAll();
    });
    await act(settle);
    expect(row("gateway")).toBeVisible();
  });

  it("turns an invalid span destructive", () => {
    render(<Trace failed="payment" />);
    expect(row("payment")).toHaveAttribute("data-invalid");
    expect(row("auth")).not.toHaveAttribute("data-invalid");
    expect(header("payment")).toHaveClass("group-data-invalid/row:text-destructive");
    expect(slot(row("payment"), "waterfall-bar-fill")).toHaveClass(
      "group-data-invalid/row:bg-destructive",
    );
  });

  it("draws children inside the bar and a custom indicator", () => {
    render(
      <Waterfall aria-label="Trace" items={trace}>
        <WaterfallRow value="checkout">
          <WaterfallRowHeader>
            <WaterfallIndicator>
              <svg data-testid="icon" aria-hidden="true" />
            </WaterfallIndicator>
            checkout
          </WaterfallRowHeader>
          <WaterfallBar>{({ branch }) => (branch ? "branch" : "leaf")}</WaterfallBar>
        </WaterfallRow>
      </Waterfall>,
    );
    expect(slot(grid(), "waterfall-bar-fill")).toHaveTextContent("branch");
    expect(slot(grid(), "waterfall-indicator")).toContainElement(screen.getByTestId("icon"));
    expect(slot(grid(), "waterfall-indicator").querySelectorAll("svg")).toHaveLength(1);
  });
});
