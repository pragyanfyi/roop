import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { checkPattern, settle } from "@ui-sdk/core/testing";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import {
  ColorPicker,
  ColorPickerArea,
  ColorPickerAreaCanvas,
  ColorPickerAreaThumb,
  ColorPickerChannelInput,
  ColorPickerEyeDropper,
  ColorPickerInput,
  ColorPickerSlider,
  ColorPickerSliderThumb,
  ColorPickerSwatch,
  ColorPickerSwatches,
  ColorPickerSwatchItem,
} from "./color-picker";
import { Field, FieldDescription, FieldError, FieldLabel } from "./field";

const presets = ["#ef4444", "#22c55e", "#0ea5e9"];

function submitter() {
  const result: { data?: FormData } = {};
  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    result.data = new FormData(event.currentTarget);
  };
  return { result, onSubmit };
}

const slot = (container: HTMLElement, name: string) =>
  container.querySelector<HTMLElement>(`[data-slot=${name}]`);

describe("ColorPicker", () => {
  // The hue slider is a plain APG slider. The area's thumb is a 2D slider (`aria-roledescription`),
  // whose aria-valuenow follows one axis only, so its keys are checked below instead.
  it("follows the slider pattern on the hue thumb", async () => {
    render(<ColorPicker aria-label="Brand color" defaultValue="#0ea5e9" />);
    await checkPattern(screen.getByRole("slider", { name: "Hue" }), "slider");
  });

  it("moves the area's thumb on both axes with the arrow keys", async () => {
    render(<ColorPicker aria-label="Brand color" defaultValue="#808080" />);
    const area = screen.getByRole("slider", { name: "Saturation and brightness" });
    const input = screen.getByRole("textbox", { name: "Hex" });
    expect(area).toHaveAttribute("aria-roledescription", "2D slider");
    area.focus();
    await userEvent.keyboard("{End}");
    expect(area).toHaveAttribute("aria-valuetext", expect.stringContaining("Saturation 100%"));
    await userEvent.keyboard("{Shift>}{ArrowUp}{/Shift}");
    expect(input).not.toHaveValue("#808080");
    const before = (input as HTMLInputElement).value;
    await userEvent.keyboard("{ArrowDown}");
    expect(input).not.toHaveValue(before);
  });

  // ui-sdk's presets have no type-ahead, which checkPattern's listbox check requires, so the
  // listbox's roles and keys are checked by hand.
  it("makes its presets a listbox with one tab stop and arrow keys", async () => {
    render(
      <ColorPicker aria-label="Label color" defaultValue="#0ea5e9">
        <ColorPickerSwatches aria-label="Presets">
          {presets.map((preset) => (
            <ColorPickerSwatchItem key={preset} value={preset} />
          ))}
        </ColorPickerSwatches>
      </ColorPicker>,
    );
    expect(screen.getByRole("listbox", { name: "Presets" })).toBeInTheDocument();
    const options = screen.getAllByRole("option");
    expect(options.map((option) => option.getAttribute("tabindex"))).toEqual(["-1", "-1", "0"]);
    await userEvent.tab();
    expect(options[2]).toHaveFocus();
    await userEvent.keyboard("{Home}");
    expect(options[0]).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    expect(options[1]).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    expect(options[1]).toHaveAttribute("aria-selected", "true");
  });

  it("draws the area, a hue slider, a swatch and a hex input by default", () => {
    const { container } = render(<ColorPicker aria-label="Brand color" defaultValue="#0ea5e9" />);
    expect(screen.getByRole("group", { name: "Brand color" })).toHaveClass("group/color-picker");
    expect(slot(container, "color-picker-area")).toHaveClass("bg-(image:--color-area-background)");
    expect(slot(container, "color-picker-slider")).toHaveAttribute("data-channel", "hue");
    expect(slot(container, "color-picker-slider")).toHaveClass(
      "bg-(image:--color-slider-background)",
    );
    expect(slot(container, "color-picker-area-canvas")).toBeNull();
    expect(screen.getByRole("img")).toHaveClass("bg-(--color-picker-color)");
    expect(screen.getByRole("textbox", { name: "Hex" })).toHaveValue("#0ea5e9");
  });

  it("paints through the variables ui-sdk sets", () => {
    const { container } = render(<ColorPicker aria-label="Brand color" defaultValue="#0ea5e9" />);
    const area = slot(container, "color-picker-area");
    const slider = slot(container, "color-picker-slider");
    const swatch = slot(container, "color-picker-swatch");
    expect(area?.style.getPropertyValue("--color-area-background")).toContain("gradient");
    expect(slider?.style.getPropertyValue("--color-slider-background")).toContain("gradient");
    expect(swatch?.style.getPropertyValue("--color-picker-color")).not.toBe("");
  });

  it("names the input by its format, and paints OKLCH's area on a canvas", () => {
    const { container } = render(
      <ColorPicker aria-label="Accent" space="oklch" defaultValue="oklch(0.62 0.19 259)" />,
    );
    expect(screen.getByRole("textbox", { name: "OKLCH" })).toBeInTheDocument();
    expect(slot(container, "color-picker-area-canvas")).toHaveClass("rounded-lg");
  });

  it("reads any CSS color typed into the input on Enter", async () => {
    const onValueCommit = vi.fn();
    render(
      <ColorPicker aria-label="Brand color" defaultValue="#0ea5e9" onValueCommit={onValueCommit} />,
    );
    const input = screen.getByRole("textbox", { name: "Hex" });
    await userEvent.clear(input);
    await userEvent.type(input, "rebeccapurple{Enter}");
    expect(input).toHaveValue("#663399");
    expect(onValueCommit).toHaveBeenLastCalledWith(
      "#663399",
      expect.objectContaining({ reason: "input-commit" }),
    );
    await userEvent.clear(input);
    await userEvent.type(input, "not a color{Enter}");
    expect(input).toHaveValue("#663399");
  });

  it("steps the hue with the keyboard", async () => {
    const onValueChange = vi.fn();
    render(
      <ColorPicker aria-label="Brand color" defaultValue="#ff0000" onValueChange={onValueChange} />,
    );
    const hue = screen.getByRole("slider", { name: "Hue" });
    expect(hue).toHaveAttribute("aria-valuenow", "0");
    hue.focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(hue).toHaveAttribute("aria-valuenow", "1");
    expect(onValueChange).toHaveBeenLastCalledWith(
      expect.any(String),
      expect.objectContaining({ reason: "step-key" }),
    );
    await userEvent.keyboard("{End}");
    expect(hue).toHaveAttribute("aria-valuenow", "360");
  });

  it("picks a preset and marks it selected", async () => {
    render(
      <ColorPicker aria-label="Label color" defaultValue="#0ea5e9">
        <ColorPickerSwatches aria-label="Presets">
          {presets.map((preset) => (
            <ColorPickerSwatchItem key={preset} value={preset} />
          ))}
        </ColorPickerSwatches>
        <ColorPickerInput aria-label="Hex" />
      </ColorPicker>,
    );
    const options = screen.getAllByRole("option");
    expect(options[2]).toHaveAttribute("aria-selected", "true");
    expect(options[2]).toHaveClass("data-selected:ring-2");
    if (!options[0]) throw new Error("missing preset");
    await userEvent.click(options[0]);
    expect(options[0]).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("textbox", { name: "Hex" })).toHaveValue("#ef4444");
  });

  it("sets a channel from its number input", async () => {
    render(
      <ColorPicker aria-label="Label color" space="srgb" format="hex" defaultValue="#000000">
        <ColorPickerChannelInput channel="red" />
        <ColorPickerInput aria-label="Hex" />
      </ColorPicker>,
    );
    const red = screen.getByRole("spinbutton", { name: "Red" });
    await userEvent.clear(red);
    await userEvent.type(red, "255{Enter}");
    await userEvent.tab();
    expect(screen.getByRole("textbox", { name: "Hex" })).toHaveValue("#ff0000");
  });

  it("follows value when controlled", async () => {
    function Controlled() {
      const [value, setValue] = useState("#ff0000");
      return (
        <>
          <ColorPicker aria-label="Theme color" value={value} onValueChange={setValue} />
          <output>{value}</output>
        </>
      );
    }
    render(<Controlled />);
    screen.getByRole("slider", { name: "Hue" }).focus();
    await userEvent.keyboard("{End}");
    await userEvent.keyboard("{Home}");
    const output = document.querySelector("output");
    expect(output).toHaveTextContent("#ff0000");
    await userEvent.keyboard("{PageUp}");
    expect(output).not.toHaveTextContent("#ff0000");
  });

  it("hides the eye dropper where the browser can't pick from the screen", () => {
    render(
      <ColorPicker aria-label="Brand color">
        <ColorPickerEyeDropper />
      </ColorPicker>,
    );
    const button = screen.getByRole("button", { name: "Pick a color from the screen" });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("data-unsupported");
    expect(button).toHaveClass("data-unsupported:hidden");
    expect(button.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  });

  it("can't be focused or changed when disabled", async () => {
    render(<ColorPicker aria-label="Brand color" defaultValue="#0ea5e9" disabled />);
    const group = screen.getByRole("group", { name: "Brand color" });
    expect(group).toHaveAttribute("data-disabled");
    expect(group).toHaveClass("data-disabled:opacity-50");
    expect(screen.getByRole("textbox", { name: "Hex" })).toBeDisabled();
    await userEvent.tab();
    expect(document.body).toHaveFocus();
  });

  it("stays focusable but doesn't change when read-only", async () => {
    render(<ColorPicker aria-label="Brand color" defaultValue="#ff0000" readOnly />);
    const hue = screen.getByRole("slider", { name: "Hue" });
    expect(hue).toHaveAttribute("aria-readonly", "true");
    hue.focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(hue).toHaveAttribute("aria-valuenow", "0");
  });

  it("submits its value, and returns to defaultValue on reset", async () => {
    const { result, onSubmit } = submitter();
    render(
      <form onSubmit={onSubmit}>
        <ColorPicker aria-label="Brand color" name="brand" defaultValue="#f97316" />
        <ColorPicker aria-label="Muted" name="muted" defaultValue="#000000" disabled />
        <button type="submit">Send</button>
        <button type="reset">Reset</button>
      </form>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Send" }));
    expect(result.data?.get("brand")).toBe("#f97316");
    expect(result.data?.has("muted")).toBe(false);
    const brand = screen.getByRole("group", { name: "Brand color" });
    const input = within(brand).getByRole("textbox", { name: "Hex" });
    await userEvent.clear(input);
    await userEvent.type(input, "#0000ff{Enter}");
    await userEvent.click(screen.getByRole("button", { name: "Send" }));
    expect(result.data?.get("brand")).toBe("#0000ff");
    await userEvent.click(screen.getByRole("button", { name: "Reset" }));
    await act(settle);
    expect(input).toHaveValue("#f97316");
  });

  it("merges className on every part", () => {
    const { container } = render(
      <ColorPicker aria-label="Brand color" className="mt-1">
        <ColorPickerArea className="mt-2">
          <ColorPickerAreaCanvas className="mt-3" />
          <ColorPickerAreaThumb className="mt-4" />
        </ColorPickerArea>
        <ColorPickerSlider channel="alpha" className="mt-5">
          <ColorPickerSliderThumb className="mt-6" />
        </ColorPickerSlider>
        <ColorPickerSwatch className="mt-7" />
        <ColorPickerInput aria-label="Hex" className="mt-8" />
        <ColorPickerChannelInput channel="alpha" className="mt-9" />
        <ColorPickerEyeDropper className="mt-10" />
        <ColorPickerSwatches aria-label="Presets" className="mt-11">
          <ColorPickerSwatchItem value="#ffffff" className="mt-12" />
        </ColorPickerSwatches>
      </ColorPicker>,
    );
    const expected: [string, string, string][] = [
      ["color-picker", "group/color-picker", "mt-1"],
      ["color-picker-area", "aspect-square", "mt-2"],
      ["color-picker-area-canvas", "rounded-lg", "mt-3"],
      ["color-picker-area-thumb", "size-4", "mt-4"],
      ["color-picker-slider", "h-3", "mt-5"],
      ["color-picker-slider-thumb", "size-4", "mt-6"],
      ["color-picker-swatch", "size-10", "mt-7"],
      ["color-picker-input", "font-mono", "mt-8"],
      ["color-picker-channel-input", "tabular-nums", "mt-9"],
      ["color-picker-eye-dropper", "size-10", "mt-10"],
      ["color-picker-swatches", "flex-wrap", "mt-11"],
      ["color-picker-swatch-item", "size-7", "mt-12"],
    ];
    for (const [name, base, extra] of expected) {
      expect(slot(container, name)).toHaveClass(base, extra);
    }
  });

  describe("in a Field", () => {
    it("takes the field's label and description", () => {
      render(
        <Field>
          <FieldLabel>Brand color</FieldLabel>
          <ColorPicker defaultValue="#0ea5e9" />
          <FieldDescription>Used for buttons and links.</FieldDescription>
        </Field>,
      );
      const group = screen.getByRole("group", { name: "Brand color" });
      expect(group).toHaveAccessibleDescription("Used for buttons and links.");
    });

    it("is marked invalid with its field", () => {
      render(
        <Field invalid>
          <FieldLabel>Brand color</FieldLabel>
          <ColorPicker defaultValue="#ffff00" />
          <FieldError>Too light on a white background.</FieldError>
        </Field>,
      );
      const group = screen.getByRole("group", { name: "Brand color" });
      expect(group).toHaveAttribute("aria-invalid", "true");
      expect(group).toHaveAccessibleDescription("Too light on a white background.");
      expect(screen.getByRole("textbox", { name: "Hex" })).toHaveClass(
        "group-aria-invalid/color-picker:border-destructive",
      );
    });

    it("is disabled with its field and submits under its name", async () => {
      const { result, onSubmit } = submitter();
      render(
        <form onSubmit={onSubmit}>
          <Field name="brand">
            <FieldLabel>Brand color</FieldLabel>
            <ColorPicker defaultValue="#0ea5e9" />
          </Field>
          <Field name="accent" disabled>
            <FieldLabel>Accent color</FieldLabel>
            <ColorPicker defaultValue="#ef4444" />
          </Field>
          <button type="submit">Send</button>
        </form>,
      );
      expect(screen.getByRole("group", { name: "Accent color" })).toHaveAttribute("data-disabled");
      await userEvent.click(screen.getByRole("button", { name: "Send" }));
      expect(result.data?.get("brand")).toBe("#0ea5e9");
      expect(result.data?.has("accent")).toBe(false);
    });
  });
});
