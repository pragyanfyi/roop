import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { settle } from "@ui-sdk/core/testing";
import { describe, expect, it, vi } from "vitest";
import { DateInput, DateInputSegment } from "./date-input";
import { Field, FieldDescription, FieldError, FieldLabel } from "./field";

const segment = (name: string) => screen.getByRole("spinbutton", { name });

// The segments' text in order, the text between them included.
const shown = (container: HTMLElement) =>
  Array.from(container.querySelectorAll<HTMLElement>("[data-slot=date-input-segment]"))
    .map((part) => (part instanceof HTMLInputElement ? part.value : part.textContent))
    .join("");

describe("DateInput", () => {
  it("is a group of spinbuttons in the locale's order, with the text between them hidden", () => {
    const { container } = render(
      <DateInput aria-label="Start date" locale="en-US" defaultValue="2026-11-02" />,
    );
    expect(screen.getByRole("group", { name: "Start date" })).toBeInTheDocument();
    const segments = screen.getAllByRole("spinbutton");
    expect(segments.map((part) => part.getAttribute("aria-label"))).toEqual([
      "month",
      "day",
      "year",
    ]);
    for (const part of segments) {
      expect(part.tagName).toBe("INPUT");
      expect(part).toHaveAttribute("inputmode", "numeric");
    }
    expect(segment("month")).toHaveAttribute("aria-valuenow", "11");
    expect(segment("month")).toHaveAttribute("aria-valuemin", "1");
    expect(segment("month")).toHaveAttribute("aria-valuemax", "12");
    expect(segment("day")).toHaveAttribute("aria-valuetext", "02");
    for (const literal of container.querySelectorAll("[data-type=literal]")) {
      expect(literal).toHaveAttribute("aria-hidden", "true");
    }
    expect(shown(container)).toBe("11/02/2026");
  });

  it("follows the locale's order and separators", () => {
    const { container } = render(
      <DateInput aria-label="Datum" locale="de-DE" defaultValue="2026-11-02" />,
    );
    expect(screen.getAllByRole("spinbutton").map((part) => part.dataset.type)).toEqual([
      "day",
      "month",
      "year",
    ]);
    expect(shown(container)).toBe("02.11.2026");
  });

  it("fills a segment from digits, moves to the next, and reports the ISO date", async () => {
    const onValueChange = vi.fn();
    render(<DateInput aria-label="Date" locale="en-US" onValueChange={onValueChange} />);
    await userEvent.click(segment("month"));
    await userEvent.keyboard("11");
    expect(segment("day")).toHaveFocus();
    await userEvent.keyboard("02");
    expect(segment("year")).toHaveFocus();
    expect(onValueChange).not.toHaveBeenCalled();
    await userEvent.keyboard("2026");
    expect(onValueChange).toHaveBeenLastCalledWith(
      "2026-11-02",
      expect.objectContaining({ reason: "input-change" }),
    );
    await act(settle);
  });

  it("steps a segment with ArrowUp and ArrowDown, wrapping at its ends", async () => {
    const onValueChange = vi.fn();
    render(
      <DateInput
        aria-label="Date"
        locale="en-US"
        defaultValue="2026-12-31"
        onValueChange={onValueChange}
      />,
    );
    await userEvent.click(segment("month"));
    await userEvent.keyboard("{ArrowUp}");
    expect(segment("month")).toHaveAttribute("aria-valuenow", "1");
    expect(onValueChange).toHaveBeenLastCalledWith(
      "2026-01-31",
      expect.objectContaining({ reason: "step-key" }),
    );
    await userEvent.keyboard("{ArrowDown}{ArrowDown}");
    expect(segment("month")).toHaveAttribute("aria-valuenow", "11");
    await act(settle);
  });

  it("moves between segments with the arrow keys", async () => {
    render(<DateInput aria-label="Date" locale="en-US" defaultValue="2026-11-02" />);
    await userEvent.click(segment("month"));
    await userEvent.keyboard("{ArrowRight}");
    expect(segment("day")).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    expect(segment("year")).toHaveFocus();
    await userEvent.keyboard("{ArrowLeft}{ArrowLeft}");
    expect(segment("month")).toHaveFocus();
    await act(settle);
  });

  it("is invalid outside min and max", () => {
    render(
      <DateInput
        aria-label="Check-in"
        min="2026-01-01"
        max="2026-12-31"
        defaultValue="2027-03-01"
      />,
    );
    const group = screen.getByRole("group", { name: "Check-in" });
    expect(group).toHaveAttribute("data-invalid");
    expect(group).toHaveClass("data-invalid:border-destructive");
    for (const part of screen.getAllByRole("spinbutton")) {
      expect(part).toHaveAttribute("aria-invalid", "true");
    }
  });

  it("is invalid on an unavailable date", () => {
    render(
      <DateInput
        aria-label="Delivery"
        defaultValue="2026-11-01"
        unavailable={{ weekday: [0, 6] }}
      />,
    );
    expect(screen.getByRole("group", { name: "Delivery" })).toHaveAttribute("data-invalid");
  });

  it("submits the ISO date under its name", () => {
    let submitted: Record<string, FormDataEntryValue> = {};
    render(
      <form
        aria-label="Booking"
        onSubmit={(event) => {
          event.preventDefault();
          submitted = Object.fromEntries(new FormData(event.currentTarget));
        }}
      >
        <DateInput aria-label="Date" name="date" locale="en-US" defaultValue="2026-11-02" />
      </form>,
    );
    fireEvent.submit(screen.getByRole("form", { name: "Booking" }));
    expect(submitted.date).toBe("2026-11-02");
  });

  it("can't be changed or focused when disabled", async () => {
    render(<DateInput aria-label="Date" defaultValue="2026-11-02" disabled />);
    for (const part of screen.getAllByRole("spinbutton")) {
      expect(part).toBeDisabled();
    }
    await userEvent.tab();
    expect(document.body).toHaveFocus();
    expect(screen.getByRole("group")).toHaveAttribute("data-disabled");
  });

  it("can't be changed when read-only", async () => {
    const onValueChange = vi.fn();
    render(
      <DateInput
        aria-label="Signed on"
        locale="en-US"
        defaultValue="2026-11-02"
        readOnly
        onValueChange={onValueChange}
      />,
    );
    await userEvent.click(segment("month"));
    await userEvent.keyboard("{ArrowUp}4");
    expect(segment("month")).toHaveAttribute("aria-valuenow", "11");
    expect(onValueChange).not.toHaveBeenCalled();
    await act(settle);
  });

  it("renders custom segments from its state, and merges className", () => {
    render(
      <DateInput aria-label="Date" locale="en-US" defaultValue="2026-11-02" className="max-w-48">
        {({ segments }) =>
          segments.map((part) => (
            <DateInputSegment key={part.key} segment={part} className="text-primary" />
          ))
        }
      </DateInput>,
    );
    expect(screen.getByRole("group")).toHaveClass("border-input", "max-w-48");
    expect(segment("month")).toHaveClass("tabular-nums", "text-primary");
  });
});

