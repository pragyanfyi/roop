import { act, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { settle } from "@ui-sdk/core/testing";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";
import {
  DatePicker,
  DatePickerCalendar,
  DatePickerClear,
  DatePickerContent,
  DatePickerGroup,
  DatePickerHint,
  DatePickerInput,
  DatePickerPreset,
  type DatePickerProps,
  DatePickerTrigger,
} from "./date-picker";
import { Field, FieldDescription, FieldError, FieldLabel } from "./field";

// A fixed locale and today, so formatted text and the calendar's month don't depend on the machine.
function Picker(props: DatePickerProps) {
  return (
    <DatePicker locale="en-US" today="2026-10-16" {...props}>
      <DatePickerGroup>
        <DatePickerInput aria-label="Due date" />
        <DatePickerClear />
        <DatePickerTrigger />
      </DatePickerGroup>
      <DatePickerContent />
    </DatePicker>
  );
}

async function open() {
  await userEvent.click(screen.getByRole("button", { name: /^Choose date/ }));
  await act(settle);
  return screen.getByRole("dialog", { name: "Choose date" });
}

describe("DatePicker", () => {
  it("renders a text field with the date formatted in the locale", () => {
    render(<Picker defaultValue="2026-10-16" />);
    expect(screen.getByRole("textbox", { name: "Due date" })).toHaveValue("10/16/2026");
  });

  it("opens a dialog from its trigger, with focus on the selected day", async () => {
    render(<Picker defaultValue="2026-10-16" />);
    const trigger = screen.getByRole("button", { name: /^Choose date/ });
    expect(trigger).toHaveAttribute("aria-haspopup", "dialog");
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    const dialog = await open();
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(dialog).toHaveClass("bg-popover", "text-popover-foreground", "shadow-edge-md");
    expect(within(dialog).getByRole("grid", { name: "October 2026" })).toBeInTheDocument();
    const day = within(dialog).getByRole("gridcell", { name: /October 16, 2026/ });
    expect(day).toHaveFocus();
    expect(day).toHaveAttribute("aria-selected", "true");
    expect(day).toHaveAttribute("aria-current", "date");
  });

  // Not checkPattern(…, "dialog"): its Tab step leaves the popup, which needs the browser's
  // popover focus navigation that jsdom lacks, so focus falls to the body even for the bare
  // ui-sdk primitive. This checks the same wiring by hand; Tab out is for a browser to check.
  it("wires the trigger to a named dialog, and Escape returns focus to the trigger", async () => {
    render(<Picker defaultValue="2026-10-16" />);
    const trigger = screen.getByRole("button", { name: /^Choose date/ });
    const dialog = await open();
    expect(trigger).toHaveAttribute("aria-controls", dialog.id);
    expect(trigger).toHaveAttribute("data-open");
    expect(dialog).toHaveAttribute("data-open");
    expect(dialog).not.toHaveAttribute("aria-modal");
    expect(dialog).toContainElement(document.activeElement as HTMLElement);
    await userEvent.keyboard("{Escape}");
    await act(settle);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  it("opens lined up with the group, not the input inside its padding", async () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <DatePicker>
        <DatePickerGroup ref={ref}>
          <DatePickerInput aria-label="Due date" />
          <DatePickerTrigger />
        </DatePickerGroup>
        <DatePickerContent />
      </DatePicker>,
    );
    const group = ref.current as HTMLDivElement;
    vi.spyOn(group, "getBoundingClientRect").mockReturnValue(new DOMRect(20, 10, 321, 36));
    const dialog = await open();
    expect(dialog.style.getPropertyValue("--anchor-width")).toBe("321px");
  });

  it("picks a day, closes and returns focus to the trigger", async () => {
    const onValueChange = vi.fn();
    render(<Picker defaultValue="2026-10-16" onValueChange={onValueChange} />);
    const dialog = await open();
    await userEvent.click(within(dialog).getByRole("gridcell", { name: /October 20, 2026/ }));
    await act(settle);
    expect(onValueChange).toHaveBeenLastCalledWith(
      "2026-10-20",
      expect.objectContaining({ reason: "item-press" }),
    );
    expect(screen.getByRole("textbox", { name: "Due date" })).toHaveValue("10/20/2026");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: /^Choose date/ })).toHaveFocus();
  });

  it("moves between days and months with the keyboard", async () => {
    render(<Picker defaultValue="2026-10-16" />);
    const dialog = await open();
    await userEvent.keyboard("{ArrowRight}");
    expect(within(dialog).getByRole("gridcell", { name: /October 17, 2026/ })).toHaveFocus();
    await userEvent.keyboard("{PageDown}");
    expect(within(dialog).getByRole("grid", { name: "November 2026" })).toBeInTheDocument();
    await userEvent.click(within(dialog).getByRole("button", { name: "Previous month" }));
    expect(within(dialog).getByRole("grid", { name: "October 2026" })).toBeInTheDocument();
  });

  it("reads a typed date on Enter, and clears", async () => {
    const onValueChange = vi.fn();
    render(<Picker onValueChange={onValueChange} />);
    const input = screen.getByRole("textbox", { name: "Due date" });
    await userEvent.type(input, "11/3/2026{Enter}");
    expect(onValueChange).toHaveBeenLastCalledWith(
      "2026-11-03",
      expect.objectContaining({ reason: "input-commit" }),
    );
    expect(input).toHaveValue("11/03/2026");
    await userEvent.click(screen.getByRole("button", { name: "Clear" }));
    expect(onValueChange).toHaveBeenLastCalledWith(null, expect.anything());
    expect(input).toHaveValue("");
    expect(input).toHaveFocus();
  });

  it("marks text that isn't a date invalid", async () => {
    render(<Picker />);
    const input = screen.getByRole("textbox", { name: "Due date" });
    await userEvent.type(input, "soon{Enter}");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input.closest("[data-slot=date-picker-group]")).toHaveClass(
      "has-[input[aria-invalid=true]]:border-destructive",
    );
  });

  it("blocks days outside min and max, and unavailable days", async () => {
    render(
      <Picker
        defaultValue="2026-10-16"
        min="2026-10-05"
        max="2026-10-25"
        unavailable={["2026-10-20"]}
      />,
    );
    const dialog = await open();
    expect(within(dialog).getByRole("gridcell", { name: /October 4, 2026/ })).toHaveAttribute(
      "aria-disabled",
      "true",
    );
    const unavailable = within(dialog).getByRole("gridcell", { name: /October 20, 2026/ });
    expect(unavailable).toHaveAttribute("aria-disabled", "true");
    expect(unavailable).toHaveAttribute("data-unavailable");
    expect(unavailable).toHaveClass("data-unavailable:line-through");
  });

  it("submits the ISO date", () => {
    let submitted: Record<string, FormDataEntryValue> = {};
    render(
      <form
        aria-label="Task"
        onSubmit={(event) => {
          event.preventDefault();
          submitted = Object.fromEntries(new FormData(event.currentTarget));
        }}
      >
        <Picker name="due" defaultValue="2026-10-16" />
      </form>,
    );
    fireEvent.submit(screen.getByRole("form", { name: "Task" }));
    expect(submitted).toEqual({ due: "2026-10-16" });
  });

  it("picks presets, and shows the matching one pressed", async () => {
    const onValueChange = vi.fn();
    render(
      <DatePicker locale="en-US" today="2026-10-16" onValueChange={onValueChange}>
        <DatePickerGroup>
          <DatePickerInput aria-label="Due date" />
          <DatePickerTrigger />
        </DatePickerGroup>
        <DatePickerContent>
          <div className="flex flex-col">
            <DatePickerPreset value="2026-10-16">Today</DatePickerPreset>
            <DatePickerPreset value="2026-10-17">Tomorrow</DatePickerPreset>
          </div>
          <DatePickerCalendar />
        </DatePickerContent>
      </DatePicker>,
    );
    await open();
    await userEvent.click(screen.getByRole("button", { name: "Tomorrow" }));
    await act(settle);
    expect(onValueChange).toHaveBeenLastCalledWith(
      "2026-10-17",
      expect.objectContaining({ reason: "preset-press" }),
    );
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    await open();
    const tomorrow = screen.getByRole("button", { name: "Tomorrow" });
    expect(tomorrow).toHaveAttribute("aria-pressed", "true");
    expect(tomorrow).toHaveClass("data-selected:bg-accent");
  });

  it("describes its input with the hint", () => {
    render(
      <DatePicker locale="en-US">
        <DatePickerGroup>
          <DatePickerInput aria-label="Due date" />
        </DatePickerGroup>
        <DatePickerHint />
      </DatePicker>,
    );
    expect(screen.getByRole("textbox", { name: "Due date" })).toHaveAccessibleDescription(
      "MM/DD/YYYY",
    );
  });

  it("renders its own parts without children", async () => {
    render(<DatePicker locale="en-US" today="2026-10-16" />);
    expect(screen.getAllByRole("textbox")).toHaveLength(1);
    const dialog = await open();
    expect(within(dialog).getAllByRole("grid")).toHaveLength(1);
  });

  it("can't be opened or typed in when disabled", () => {
    render(<Picker defaultValue="2026-10-16" disabled />);
    expect(screen.getByRole("textbox", { name: "Due date" })).toBeDisabled();
    expect(screen.getByRole("button", { name: /^Choose date/ })).toBeDisabled();
  });

  it("merges className on every part", async () => {
    render(
      <DatePicker className="max-w-60" locale="en-US" today="2026-10-16">
        <DatePickerGroup className="w-48">
          <DatePickerInput aria-label="Due date" className="order-last" />
          <DatePickerTrigger className="order-first" />
        </DatePickerGroup>
        <DatePickerContent className="p-2">
          <DatePickerCalendar className="gap-2" />
        </DatePickerContent>
      </DatePicker>,
    );
    const input = screen.getByRole("textbox", { name: "Due date" });
    expect(input).toHaveClass("tabular-nums", "order-last");
    const group = input.closest("[data-slot=date-picker-group]");
    expect(group).toHaveClass("border-input", "w-48");
    expect(group?.parentElement).toHaveClass("max-w-60");
    const dialog = await open();
    expect(dialog).toHaveClass("bg-popover", "p-2");
    expect(dialog.querySelector("[data-slot=date-picker-calendar]")).toHaveClass("gap-2");
  });
});

