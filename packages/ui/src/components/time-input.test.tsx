import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { settle } from "@ui-sdk/core/testing";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { Field, FieldDescription, FieldError, FieldLabel } from "./field";
import { TimeInput, TimeInputSegment } from "./time-input";

const segment = (name: string) => screen.getByRole("spinbutton", { name });

// Time Input has no APG pattern for `checkPattern`: it's a group of spinbuttons, which the tests
// below check by hand (roles, names, bounds and the arrow keys).
describe("TimeInput", () => {
  it("is a named group of spinbuttons, one per unit, with the separators hidden", () => {
    const { container } = render(
      <TimeInput aria-label="Start" locale="en-US" hourCycle={12} defaultValue="14:05" />,
    );
    expect(screen.getByRole("group", { name: "Start" })).toBeInTheDocument();
    const units = screen.getAllByRole("spinbutton");
    expect(units.map((unit) => unit.getAttribute("aria-label"))).toEqual([
      "hour",
      "minute",
      "AM/PM",
    ]);
    expect(segment("hour")).toHaveValue("02");
    expect(segment("hour")).toHaveAttribute("aria-valuemin", "1");
    expect(segment("hour")).toHaveAttribute("aria-valuemax", "12");
    expect(segment("minute")).toHaveValue("05");
    expect(segment("minute")).toHaveAttribute("inputmode", "numeric");
    expect(segment("AM/PM")).toHaveValue("PM");
    for (const literal of container.querySelectorAll("[data-type=literal]")) {
      expect(literal).toHaveAttribute("aria-hidden", "true");
    }
  });

  it("follows hourCycle and granularity", () => {
    render(
      <TimeInput
        aria-label="Start"
        locale="en-US"
        hourCycle={24}
        granularity="second"
        defaultValue="14:05:09"
      />,
    );
    expect(
      screen.getAllByRole("spinbutton").map((unit) => unit.getAttribute("aria-label")),
    ).toEqual(["hour", "minute", "second"]);
    expect(segment("hour")).toHaveValue("14");
    expect(segment("second")).toHaveValue("09");
  });

  it("steps a segment with the arrow keys and reports the value", async () => {
    const onValueChange = vi.fn();
    render(
      <TimeInput
        aria-label="Start"
        locale="en-US"
        hourCycle={24}
        defaultValue="09:30"
        onValueChange={onValueChange}
      />,
    );
    await userEvent.click(segment("hour"));
    await userEvent.keyboard("{ArrowUp}");
    expect(segment("hour")).toHaveValue("10");
    expect(onValueChange).toHaveBeenLastCalledWith("10:30", expect.anything());
    await userEvent.keyboard("{ArrowDown}{ArrowDown}");
    expect(segment("hour")).toHaveValue("08");
    await act(settle);
  });

  it("moves between segments with ArrowLeft and ArrowRight", async () => {
    render(<TimeInput aria-label="Start" locale="en-US" hourCycle={24} defaultValue="09:30" />);
    await userEvent.click(segment("hour"));
    await userEvent.keyboard("{ArrowRight}");
    expect(segment("minute")).toHaveFocus();
    await userEvent.keyboard("{ArrowLeft}");
    expect(segment("hour")).toHaveFocus();
    await act(settle);
  });

  it("fills a time from typed digits, moving to the next segment", async () => {
    const onValueChange = vi.fn();
    render(
      <TimeInput aria-label="Start" locale="en-US" hourCycle={24} onValueChange={onValueChange} />,
    );
    expect(segment("hour")).toHaveValue("");
    expect(segment("hour")).toHaveAttribute("placeholder", "––");
    await userEvent.click(segment("hour"));
    await userEvent.keyboard("1745");
    expect(segment("hour")).toHaveValue("17");
    expect(segment("minute")).toHaveValue("45");
    expect(onValueChange).toHaveBeenLastCalledWith("17:45", expect.anything());
    await act(settle);
  });

  it("follows value when controlled", async () => {
    function Controlled() {
      const [value, setValue] = useState<string | null>("08:00");
      return (
        <>
          <TimeInput
            aria-label="Alarm"
            locale="en-US"
            hourCycle={24}
            value={value}
            onValueChange={(next) => setValue(next)}
          />
          <output>{value}</output>
        </>
      );
    }
    render(<Controlled />);
    await userEvent.click(segment("minute"));
    await userEvent.keyboard("{ArrowUp}");
    expect(screen.getByRole("status")).toHaveTextContent("08:01");
    await act(settle);
  });

  it("submits the time as HH:mm, whatever the clock it shows", () => {
    let submitted: Record<string, FormDataEntryValue> = {};
    render(
      <form
        aria-label="Booking"
        onSubmit={(event) => {
          event.preventDefault();
          submitted = Object.fromEntries(new FormData(event.currentTarget));
        }}
      >
        <TimeInput
          aria-label="Start"
          name="start"
          locale="en-US"
          hourCycle={12}
          defaultValue="18:15"
        />
      </form>,
    );
    fireEvent.submit(screen.getByRole("form", { name: "Booking" }));
    expect(submitted).toEqual({ start: "18:15" });
  });

  it("marks a time outside min and max invalid", () => {
    render(
      <TimeInput
        aria-label="Start"
        locale="en-US"
        hourCycle={24}
        min="09:00"
        max="17:00"
        defaultValue="18:00"
      />,
    );
    const group = screen.getByRole("group", { name: "Start" });
    expect(group).toHaveAttribute("data-invalid");
    expect(group).toHaveClass("data-invalid:border-destructive");
    expect(segment("hour")).toHaveAttribute("aria-invalid", "true");
  });

  it("can't be changed or focused when disabled", async () => {
    render(<TimeInput aria-label="Start" locale="en-US" disabled defaultValue="09:30" />);
    for (const unit of screen.getAllByRole("spinbutton")) expect(unit).toBeDisabled();
    await userEvent.tab();
    expect(document.body).toHaveFocus();
    const group = screen.getByRole("group", { name: "Start" });
    expect(group).toHaveAttribute("data-disabled");
    expect(group).toHaveClass("data-disabled:opacity-50");
  });

  it("can be focused but not changed when read-only", async () => {
    render(
      <TimeInput aria-label="Start" locale="en-US" hourCycle={24} readOnly defaultValue="09:30" />,
    );
    await userEvent.click(segment("hour"));
    expect(segment("hour")).toHaveFocus();
    await userEvent.keyboard("{ArrowUp}5");
    expect(segment("hour")).toHaveValue("09");
    await act(settle);
  });

  it("renders custom segments from its state, and merges className on every part", () => {
    render(
      <TimeInput aria-label="Start" locale="en-US" className="w-full" defaultValue="09:30">
        {(state) =>
          state.segments.map((part) => (
            <TimeInputSegment key={part.key} segment={part} className="px-1" />
          ))
        }
      </TimeInput>,
    );
    expect(screen.getByRole("group", { name: "Start" })).toHaveClass("border-input", "w-full");
    expect(segment("hour")).toHaveClass("focus:bg-accent", "px-1");
  });
});

