import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { settle } from "@ui-sdk/core/testing";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import {
  Calendar,
  CalendarDay,
  CalendarGrid,
  CalendarHeader,
  CalendarHeading,
  CalendarMonthSelect,
  CalendarMonths,
  CalendarNext,
  CalendarPrevious,
  type CalendarProps,
  type CalendarValue,
  CalendarWeekday,
  CalendarWeekdays,
  CalendarWeeks,
  CalendarYearSelect,
  createCalendarController,
} from "./calendar";
import { DatePicker } from "./date-picker";

// A fixed locale and today, so names and the month shown don't depend on the machine.
function Days(props: CalendarProps) {
  return <Calendar aria-label="Date" locale="en-US" today="2026-10-16" {...props} />;
}

const day = (name: string) => screen.getByRole("gridcell", { name: new RegExp(`${name}, 2026`) });
const press = (name: string) => userEvent.click(screen.getByRole("button", { name }));

// ui-sdk's testing helpers have no calendar pattern, so roles and keys are asserted by hand.
describe("Calendar", () => {
  it("renders a named grid of days with one tab stop, on today", () => {
    const { container } = render(<Days />);
    const grid = screen.getByRole("grid", { name: "October 2026" });
    expect(within(grid).getAllByRole("columnheader")).toHaveLength(7);
    expect(within(grid).getByRole("columnheader", { name: "Sunday" })).toHaveTextContent("Sun");
    expect(screen.getByRole("heading", { name: "October 2026" })).toBeInTheDocument();
    expect(day("October 16")).toHaveAttribute("aria-current", "date");
    expect(container.querySelectorAll("td[tabindex='0']")).toHaveLength(1);
    expect(day("October 16")).toHaveAttribute("tabindex", "0");
  });

  it("picks one date, uncontrolled", async () => {
    const onValueChange = vi.fn();
    render(<Days defaultValue="2026-10-16" onValueChange={onValueChange} />);
    expect(day("October 16")).toHaveAttribute("aria-selected", "true");
    await userEvent.click(day("October 20"));
    expect(onValueChange).toHaveBeenLastCalledWith(
      "2026-10-20",
      expect.objectContaining({ reason: "item-press" }),
    );
    expect(day("October 20")).toHaveAttribute("aria-selected", "true");
    expect(day("October 16")).toHaveAttribute("aria-selected", "false");
  });

  it("clears the selected date on a second press when deselectable", async () => {
    const onValueChange = vi.fn();
    render(<Days defaultValue="2026-10-16" deselectable onValueChange={onValueChange} />);
    await userEvent.click(day("October 16"));
    expect(onValueChange).toHaveBeenLastCalledWith(null, expect.anything());
  });

  it("moves and picks with the keyboard", async () => {
    render(<Days />);
    await userEvent.tab(); // Previous
    await userEvent.tab(); // Next
    await userEvent.tab();
    expect(day("October 16")).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}{ArrowDown}");
    expect(day("October 24")).toHaveFocus();
    await userEvent.keyboard("{Home}");
    expect(day("October 18")).toHaveFocus();
    await userEvent.keyboard("{End}");
    expect(day("October 24")).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    expect(day("October 24")).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("{PageDown}");
    expect(screen.getByRole("grid", { name: "November 2026" })).toBeInTheDocument();
    expect(day("November 24")).toHaveFocus();
    await userEvent.keyboard("{Shift>}{PageUp}{/Shift}");
    expect(screen.getByRole("grid", { name: "November 2025" })).toBeInTheDocument();
  });

  it("swaps the arrow keys right to left", async () => {
    render(
      <div dir="rtl">
        <Days />
      </div>,
    );
    act(() => day("October 16").focus());
    await userEvent.keyboard("{ArrowLeft}");
    expect(day("October 17")).toHaveFocus();
  });

  it("turns the month with Previous and Next, and stops at min and max", async () => {
    const onMonthChange = vi.fn();
    render(<Days min="2026-10-05" max="2026-11-20" onMonthChange={onMonthChange} />);
    const previous = screen.getByRole("button", { name: "Previous month" });
    expect(previous).toHaveAttribute("aria-disabled", "true");
    expect(previous).toHaveClass("data-disabled:opacity-50");
    await press("Next month");
    expect(onMonthChange).toHaveBeenLastCalledWith(
      "2026-11",
      expect.objectContaining({ reason: "next-press" }),
    );
    expect(screen.getByRole("button", { name: "Next month" })).toHaveAttribute(
      "aria-disabled",
      "true",
    );
  });

  it("blocks days past min and max, and unavailable days, which keys still reach", async () => {
    const onValueChange = vi.fn();
    render(
      <Days
        min="2026-10-05"
        max="2026-10-25"
        unavailable={[{ weekday: [0, 6] }, "2026-10-20"]}
        onValueChange={onValueChange}
      />,
    );
    expect(day("October 4")).toHaveAttribute("aria-disabled", "true");
    expect(day("October 26")).not.toHaveAttribute("data-unavailable");
    expect(day("October 26")).toHaveAttribute("aria-disabled", "true");
    expect(day("October 10")).toHaveAttribute("data-unavailable");
    act(() => day("October 19").focus());
    await userEvent.keyboard("{ArrowRight}");
    expect(day("October 20")).toHaveFocus();
    expect(day("October 20")).toHaveAttribute("aria-disabled", "true");
    await userEvent.keyboard("{Enter}");
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("keeps focus in the calendar when a day that can't be picked is pressed", async () => {
    render(<Days min="2026-10-05" unavailable="2026-10-20" />);
    await userEvent.click(day("October 19"));
    await userEvent.click(day("October 20"));
    expect(day("October 20")).toHaveFocus();
    await userEvent.click(day("October 2"));
    expect(day("October 20")).toHaveFocus();
    expect(day("October 19")).toHaveAttribute("aria-selected", "true");
  });

  it("picks several dates, sorted, and takes one out on a second press", async () => {
    const onValueChange = vi.fn();
    render(<Days mode="multiple" defaultValue={["2026-10-16"]} onValueChange={onValueChange} />);
    expect(screen.getByRole("grid")).toHaveAttribute("aria-multiselectable", "true");
    await userEvent.click(day("October 6"));
    expect(onValueChange).toHaveBeenLastCalledWith(["2026-10-06", "2026-10-16"], expect.anything());
    await userEvent.click(day("October 16"));
    expect(onValueChange).toHaveBeenLastCalledWith(["2026-10-06"], expect.anything());
  });

  it("picks a range, previewing it from its start", async () => {
    const onValueChange = vi.fn();
    render(<Days mode="range" onValueChange={onValueChange} />);
    await userEvent.click(day("October 12"));
    expect(onValueChange).not.toHaveBeenCalled();
    await userEvent.hover(day("October 15"));
    expect(day("October 14")).toHaveAttribute("data-preview");
    await userEvent.click(day("October 15"));
    expect(onValueChange).toHaveBeenLastCalledWith(
      ["2026-10-12", "2026-10-15"],
      expect.objectContaining({ reason: "item-press" }),
    );
    expect(day("October 12")).toHaveAttribute("data-range-start");
    expect(day("October 13")).toHaveAttribute("data-range-middle");
    expect(day("October 15")).toHaveAttribute("data-range-end");
    expect(day("October 13")).not.toHaveAttribute("data-preview");
  });

  it("drops a half-picked range on Escape", async () => {
    const onAnchorChange = vi.fn();
    render(<Days mode="range" onAnchorChange={onAnchorChange} />);
    await userEvent.click(day("October 12"));
    await userEvent.keyboard("{Escape}");
    expect(onAnchorChange).toHaveBeenLastCalledWith(
      null,
      expect.objectContaining({ reason: "escape-key" }),
    );
    expect(day("October 12")).toHaveAttribute("aria-selected", "false");
  });

  it("keeps a range within minDays and maxDays", async () => {
    const onValueChange = vi.fn();
    render(<Days mode="range" minDays={3} maxDays={5} onValueChange={onValueChange} />);
    await userEvent.click(day("October 12"));
    expect(day("October 13")).toHaveAttribute("aria-disabled", "true");
    expect(day("October 14")).not.toHaveAttribute("aria-disabled");
    expect(day("October 17")).toHaveAttribute("aria-disabled", "true");
    await userEvent.click(day("October 14"));
    expect(onValueChange).toHaveBeenLastCalledWith(["2026-10-12", "2026-10-14"], expect.anything());
  });

  it("shows a grid for each month, and pages by all of them", async () => {
    render(<Days months={2} pageBy="page" />);
    expect(screen.getAllByRole("grid")).toHaveLength(2);
    expect(screen.getByRole("heading")).toHaveTextContent(/October\s–\sNovember 2026/);
    await press("Next month");
    expect(screen.getByRole("grid", { name: "December 2026" })).toBeInTheDocument();
    expect(screen.getByRole("grid", { name: "January 2027" })).toBeInTheDocument();
  });

  it("takes a locale and a first day of the week", () => {
    render(<Days locale="de-DE" />);
    expect(screen.getByRole("grid", { name: "Oktober 2026" })).toBeInTheDocument();
    expect(screen.getAllByRole("columnheader")[0]).toHaveAccessibleName("Montag");
  });

  it("starts the week on weekStartsOn, whatever the locale", () => {
    render(<Days weekStartsOn={6} weekdayFormat="two-letter" />);
    const [first] = screen.getAllByRole("columnheader");
    expect(first).toHaveAccessibleName("Saturday");
    expect(first).toHaveTextContent("Sa");
  });

  it("keeps a controlled value and month until they change", async () => {
    const onValueChange = vi.fn();
    render(<Days value="2026-10-16" month="2026-10" onValueChange={onValueChange} />);
    await userEvent.click(day("October 20"));
    await press("Next month");
    expect(onValueChange).toHaveBeenCalledOnce();
    expect(day("October 16")).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("grid", { name: "October 2026" })).toBeInTheDocument();
  });

  it("follows a controlled value, and keeps it when the change is canceled", async () => {
    function Controlled() {
      const [value, setValue] = useState<CalendarValue>("2026-10-16");
      return (
        <Days
          value={value}
          onValueChange={(next, details) =>
            next === "2026-10-21" ? details.cancel() : setValue(next)
          }
        />
      );
    }
    render(<Controlled />);
    await userEvent.click(day("October 20"));
    expect(day("October 20")).toHaveAttribute("aria-selected", "true");
    await userEvent.click(day("October 21"));
    expect(day("October 20")).toHaveAttribute("aria-selected", "true");
  });

  it("is driven by a controller", async () => {
    const controller = createCalendarController();
    render(<Days controller={controller} max="2026-12-31" />);
    act(() => {
      expect(controller.setValue("2026-10-20")).toBe(true);
      expect(controller.setValue("2027-01-01")).toBe(false);
    });
    expect(controller.getValue()).toBe("2026-10-20");
    act(() => void controller.next());
    expect(controller.getMonth()).toBe("2026-11");
    act(() => controller.focus("2026-12-05"));
    await act(settle);
    expect(day("December 5")).toHaveFocus();
  });

  it("can't be picked, focused or turned when disabled", async () => {
    const onValueChange = vi.fn();
    const { container } = render(<Days disabled onValueChange={onValueChange} />);
    expect(screen.getByRole("grid")).toHaveAttribute("aria-disabled", "true");
    expect(container.querySelector("td[tabindex]")).toBeNull();
    await press("Next month");
    expect(screen.getByRole("grid", { name: "October 2026" })).toBeInTheDocument();
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("moves but doesn't pick when read-only", async () => {
    const onValueChange = vi.fn();
    render(<Days readOnly onValueChange={onValueChange} />);
    expect(screen.getByRole("grid")).toHaveAttribute("aria-readonly", "true");
    await userEvent.click(day("October 20"));
    await userEvent.keyboard("{ArrowRight}{Enter}");
    expect(day("October 21")).toHaveFocus();
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("jumps with the month and year selects", async () => {
    render(
      <Days min="2020-01-01" max="2026-11-30">
        <CalendarHeader>
          <CalendarHeading className="sr-only" />
          <CalendarMonthSelect />
          <CalendarYearSelect />
        </CalendarHeader>
        <CalendarMonths />
      </Days>,
    );
    const month = screen.getByRole("combobox", { name: "Month" });
    const year = screen.getByRole("combobox", { name: "Year" });
    expect(month).toHaveDisplayValue("October");
    expect(within(month).getByRole("option", { name: "December" })).toBeDisabled();
    expect(within(year).getAllByRole("option")).toHaveLength(7);
    await userEvent.selectOptions(year, "2024");
    await userEvent.selectOptions(month, "February");
    expect(screen.getByRole("grid", { name: "February 2024" })).toBeInTheDocument();
  });

  it("renders your own weekdays and days, merging className on every part", () => {
    render(
      <Days className="w-full" showOutsideDays={false}>
        <CalendarHeader className="justify-start">
          <CalendarPrevious className="order-last" />
          <CalendarHeading className="flex-1" />
          <CalendarNext className="order-first" />
        </CalendarHeader>
        <CalendarGrid className="w-full">
          <CalendarWeekdays>
            {(index) => <CalendarWeekday index={index} className="h-6" />}
          </CalendarWeekdays>
          <CalendarWeeks>
            {(cell) => (
              <CalendarDay value={cell.date} className="h-12">
                {(state) => `${state.label}!`}
              </CalendarDay>
            )}
          </CalendarWeeks>
        </CalendarGrid>
      </Days>,
    );
    expect(day("October 16")).toHaveTextContent("16!");
    expect(day("October 16")).toHaveClass("rounded-md", "h-12");
    expect(screen.getByRole("columnheader", { name: "Sunday" })).toHaveClass("h-6", "text-xs");
    expect(screen.getByRole("grid")).toHaveClass("border-separate", "w-full");
    expect(screen.getByRole("heading")).toHaveClass("text-sm", "flex-1");
    expect(screen.getByRole("button", { name: "Previous month" })).toHaveClass("order-last");
    expect(screen.getByRole("button", { name: "Next month" })).toHaveClass("order-first");
    expect(document.querySelector("[data-slot=calendar]")).toHaveClass("flex", "w-full");
    expect(document.querySelector("[data-slot=calendar-header]")).toHaveClass("justify-start");
  });

  it("looks the same in a DatePicker", async () => {
    const { container } = render(<Days defaultValue="2026-10-16" />);
    const classes = (root: Element) =>
      [...root.querySelectorAll("button, h2, table, th, td")].map((el) => el.className);
    const own = classes(container);
    render(<DatePicker locale="en-US" today="2026-10-16" defaultValue="2026-10-16" />);
    await press("Choose date, Friday, October 16, 2026");
    await act(settle);
    expect(classes(screen.getByRole("dialog"))).toEqual(own);
  });
});