describe("DatePicker in range mode", () => {
  it("picks a start and an end, and marks the days between", async () => {
    const onValueChange = vi.fn();
    render(
      <DatePicker locale="en-US" today="2026-10-16" mode="range" onValueChange={onValueChange} />,
    );
    expect(screen.getAllByRole("textbox")).toHaveLength(2);
    await userEvent.click(screen.getByRole("button", { name: /^Choose date/ }));
    await act(settle);
    const dialog = screen.getByRole("dialog", { name: "Choose dates" });
    const grid = within(dialog).getByRole("grid", { name: "October 2026" });
    expect(grid).toHaveAttribute("aria-multiselectable", "true");
    await userEvent.click(within(grid).getByRole("gridcell", { name: /October 12, 2026/ }));
    await userEvent.click(within(grid).getByRole("gridcell", { name: /October 15, 2026/ }));
    await act(settle);
    expect(onValueChange).toHaveBeenLastCalledWith(
      ["2026-10-12", "2026-10-15"],
      expect.objectContaining({ reason: "item-press" }),
    );
    const [start, end] = screen.getAllByRole("textbox");
    expect(start).toHaveValue("10/12/2026");
    expect(end).toHaveValue("10/15/2026");
  });

  it("shows two months side by side", async () => {
    render(<DatePicker locale="en-US" today="2026-10-16" mode="range" months={2} />);
    await userEvent.click(screen.getByRole("button", { name: /^Choose date/ }));
    await act(settle);
    const dialog = screen.getByRole("dialog", { name: "Choose dates" });
    expect(within(dialog).getByRole("grid", { name: "October 2026" })).toBeInTheDocument();
    expect(within(dialog).getByRole("grid", { name: "November 2026" })).toBeInTheDocument();
  });
});

describe("DatePicker in a Field", () => {
  it("is named and described by the field", () => {
    render(
      <Field>
        <FieldLabel>Start date</FieldLabel>
        <DatePicker locale="en-US" />
        <FieldDescription>The first day of the trip.</FieldDescription>
      </Field>,
    );
    expect(screen.getByRole("textbox", { name: "Start date" })).toHaveAccessibleDescription(
      "The first day of the trip.",
    );
  });

  it("shows the field's invalid state", () => {
    render(
      <Field invalid>
        <FieldLabel>Start date</FieldLabel>
        <DatePicker locale="en-US" />
        <FieldError>Pick a date.</FieldError>
      </Field>,
    );
    const input = screen.getByRole("textbox", { name: "Start date" });
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAccessibleDescription("Pick a date.");
  });

  it("is disabled by the field", () => {
    render(
      <Field disabled>
        <FieldLabel>Start date</FieldLabel>
        <DatePicker locale="en-US" />
      </Field>,
    );
    expect(screen.getByRole("textbox", { name: "Start date" })).toBeDisabled();
    expect(screen.getByRole("button", { name: /^Choose date/ })).toBeDisabled();
  });
});