describe("TimeInput in a Field", () => {
  it("is named and described by the field, and focused by its label", async () => {
    render(
      <Field>
        <FieldLabel>Opens at</FieldLabel>
        <TimeInput locale="en-US" defaultValue="09:00" />
        <FieldDescription>In your shop's time zone.</FieldDescription>
      </Field>,
    );
    const group = screen.getByRole("group", { name: "Opens at" });
    expect(group).toHaveAccessibleDescription("In your shop's time zone.");
    await userEvent.click(screen.getByText("Opens at"));
    expect(segment("hour")).toHaveFocus();
    await act(settle);
  });

  it("shows the field's invalid state", () => {
    render(
      <Field invalid>
        <FieldLabel>Opens at</FieldLabel>
        <TimeInput locale="en-US" defaultValue="03:00" />
        <FieldError>Pick a time after 6 AM.</FieldError>
      </Field>,
    );
    const group = screen.getByRole("group", { name: "Opens at" });
    expect(group).toHaveAttribute("aria-invalid", "true");
    expect(group).toHaveAccessibleDescription("Pick a time after 6 AM.");
    expect(group).toHaveClass("aria-invalid:border-destructive");
  });

  it("is disabled and named by the field", () => {
    let submitted: Record<string, FormDataEntryValue> = {};
    render(
      <form
        aria-label="Hours"
        onSubmit={(event) => {
          event.preventDefault();
          submitted = Object.fromEntries(new FormData(event.currentTarget));
        }}
      >
        <Field name="opens">
          <FieldLabel>Opens at</FieldLabel>
          <TimeInput locale="en-US" defaultValue="09:00" />
        </Field>
        <Field disabled>
          <FieldLabel>Closes at</FieldLabel>
          <TimeInput locale="en-US" defaultValue="17:00" />
        </Field>
      </form>,
    );
    const closes = screen.getByRole("group", { name: "Closes at" });
    for (const unit of closes.querySelectorAll("input:not([type=hidden])")) {
      expect(unit).toBeDisabled();
    }
    fireEvent.submit(screen.getByRole("form", { name: "Hours" }));
    expect(submitted).toEqual({ opens: "09:00" });
  });
});
