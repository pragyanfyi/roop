import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { settle } from "@ui-sdk/core/testing";
import { describe, expect, it } from "vitest";
import {
  createTimelineController,
  Timeline,
  TimelineConnector,
  TimelineDescription,
  TimelineGroup,
  TimelineGroupLabel,
  TimelineItem,
  TimelineMarker,
  type TimelineProps,
  type TimelineStatus,
  TimelineTime,
  TimelineTitle,
} from "./timeline";

type Event = { value: string; status?: TimelineStatus };

const events: Event[] = [{ value: "Placed" }, { value: "Packed" }, { value: "Shipped" }];
const order: Event[] = [
  { value: "Placed", status: "complete" },
  { value: "Packed", status: "current" },
  { value: "Shipped", status: "upcoming" },
];

function EventItem({ value, status }: Event) {
  return (
    <TimelineItem value={value} status={status}>
      <TimelineMarker />
      <TimelineConnector />
      <TimelineTitle>{value}</TimelineTitle>
      <TimelineTime dateTime="2026-11-01">Nov 1</TimelineTime>
      <TimelineDescription>About {value}</TimelineDescription>
      <a href="#details">{value} details</a>
    </TimelineItem>
  );
}

function History({ items = events, ...props }: Partial<TimelineProps> & { items?: Event[] }) {
  return (
    <Timeline aria-label="History" {...props}>
      {items.map((event) => (
        <EventItem key={event.value} {...event} />
      ))}
    </Timeline>
  );
}

// Mounts and lets the timeline measure its events, which happens a microtask later.
async function show(ui: React.ReactElement) {
  const view = render(ui);
  await act(settle);
  return view;
}

const event = (name: string, role = "listitem") => screen.getByRole(role, { name });
const part = (name: string, slot: string) =>
  event(name).querySelector(`[data-slot=timeline-${slot}]`) as HTMLElement;
function press(key: string, from: Element = document.activeElement as Element) {
  fireEvent.keyDown(from, { key });
}

