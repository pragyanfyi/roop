import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { settle } from "@ui-sdk/core/testing";
import { describe, expect, it, vi } from "vitest";
import { Field, FieldDescription, FieldError, FieldLabel } from "./field";
import {
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
  type NumberInputProps,
} from "./number-input";

function Quantity({ label = "Quantity", ...props }: NumberInputProps & { label?: string }) {
  return (
    <NumberInput locale="en-US" {...props}>
      <NumberInputGroup>
        <NumberInputDecrement />
        <NumberInputControl aria-label={label} />
        <NumberInputIncrement />
      </NumberInputGroup>
    </NumberInput>
  );
}

// A step button commits on release, so press it the way a pointer does.
async function press(button: HTMLElement) {
  await userEvent.pointer({ keys: "[MouseLeft]", target: button });
  await act(settle);
}

describe("NumberInput", () => {
  it("renders a text field with the formatted value", () => {
    render(<Quantity defaultValue={1234.5} />);
    const input = screen.getByRole("textbox", { name: "Quantity" });
    expect(input.tagName).toBe("INPUT");
    expect(input).toHaveValue("1,234.5");
    expect(input).toHaveAttribute("inputmode", "numeric");
  });

  it("names its step buttons, keeps them out of the tab order and points them at the field", () => {
    render(<Quantity defaultValue={1} />);
    const input = screen.getByRole("textbox", { name: "Quantity" });
    for (const name of ["Decrease", "Increase"]) {
      const button = screen.getByRole("button", { name });
      expect(button).toHaveAttribute("tabindex", "-1");
      expect(button).toHaveAttribute("aria-controls", input.id);
    }
  });

  it("steps with ArrowUp and ArrowDown, and by the large step with Shift", async () => {
    const onValueChange = vi.fn();
    render(<Quantity defaultValue={5} onValueChange={onValueChange} />);
    const input = screen.getByRole("textbox", { name: "Quantity" });
    await userEvent.click(input);
    await userEvent.keyboard("{ArrowUp}");
    expect(input).toHaveValue("6");
    expect(onValueChange).toHaveBeenLastCalledWith(
      6,
      expect.objectContaining({ reason: "step-key" }),
    );
    await userEvent.keyboard("{ArrowDown}{ArrowDown}");
    expect(input).toHaveValue("4");
    await userEvent.keyboard("{Shift>}{ArrowUp}{/Shift}");
    expect(input).toHaveValue("14");
  });

  it("goes to min and max with Home and End", async () => {
    render(<Quantity defaultValue={5} min={1} max={8} />);
    const input = screen.getByRole("textbox", { name: "Quantity" });
    await userEvent.click(input);
    await userEvent.keyboard("{End}");
    expect(input).toHaveValue("8");
    await userEvent.keyboard("{Home}");
    expect(input).toHaveValue("1");
  });

  it("steps with its buttons and reports the press", async () => {
    const onValueCommit = vi.fn();
    render(<Quantity defaultValue={2} onValueCommit={onValueCommit} />);
    const input = screen.getByRole("textbox", { name: "Quantity" });
    await press(screen.getByRole("button", { name: "Increase" }));
    expect(input).toHaveValue("3");
    expect(onValueCommit).toHaveBeenLastCalledWith(
      3,
      expect.objectContaining({ reason: "increment-press" }),
    );
    await press(screen.getByRole("button", { name: "Decrease" }));
    await press(screen.getByRole("button", { name: "Decrease" }));
    expect(input).toHaveValue("1");
  });

  it("disables a step button at its bound", async () => {
    render(<Quantity defaultValue={7} min={1} max={8} />);
    const increase = screen.getByRole("button", { name: "Increase" });
    expect(increase).toBeEnabled();
    await press(increase);
    expect(screen.getByRole("textbox", { name: "Quantity" })).toHaveValue("8");
    expect(increase).toBeDisabled();
    expect(increase).toHaveAttribute("data-at-bound");
    expect(increase).toHaveClass("data-disabled:opacity-50");
    expect(screen.getByRole("button", { name: "Decrease" })).toBeEnabled();
  });

  it("clamps and snaps typed values when committed", async () => {
    render(<Quantity defaultValue={1} min={0} max={10} step={0.5} />);
    const input = screen.getByRole("textbox", { name: "Quantity" });
    await userEvent.clear(input);
    await userEvent.type(input, "20{Enter}");
    expect(input).toHaveValue("10");
    await userEvent.clear(input);
    await userEvent.type(input, "2.3");
    await userEvent.tab();
    expect(input).toHaveValue("2.5");
  });

  it("formats with Intl options and reads typed text in that format", async () => {
    const onValueCommit = vi.fn();
    render(
      <Quantity
        label="Price"
        defaultValue={19.99}
        step={0.01}
        format={{ style: "currency", currency: "USD" }}
        onValueCommit={onValueCommit}
      />,
    );
    const input = screen.getByRole("textbox", { name: "Price" });
    expect(input).toHaveValue("$19.99");
    await userEvent.clear(input);
    await userEvent.type(input, "5{Enter}");
    expect(input).toHaveValue("$5.00");
    expect(onValueCommit).toHaveBeenLastCalledWith(5, expect.anything());
  });

  it("ignores letters, and an empty field has no value", async () => {
    const onValueCommit = vi.fn();
    render(<Quantity defaultValue={3} onValueCommit={onValueCommit} />);
    const input = screen.getByRole("textbox", { name: "Quantity" });
    await userEvent.clear(input);
    await userEvent.type(input, "1a2");
    expect(input).toHaveValue("12");
    await userEvent.clear(input);
    await userEvent.tab();
    expect(input).toHaveValue("");
    expect(onValueCommit).toHaveBeenLastCalledWith(null, expect.anything());
  });

  it("submits the plain number, not the formatted text", () => {
    let submitted: Record<string, FormDataEntryValue> = {};
    render(
      <form
        aria-label="Order"
        onSubmit={(event) => {
          event.preventDefault();
          submitted = Object.fromEntries(new FormData(event.currentTarget));
        }}
      >
        <Quantity
          name="price"
          defaultValue={1234.5}
          format={{ style: "currency", currency: "USD" }}
        />
      </form>,
    );
    fireEvent.submit(screen.getByRole("form", { name: "Order" }));
    expect(submitted).toEqual({ price: "1234.5" });
  });

  it("can't be changed or focused when disabled", async () => {
    render(<Quantity defaultValue={3} disabled />);
    const input = screen.getByRole("textbox", { name: "Quantity" });
    expect(input).toBeDisabled();
    expect(screen.getByRole("button", { name: "Increase" })).toBeDisabled();
    await userEvent.tab();
    expect(input).not.toHaveFocus();
    expect(screen.getByRole("group")).toHaveAttribute("data-disabled");
  });

  it("merges className on every part", () => {
    render(
      <NumberInput className="max-w-40" defaultValue={1}>
        <NumberInputGroup className="w-32">
          <NumberInputDecrement className="order-last" />
          <NumberInputControl aria-label="Count" className="order-first" />
          <NumberInputIncrement className="order-last" />
        </NumberInputGroup>
      </NumberInput>,
    );
    const group = screen.getByRole("group");
    expect(group).toHaveClass("border-input", "w-32");
    expect(group.parentElement).toHaveClass("max-w-40");
    expect(screen.getByRole("textbox", { name: "Count" })).toHaveClass(
      "tabular-nums",
      "order-first",
    );
    expect(screen.getByRole("button", { name: "Increase" })).toHaveClass("size-8", "order-last");
  });
});

