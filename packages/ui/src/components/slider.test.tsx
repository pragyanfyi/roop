import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { checkPattern, settle } from "@ui-sdk/core/testing";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { Field, FieldDescription, FieldError, FieldLabel, FieldLegend, FieldSet } from "./field";
import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
  SliderValue,
} from "./slider";

const priceLabels = ["Minimum price", "Maximum price"];

function submitter() {
  const result: { data?: FormData } = {};
  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    result.data = new FormData(event.currentTarget);
  };
  return { result, onSubmit };
}

describe("Slider", () => {
  it("follows the slider pattern", async () => {
    render(<Slider defaultValue={40} thumbLabels={["Volume"]} />);
    await checkPattern(screen.getByRole("slider", { name: "Volume" }), "slider");
  });

  it("follows the slider pattern as a range", async () => {
    render(<Slider defaultValue={[20, 80]} thumbLabels={priceLabels} />);
    await checkPattern(screen.getByRole("group"), "slider");
  });

  it("draws the control, track, indicator and a thumb per value", () => {
    const { container } = render(<Slider defaultValue={[20, 80]} thumbLabels={priceLabels} />);
    const slot = (name: string) => container.querySelectorAll(`[data-slot=${name}]`);
    expect(slot("slider")).toHaveLength(1);
    expect(slot("slider-control")).toHaveLength(1);
    expect(slot("slider-track")).toHaveLength(1);
    expect(slot("slider-indicator")).toHaveLength(1);
    expect(slot("slider-thumb")).toHaveLength(2);
    expect(screen.getByRole("group")).toHaveClass("group/slider");
    expect(slot("slider-track")[0]).toHaveClass("bg-input");
    expect(slot("slider-indicator")[0]).toHaveClass("bg-primary");
  });

  it("starts at min by default", () => {
    render(<Slider min={10} thumbLabels={["Volume"]} />);
    expect(screen.getByRole("slider", { name: "Volume" })).toHaveValue("10");
  });

  it("steps with arrows, Page Up/Down, Home and End", async () => {
    const onValueChange = vi.fn();
    render(<Slider defaultValue={50} thumbLabels={["Volume"]} onValueChange={onValueChange} />);
    const thumb = screen.getByRole("slider", { name: "Volume" });
    await userEvent.tab();
    expect(thumb).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    expect(thumb).toHaveValue("51");
    expect(onValueChange).toHaveBeenLastCalledWith(
      51,
      expect.objectContaining({ reason: "step-key", thumb: 0 }),
    );
    await userEvent.keyboard("{ArrowDown}");
    expect(thumb).toHaveValue("50");
    await userEvent.keyboard("{PageUp}");
    expect(thumb).toHaveValue("60");
    await userEvent.keyboard("{PageDown}{PageDown}");
    expect(thumb).toHaveValue("40");
    await userEvent.keyboard("{End}");
    expect(thumb).toHaveValue("100");
    await userEvent.keyboard("{Home}");
    expect(thumb).toHaveValue("0");
  });

  it("keeps to min, max and step", async () => {
    render(<Slider defaultValue={12} min={10} max={20} step={2} thumbLabels={["Level"]} />);
    const thumb = screen.getByRole("slider", { name: "Level" });
    expect(thumb).toHaveAttribute("min", "10");
    expect(thumb).toHaveAttribute("max", "20");
    expect(thumb).toHaveAttribute("step", "2");
    await userEvent.tab();
    await userEvent.keyboard("{ArrowRight}");
    expect(thumb).toHaveValue("14");
    await userEvent.keyboard("{End}{ArrowRight}");
    expect(thumb).toHaveValue("20");
    await userEvent.keyboard("{Home}{ArrowLeft}");
    expect(thumb).toHaveValue("10");
  });

  it("keeps a range's thumbs from crossing", async () => {
    render(<Slider defaultValue={[30, 40]} step={5} thumbLabels={priceLabels} />);
    const low = screen.getByRole("slider", { name: "Minimum price" });
    const high = screen.getByRole("slider", { name: "Maximum price" });
    expect(low).toHaveAttribute("max", "40");
    expect(high).toHaveAttribute("min", "30");
    await userEvent.tab();
    expect(low).toHaveFocus();
    await userEvent.keyboard("{End}");
    expect(low).toHaveValue("40");
    await userEvent.keyboard("{ArrowRight}");
    expect(low).toHaveValue("40");
    await userEvent.tab();
    expect(high).toHaveFocus();
    await userEvent.keyboard("{Home}");
    expect(high).toHaveValue("40");
  });

  it("keeps thumbs minStepsBetweenThumbs apart", async () => {
    render(<Slider defaultValue={[30, 60]} minStepsBetweenThumbs={10} thumbLabels={priceLabels} />);
    const low = screen.getByRole("slider", { name: "Minimum price" });
    await userEvent.tab();
    await userEvent.keyboard("{End}");
    expect(low).toHaveValue("50");
  });

  it("places thumbs and the indicator along the track", () => {
    const { container } = render(<Slider defaultValue={[20, 80]} thumbLabels={priceLabels} />);
    const thumbs = container.querySelectorAll<HTMLElement>("[data-slot=slider-thumb]");
    expect(thumbs[0]?.style.getPropertyValue("--slider-thumb-position")).toBe("20%");
    expect(thumbs[1]?.style.getPropertyValue("--slider-thumb-position")).toBe("80%");
    const indicator = container.querySelector<HTMLElement>("[data-slot=slider-indicator]");
    expect(indicator?.style.getPropertyValue("--slider-indicator-start")).toBe("20%");
    expect(indicator?.style.getPropertyValue("--slider-indicator-size")).toBe("60%");
  });

  it("moves the nearest thumb to a press on the track", async () => {
    const onValueChange = vi.fn();
    const { container } = render(
      <Slider defaultValue={[20, 80]} thumbLabels={priceLabels} onValueChange={onValueChange} />,
    );
    const track = container.querySelector<HTMLElement>("[data-slot=slider-track]");
    const control = container.querySelector<HTMLElement>("[data-slot=slider-control]");
    if (!track || !control) {
      throw new Error("missing parts");
    }
    track.getBoundingClientRect = () => new DOMRect(0, 0, 200, 6);
    control.getBoundingClientRect = () => new DOMRect(0, -7, 200, 20);
    await userEvent.pointer({ keys: "[MouseLeft]", target: control, coords: { clientX: 140 } });
    await act(settle);
    expect(onValueChange).toHaveBeenCalledWith(
      [20, 70],
      expect.objectContaining({ reason: "track-press", thumb: 1 }),
    );
    expect(screen.getByRole("slider", { name: "Maximum price" })).toHaveValue("70");
  });

  it("starts from defaultValue when uncontrolled and follows value when controlled", async () => {
    function Controlled() {
      const [value, setValue] = useState(20);
      return (
        <>
          <Slider value={value} onValueChange={setValue} thumbLabels={["Volume"]} />
          <output>{value}</output>
        </>
      );
    }
    render(<Controlled />);
    await userEvent.tab();
    await userEvent.keyboard("{ArrowUp}");
    expect(screen.getByRole("slider", { name: "Volume" })).toHaveValue("21");
    expect(screen.getByText("21", { selector: "output" })).toBeInTheDocument();
  });

  it("keeps a controlled value the parent doesn't update", async () => {
    render(<Slider value={20} onValueChange={() => {}} thumbLabels={["Volume"]} />);
    await userEvent.tab();
    await userEvent.keyboard("{ArrowUp}");
    expect(screen.getByRole("slider", { name: "Volume" })).toHaveValue("20");
  });

  it("commits once a key comes up", async () => {
    const onValueCommit = vi.fn();
    render(<Slider defaultValue={5} thumbLabels={["Volume"]} onValueCommit={onValueCommit} />);
    await userEvent.tab();
    await userEvent.keyboard("{ArrowRight}");
    await act(settle);
    expect(onValueCommit).toHaveBeenCalledTimes(1);
    expect(onValueCommit).toHaveBeenLastCalledWith(6, expect.anything());
  });

  it("runs vertical and grows upward", async () => {
    const { container } = render(
      <Slider orientation="vertical" defaultValue={50} thumbLabels={["Bass"]} />,
    );
    const thumb = screen.getByRole("slider", { name: "Bass" });
    expect(thumb).toHaveAttribute("aria-orientation", "vertical");
    for (const part of container.querySelectorAll("[data-slot^=slider]:not(input)")) {
      expect(part).toHaveAttribute("data-orientation", "vertical");
    }
    expect(container.querySelector("[data-slot=slider-track]")).toHaveClass(
      "data-[orientation=vertical]:w-1.5",
    );
    await checkPattern(thumb, "slider");
  });

  it("can't be focused or moved when disabled", async () => {
    const { container } = render(<Slider defaultValue={50} disabled thumbLabels={["Volume"]} />);
    const thumb = screen.getByRole("slider", { name: "Volume" });
    expect(thumb).toBeDisabled();
    await userEvent.tab();
    expect(thumb).not.toHaveFocus();
    const root = screen.getByRole("group");
    expect(root).toHaveAttribute("data-disabled");
    expect(root).toHaveClass("data-disabled:opacity-50");
    expect(container.querySelector("[data-slot=slider-thumb]")).toHaveAttribute("data-disabled");
  });

  it("stays focusable but doesn't move when read-only", async () => {
    render(<Slider defaultValue={50} readOnly thumbLabels={["Volume"]} />);
    const thumb = screen.getByRole("slider", { name: "Volume" });
    expect(thumb).toHaveAttribute("aria-readonly", "true");
    await userEvent.tab();
    expect(thumb).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    expect(thumb).toHaveValue("50");
  });

  it("turns destructive when marked invalid", () => {
    const { container } = render(
      <Slider defaultValue={50} aria-invalid thumbLabels={["Volume"]} />,
    );
    expect(screen.getByRole("group")).toHaveAttribute("aria-invalid", "true");
    expect(container.querySelector("[data-slot=slider-indicator]")).toHaveClass(
      "group-aria-invalid/slider:bg-destructive",
    );
    expect(container.querySelector("[data-slot=slider-thumb]")).toHaveClass(
      "group-aria-invalid/slider:border-destructive",
    );
  });

  it("submits its value, and a range as start/end", async () => {
    const { result, onSubmit } = submitter();
    render(
      <form onSubmit={onSubmit}>
        <Slider name="volume" defaultValue={40} thumbLabels={["Volume"]} />
        <Slider name="price" defaultValue={[200, 800]} max={1000} thumbLabels={priceLabels} />
        <Slider name="muted" defaultValue={10} disabled thumbLabels={["Muted"]} />
        <button type="submit">Send</button>
      </form>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Send" }));
    expect(result.data?.get("volume")).toBe("40");
    expect(result.data?.get("price")).toBe("200/800");
    expect(result.data?.has("muted")).toBe(false);
    await userEvent.click(screen.getByRole("slider", { name: "Volume" }));
    await userEvent.keyboard("{End}");
    await userEvent.click(screen.getByRole("button", { name: "Send" }));
    expect(result.data?.get("volume")).toBe("100");
  });

  it("returns to defaultValue on form reset", async () => {
    render(
      <form>
        <Slider name="volume" defaultValue={40} thumbLabels={["Volume"]} />
        <button type="reset">Reset</button>
      </form>,
    );
    const thumb = screen.getByRole("slider", { name: "Volume" });
    await userEvent.click(thumb);
    await userEvent.keyboard("{End}");
    expect(thumb).toHaveValue("100");
    await userEvent.click(screen.getByRole("button", { name: "Reset" }));
    await act(settle);
    expect(thumb).toHaveValue("40");
  });

  it("shows the formatted value with SliderValue", async () => {
    render(
      <Slider
        defaultValue={[200, 800]}
        max={1000}
        format={{ style: "currency", currency: "USD" }}
        locale="en-US"
      >
        <SliderValue />
        <SliderControl>
          <SliderTrack>
            <SliderIndicator />
            <SliderThumb index={0} aria-label="Minimum price" />
            <SliderThumb index={1} aria-label="Maximum price" />
          </SliderTrack>
        </SliderControl>
      </Slider>,
    );
    const output = screen.getByRole("status");
    expect(output).toHaveTextContent("$200.00 – $800.00");
    expect(output).toHaveClass("tabular-nums");
    const high = screen.getByRole("slider", { name: "Maximum price" });
    expect(high).toHaveAttribute("aria-valuetext", "$800.00");
    await userEvent.click(high);
    await userEvent.keyboard("{End}");
    expect(output).toHaveTextContent("$200.00 – $1,000.00");
  });

  it("merges className on every part", () => {
    const { container } = render(
      <Slider defaultValue={50} className="mt-1">
        <SliderControl className="mt-2">
          <SliderTrack className="mt-3">
            <SliderIndicator className="mt-4" />
            <SliderThumb aria-label="Volume" className="mt-5" />
          </SliderTrack>
        </SliderControl>
      </Slider>,
    );
    const slot = (name: string) => container.querySelector(`[data-slot=${name}]`);
    expect(slot("slider")).toHaveClass("group/slider", "mt-1");
    expect(slot("slider-control")).toHaveClass("py-2", "mt-2");
    expect(slot("slider-track")).toHaveClass("bg-input", "mt-3");
    expect(slot("slider-indicator")).toHaveClass("bg-primary", "mt-4");
    expect(slot("slider-thumb")).toHaveClass("size-4", "mt-5");
  });

  describe("in a Field", () => {
    it("names and describes a single thumb, and its label focuses it", async () => {
      render(
        <Field>
          <FieldLabel>Volume</FieldLabel>
          <Slider defaultValue={40} />
          <FieldDescription>How loud alerts play.</FieldDescription>
        </Field>,
      );
      const thumb = screen.getByRole("slider", { name: "Volume" });
      expect(thumb).toHaveAccessibleDescription("How loud alerts play.");
      expect(thumb).not.toHaveAttribute("aria-invalid");
      await userEvent.click(screen.getByText("Volume"));
      expect(thumb).toHaveFocus();
      await checkPattern(thumb, "slider");
    });

    it("names and describes a range's group, with each thumb named on its own", () => {
      render(
        <Field>
          <FieldLabel>Price</FieldLabel>
          <Slider defaultValue={[20, 80]} thumbLabels={priceLabels} />
          <FieldDescription>Per night, before taxes.</FieldDescription>
        </Field>,
      );
      const group = screen.getByRole("group", { name: "Price" });
      expect(group).toHaveAccessibleDescription("Per night, before taxes.");
      expect(screen.getByRole("slider", { name: "Minimum price" })).toBeInTheDocument();
      expect(screen.getByRole("slider", { name: "Maximum price" })).toBeInTheDocument();
    });

    it("is marked invalid with its field", () => {
      const { container } = render(
        <Field invalid>
          <FieldLabel>Volume</FieldLabel>
          <Slider defaultValue={95} />
          <FieldError>That's too loud.</FieldError>
        </Field>,
      );
      const thumb = screen.getByRole("slider", { name: "Volume" });
      expect(thumb).toHaveAttribute("aria-invalid", "true");
      expect(thumb).toHaveAccessibleDescription("That's too loud.");
      expect(container.querySelector("[data-slot=slider-indicator]")).toHaveClass(
        "group-has-[input[aria-invalid=true]]/slider:bg-destructive",
      );
    });

    it("marks a range's group invalid with its field", () => {
      render(
        <Field invalid>
          <FieldLabel>Price</FieldLabel>
          <Slider defaultValue={[20, 80]} thumbLabels={priceLabels} />
          <FieldError>Pick a narrower range.</FieldError>
        </Field>,
      );
      const group = screen.getByRole("group", { name: "Price" });
      expect(group).toHaveAttribute("aria-invalid", "true");
      expect(group).toHaveAccessibleDescription("Pick a narrower range.");
    });

    it("is disabled with its field", async () => {
      const { container } = render(
        <Field disabled>
          <FieldLabel>Volume</FieldLabel>
          <Slider defaultValue={40} />
        </Field>,
      );
      const thumb = screen.getByRole("slider", { name: "Volume" });
      expect(thumb).toBeDisabled();
      expect(container.querySelector("[data-slot=slider]")).toHaveAttribute("data-disabled");
      await userEvent.tab();
      expect(thumb).not.toHaveFocus();
    });

    it("is disabled with its field set and submits nothing", async () => {
      const { result, onSubmit } = submitter();
      render(
        <form onSubmit={onSubmit}>
          <FieldSet disabled>
            <FieldLegend>Audio</FieldLegend>
            <Field name="volume">
              <FieldLabel>Volume</FieldLabel>
              <Slider defaultValue={40} />
            </Field>
          </FieldSet>
          <button type="submit">Send</button>
        </form>,
      );
      await act(settle);
      const thumb = screen.getByRole("slider", { name: "Volume" });
      expect(thumb).toBeDisabled();
      await userEvent.click(screen.getByRole("button", { name: "Send" }));
      expect(result.data?.has("volume")).toBe(false);
    });

    it("submits under the field's name", async () => {
      const { result, onSubmit } = submitter();
      render(
        <form onSubmit={onSubmit}>
          <Field name="volume">
            <FieldLabel>Volume</FieldLabel>
            <Slider defaultValue={40} />
          </Field>
          <Field name="price">
            <FieldLabel>Price</FieldLabel>
            <Slider defaultValue={[20, 80]} thumbLabels={priceLabels} />
          </Field>
          <button type="submit">Send</button>
        </form>,
      );
      await userEvent.click(screen.getByRole("button", { name: "Send" }));
      expect(result.data?.get("volume")).toBe("40");
      expect(result.data?.get("price")).toBe("20/80");
    });
  });
});