describe("Timeline", () => {
  it("is a named list of events, named by title and described by time and description", async () => {
    await show(<History />);
    const list = screen.getByRole("list", { name: "History" });
    expect(list).toHaveAttribute("data-orientation", "vertical");
    expect(within(list).getAllByRole("listitem")).toHaveLength(3);
    expect(event("Placed")).toHaveAccessibleDescription("Nov 1 About Placed");
    expect(part("Placed", "time")).toHaveAttribute("datetime", "2026-11-01");
    expect(part("Placed", "marker")).toHaveAttribute("aria-hidden", "true");
    expect(part("Placed", "connector")).toHaveAttribute("aria-hidden", "true");
  });

  it("marks the first and last events, also after one is added", async () => {
    const view = await show(<History />);
    expect(event("Placed")).toHaveAttribute("data-first");
    expect(event("Shipped")).toHaveAttribute("data-last");
    view.rerender(<History items={[...events, { value: "Delivered" }]} />);
    await act(settle);
    expect(event("Shipped")).not.toHaveAttribute("data-last");
    expect(event("Delivered")).toHaveAttribute("data-last");
  });

  it("holds one tab stop that the arrow keys, Home and End move, wrapping around", async () => {
    await show(<History />);
    const stops = () => screen.getAllByRole("listitem").filter((item) => item.tabIndex === 0);
    expect(stops()).toEqual([event("Placed")]);
    act(() => event("Placed").focus());
    press("ArrowDown");
    expect(event("Packed")).toHaveFocus();
    expect(stops()).toEqual([event("Packed")]);
    press("End");
    expect(event("Shipped")).toHaveFocus();
    press("ArrowDown");
    expect(event("Placed")).toHaveFocus();
    press("ArrowUp");
    expect(event("Shipped")).toHaveFocus();
    press("Home");
    expect(event("Placed")).toHaveFocus();
    press("ArrowRight");
    expect(event("Placed")).toHaveFocus();
  });

  it("leaves arrow keys to the controls inside an event", async () => {
    await show(<History />);
    const link = screen.getByRole("link", { name: "Placed details" });
    act(() => link.focus());
    press("ArrowDown");
    expect(link).toHaveFocus();
  });

  it("stops at either end without loop", async () => {
    await show(<History loop={false} />);
    act(() => event("Placed").focus());
    press("ArrowUp");
    expect(event("Placed")).toHaveFocus();
    press("End");
    press("ArrowDown");
    expect(event("Shipped")).toHaveFocus();
  });

  it("moves with Left and Right when horizontal, swapped right to left", async () => {
    await show(<History orientation="horizontal" />);
    expect(part("Placed", "marker")).toHaveAttribute("data-orientation", "horizontal");
    act(() => event("Placed").focus());
    press("ArrowDown");
    expect(event("Placed")).toHaveFocus();
    press("ArrowRight");
    expect(event("Packed")).toHaveFocus();
  });

  it("swaps Left and Right in right-to-left text", async () => {
    await show(
      <div dir="rtl">
        <History orientation="horizontal" />
      </div>,
    );
    act(() => event("Placed").focus());
    press("ArrowLeft");
    expect(event("Packed")).toHaveFocus();
    press("ArrowRight");
    expect(event("Placed")).toHaveFocus();
  });

  it("shows each event's status on its parts and starts on the current one", async () => {
    await show(<History items={order} />);
    for (const slot of ["marker", "connector", "title", "time", "description"]) {
      expect(part("Placed", slot)).toHaveAttribute("data-complete");
      expect(part("Packed", slot)).toHaveAttribute("data-current");
      expect(part("Shipped", slot)).toHaveAttribute("data-upcoming");
    }
    expect(event("Packed")).toHaveAttribute("aria-current", "step");
    expect(event("Placed")).not.toHaveAttribute("aria-current");
    expect(event("Packed")).toHaveAttribute("tabindex", "0");
    expect(event("Placed")).toHaveAttribute("tabindex", "-1");
  });

  it("focuses an event through a controller", async () => {
    const controller = createTimelineController();
    await show(<History controller={controller} />);
    act(() => controller.focus("Shipped"));
    expect(event("Shipped")).toHaveFocus();
  });

  it("groups events under dates in one list with one tab stop", async () => {
    await show(
      <Timeline aria-label="Activity">
        <TimelineGroup>
          <TimelineGroupLabel>Today</TimelineGroupLabel>
          <EventItem value="Placed" />
          <EventItem value="Packed" />
        </TimelineGroup>
        <TimelineGroup>
          <TimelineGroupLabel>Yesterday</TimelineGroupLabel>
          <EventItem value="Shipped" />
        </TimelineGroup>
      </Timeline>,
    );
    expect(screen.getAllByRole("list")).toHaveLength(1);
    expect(screen.getByText("Today")).toHaveAttribute("data-slot", "timeline-group-label");
    expect(event("Placed")).toHaveAttribute("data-first");
    expect(event("Packed")).not.toHaveAttribute("data-last");
    expect(event("Shipped")).toHaveAttribute("data-last");
    act(() => event("Packed").focus());
    press("ArrowDown");
    expect(event("Shipped")).toHaveFocus();
  });

  it("is a feed of numbered articles that Page Down moves through as it grows", async () => {
    const view = await show(<History feed />);
    const feed = screen.getByRole("feed", { name: "History" });
    expect(feed).not.toHaveAttribute("aria-busy");
    expect(event("Packed", "article")).toHaveAttribute("aria-posinset", "2");
    expect(event("Packed", "article")).toHaveAttribute("aria-setsize", "3");

    const link = screen.getByRole("link", { name: "Placed details" });
    act(() => link.focus());
    press("PageDown");
    expect(event("Packed", "article")).toHaveFocus();
    press("PageUp");
    expect(event("Placed", "article")).toHaveFocus();

    view.rerender(<History feed busy />);
    expect(feed).toHaveAttribute("aria-busy", "true");
    expect(feed).toHaveAttribute("data-busy");
    view.rerender(<History feed items={[...events, { value: "Delivered" }]} />);
    await act(settle);
    expect(feed).not.toHaveAttribute("aria-busy");
    expect(event("Delivered", "article")).toHaveAttribute("aria-posinset", "4");
    expect(event("Placed", "article")).toHaveAttribute("aria-setsize", "4");
    expect(event("Placed", "article")).toHaveFocus();
  });

  it("passes render and className through", async () => {
    await show(
      <Timeline aria-label="Releases" className="max-w-sm">
        <TimelineItem className="pb-2">
          <TimelineTitle render={<h3 />}>Version 2.4</TimelineTitle>
        </TimelineItem>
      </Timeline>,
    );
    expect(screen.getByRole("list")).toHaveClass("max-w-sm");
    expect(event("Version 2.4")).toHaveClass("pb-2");
    expect(screen.getByRole("heading", { level: 3 })).toHaveTextContent("Version 2.4");
  });
});