describe("NumberInput in a Field", () => {
  it("is named and described by the field, and focused by its label", async () => {
    render(
      <Field>
        <FieldLabel>Guests</FieldLabel>
        <NumberInput defaultValue={2}>
          <NumberInputGroup>
            <NumberInputDecrement />
            <NumberInputControl />
            <NumberInputIncrement />
          </NumberInputGroup>
        </NumberInput>
        <FieldDescription>Tables seat up to 8.</FieldDescription>
      </Field>,
    );
    const input = screen.getByRole("textbox", { name: "Guests" });
    expect(input).toHaveAccessibleDescription("Tables seat up to 8.");
    await userEvent.click(screen.getByText("Guests"));
    expect(input).toHaveFocus();
    await act(settle);
  });

  it("shows the field's invalid state", () => {
    render(
      <Field invalid>
        <FieldLabel>Guests</FieldLabel>
        <NumberInput defaultValue={20}>
          <NumberInputGroup>
            <NumberInputControl />
          </NumberInputGroup>
        </NumberInput>
        <FieldError>Tables seat up to 8.</FieldError>
      </Field>,
    );
    const input = screen.getByRole("textbox", { name: "Guests" });
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAccessibleDescription("Tables seat up to 8.");
    expect(screen.getByRole("group")).toHaveClass(
      "has-[input[aria-invalid=true]]:border-destructive",
    );
  });

  it("is disabled by the field", () => {
    render(
      <Field disabled>
        <FieldLabel>Guests</FieldLabel>
        <NumberInput defaultValue={2}>
          <NumberInputGroup>
            <NumberInputDecrement />
            <NumberInputControl />
            <NumberInputIncrement />
          </NumberInputGroup>
        </NumberInput>
      </Field>,
    );
    expect(screen.getByRole("textbox", { name: "Guests" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Increase" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Decrease" })).toBeDisabled();
  });
});