describe("DateInput in a Field", () => {
  it("is named and described by the field, and its label focuses the first segment", async () => {
    render(
      <Field>
        <FieldLabel>Birthday</FieldLabel>
        <DateInput locale="en-US" />
        <FieldDescription>We send a card on the day.</FieldDescription>
      </Field>,
    );
    expect(screen.getByRole("group", { name: "Birthday" })).toHaveAccessibleDescription(
      "We send a card on the day.",
    );
    await userEvent.click(screen.getByText("Birthday"));
    expect(segment("month")).toHaveFocus();
    await act(settle);
  });

  it("shows the field's invalid state", () => {
    render(
      <Field invalid>
        <FieldLabel>Birthday</FieldLabel>
        <DateInput defaultValue="2026-11-02" />
        <FieldError>Enter a date in the past.</FieldError>
      </Field>,
    );
    const group = screen.getByRole("group", { name: "Birthday" });
    expect(group).toHaveAttribute("aria-invalid", "true");
    expect(group).toHaveAccessibleDescription("Enter a date in the past.");
    expect(group).toHaveClass("aria-invalid:border-destructive");
  });

  it("is disabled by the field and submits under its name", () => {
    render(
      <Field disabled name="birthday">
        <FieldLabel>Birthday</FieldLabel>
        <DateInput defaultValue="2026-11-02" />
      </Field>,
    );
    for (const part of screen.getAllByRole("spinbutton")) {
      expect(part).toBeDisabled();
    }
    expect(document.querySelector("input[type=hidden]")).toHaveAttribute("name", "birthday");
  });
});
