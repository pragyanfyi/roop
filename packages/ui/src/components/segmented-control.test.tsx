import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { checkPattern, settle } from "@ui-sdk/core/testing";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { Field, FieldDescription, FieldError, FieldLabel, FieldLegend, FieldSet } from "./field";
import {
  createSegmentedControlController,
  SegmentedControl,
  SegmentedControlIndicator,
  SegmentedControlItem,
  type SegmentedControlProps,
} from "./segmented-control";

function Theme(props: SegmentedControlProps) {
  return (
    <SegmentedControl aria-label="Theme" {...props}>
      <SegmentedControlIndicator />
      <SegmentedControlItem value="light">Light</SegmentedControlItem>
      <SegmentedControlItem value="dark">Dark</SegmentedControlItem>
      <SegmentedControlItem value="system">System</SegmentedControlItem>
    </SegmentedControl>
  );
}

const item = (name: string) => screen.getByRole("radio", { name });

describe("SegmentedControl", () => {
  it("follows the radio group pattern", async () => {
    render(<Theme defaultValue="light" />);
    await checkPattern(screen.getByRole("radiogroup", { name: "Theme" }), "radio-group");
  });

  it("draws a muted track with a raised background indicator on the motion tokens", async () => {
    const { container } = render(<Theme defaultValue="dark" />);
    await act(settle);
    const group = screen.getByRole("radiogroup", { name: "Theme" });
    expect(group).toHaveClass("bg-muted", "rounded-lg", "p-0.5", "relative", "isolate");
    const indicator = container.querySelector("[data-slot=segmented-control-indicator]");
    expect(indicator).toHaveClass("bg-background", "shadow-xs", "rounded-md", "absolute");
    expect(indicator).toHaveClass("duration-(--duration-normal)", "ease-out");
    expect(indicator).toHaveClass("left-(--segmented-control-indicator-left)");
    expect(indicator).toHaveAttribute("role", "presentation");
    expect(item("Dark")).toHaveAttribute("data-checked");
    expect(item("Dark")).toHaveClass("data-checked:text-foreground", "text-muted-foreground");
  });

  it("checks the item that's pressed, and only that one", async () => {
    const onValueChange = vi.fn();
    render(<Theme defaultValue="light" onValueChange={onValueChange} />);
    await userEvent.click(item("Dark"));
    expect(item("Dark")).toHaveAttribute("aria-checked", "true");
    expect(item("Light")).toHaveAttribute("aria-checked", "false");
    expect(onValueChange).toHaveBeenLastCalledWith(
      "dark",
      expect.objectContaining({ reason: "item-press" }),
    );
  });

  it("is one tab stop, and arrow keys move and check, wrapping at the ends", async () => {
    render(
      <>
        <Theme defaultValue="dark" />
        <button type="button">After</button>
      </>,
    );
    await userEvent.tab();
    expect(item("Dark")).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    expect(item("System")).toHaveFocus();
    expect(item("System")).toHaveAttribute("aria-checked", "true");
    await userEvent.keyboard("{ArrowRight}");
    expect(item("Light")).toHaveFocus();
    expect(item("Light")).toHaveAttribute("aria-checked", "true");
    await userEvent.tab();
    expect(screen.getByRole("button", { name: "After" })).toHaveFocus();
  });

  it("sizes its items to Button's heights, through the track, and squares only icon-only items", () => {
    render(
      <>
        <SegmentedControl aria-label="Small" size="sm" defaultValue="a">
          <SegmentedControlItem value="a">A</SegmentedControlItem>
        </SegmentedControl>
        <SegmentedControl aria-label="Large" size="lg" defaultValue="b">
          <SegmentedControlItem value="b" aria-label="Grid">
            <svg aria-hidden="true" />
          </SegmentedControlItem>
          <SegmentedControlItem value="c" aria-label="List view">
            <svg aria-hidden="true" />
            List
          </SegmentedControlItem>
        </SegmentedControl>
      </>,
    );
    expect(item("A")).toHaveClass("h-7", "min-w-7");
    expect(item("A")).toHaveClass("px-2.5");
    expect(item("Grid")).toHaveClass("h-9", "min-w-9", "px-0");
    expect(item("List view")).toHaveClass("px-4");
    expect(item("Grid")).toHaveAccessibleName("Grid");
  });

  it("skips disabled items, and a disabled control checks nothing", async () => {
    render(
      <>
        <SegmentedControl aria-label="Period" defaultValue="monthly">
          <SegmentedControlItem value="monthly">Monthly</SegmentedControlItem>
          <SegmentedControlItem value="lifetime" disabled>
            Lifetime
          </SegmentedControlItem>
          <SegmentedControlItem value="yearly">Yearly</SegmentedControlItem>
        </SegmentedControl>
        <Theme aria-label="Disabled theme" defaultValue="light" disabled />
      </>,
    );
    await userEvent.click(item("Monthly"));
    await userEvent.keyboard("{ArrowRight}");
    expect(item("Yearly")).toHaveFocus();
    expect(item("Lifetime")).toHaveAttribute("data-disabled");
    expect(item("Lifetime")).toHaveClass("data-disabled:opacity-50");

    await userEvent.click(item("Dark"));
    expect(item("Light")).toHaveAttribute("aria-checked", "true");
    expect(item("Dark")).toHaveAttribute("aria-checked", "false");
  });

  it("keeps its value when read-only", async () => {
    render(<Theme defaultValue="light" readOnly />);
    await userEvent.click(item("Dark"));
    expect(item("Light")).toHaveAttribute("aria-checked", "true");
  });

  it("is controlled with value and onValueChange, which can cancel", async () => {
    function Controlled() {
      const [value, setValue] = useState<string | null>("light");
      return (
        <Theme
          value={value}
          onValueChange={(next, details) => {
            if (next === "system") {
              details.cancel();
              return;
            }
            setValue(next);
          }}
        />
      );
    }
    render(<Controlled />);
    await userEvent.click(item("Dark"));
    expect(item("Dark")).toHaveAttribute("aria-checked", "true");
    await userEvent.click(item("System"));
    expect(item("Dark")).toHaveAttribute("aria-checked", "true");
    expect(item("System")).toHaveAttribute("aria-checked", "false");
  });

  it("checks an item from a controller", async () => {
    const controller = createSegmentedControlController();
    render(<Theme defaultValue="light" controller={controller} />);
    act(() => {
      controller.setValue("system");
    });
    await act(settle);
    expect(item("System")).toHaveAttribute("aria-checked", "true");
    expect(controller.getValue()).toBe("system");
  });

  it("stacks its items with orientation vertical", () => {
    render(<Theme defaultValue="light" orientation="vertical" />);
    const group = screen.getByRole("radiogroup", { name: "Theme" });
    expect(group).toHaveAttribute("aria-orientation", "vertical");
    expect(group).toHaveClass("data-[orientation=vertical]:flex-col");
  });

  it("submits its value with a form, and a reset returns to the default", async () => {
    let data: FormData | undefined;
    render(
      <form
        onSubmit={(event) => {
          event.preventDefault();
          data = new FormData(event.currentTarget);
        }}
      >
        <Theme name="theme" defaultValue="light" />
        <button type="submit">Save</button>
        <button type="reset">Reset</button>
      </form>,
    );
    await userEvent.click(item("Dark"));
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(data?.get("theme")).toBe("dark");
    await userEvent.click(screen.getByRole("button", { name: "Reset" }));
    await act(settle);
    expect(item("Light")).toHaveAttribute("aria-checked", "true");
  });

  it("joins a Field around it, named by its label and described by its error", async () => {
    let data: FormData | undefined;
    render(
      <form
        onSubmit={(event) => {
          event.preventDefault();
          data = new FormData(event.currentTarget);
        }}
      >
        <Field name="theme" invalid>
          <FieldLabel>Appearance</FieldLabel>
          <Theme aria-label={undefined} defaultValue="dark" />
          <FieldError>Pick a theme.</FieldError>
        </Field>
        <button type="submit">Send</button>
      </form>,
    );
    const group = screen.getByRole("radiogroup", { name: "Appearance" });
    expect(group).toHaveAccessibleDescription("Pick a theme.");
    expect(group).toHaveAttribute("aria-invalid", "true");
    await userEvent.click(screen.getByRole("button", { name: "Send" }));
    expect(data?.get("theme")).toBe("dark");
  });

  it("in a FieldSet, is named by its legend and described by its description", async () => {
    render(
      <FieldSet>
        <FieldLegend variant="label">Package manager</FieldLegend>
        <FieldDescription>Used in every install command.</FieldDescription>
        <SegmentedControl defaultValue="pnpm">
          <SegmentedControlIndicator />
          <SegmentedControlItem value="pnpm">pnpm</SegmentedControlItem>
          <SegmentedControlItem value="npm">npm</SegmentedControlItem>
        </SegmentedControl>
      </FieldSet>,
    );
    const group = screen.getByRole("radiogroup", { name: "Package manager" });
    expect(group).toHaveAccessibleDescription("Used in every install command.");
    await checkPattern(group, "radio-group");
  });
});
