import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { settle } from "@ui-sdk/core/testing";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import {
  createToggleController,
  createToggleGroupController,
  Toggle,
  ToggleGroup,
  type ToggleGroupProps,
  ToggleIcon,
} from "./toggle";

function Star() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2 15 9l7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" />
    </svg>
  );
}

describe("Toggle", () => {
  it("is a button that reports its pressed state and fills with the accent when pressed", async () => {
    render(<Toggle>Pin</Toggle>);
    const toggle = screen.getByRole("button", { name: "Pin" });
    expect(toggle).toHaveAttribute("type", "button");
    expect(toggle).toHaveAttribute("aria-pressed", "false");
    expect(toggle).toHaveClass("bg-transparent", "h-10", "min-w-10", "data-pressed:bg-accent");
    expect(toggle).not.toHaveAttribute("data-pressed");
    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-pressed", "true");
    expect(toggle).toHaveAttribute("data-pressed");
    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-pressed", "false");
  });

  it("toggles from the keyboard with Enter and Space", async () => {
    render(<Toggle defaultPressed>Bold</Toggle>);
    const toggle = screen.getByRole("button", { name: "Bold" });
    expect(toggle).toHaveAttribute("aria-pressed", "true");
    await userEvent.tab();
    expect(toggle).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    expect(toggle).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    expect(toggle).toHaveAttribute("aria-pressed", "true");
  });

  it("takes the outline variant and Button's sizes", () => {
    render(
      <>
        <Toggle variant="outline">Outline</Toggle>
        <Toggle size="sm">Small</Toggle>
        <Toggle size="lg">Large</Toggle>
      </>,
    );
    expect(screen.getByRole("button", { name: "Outline" })).toHaveClass("border", "border-input");
    expect(screen.getByRole("button", { name: "Small" })).toHaveClass("h-8", "min-w-8", "px-2");
    expect(screen.getByRole("button", { name: "Large" })).toHaveClass("h-12", "min-w-12");
  });

  it("hides its icon from screen readers, so an icon-only toggle is named by aria-label", async () => {
    render(
      <Toggle aria-label="Star">
        <ToggleIcon>
          <Star />
        </ToggleIcon>
      </Toggle>,
    );
    await act(settle);
    const toggle = screen.getByRole("button", { name: "Star" });
    expect(toggle.querySelector("[data-slot=toggle-icon]")).toHaveAttribute("aria-hidden", "true");
    expect(toggle).toHaveAttribute("data-has-icon");
  });

  it("ignores presses while disabled", async () => {
    render(
      <Toggle disabled defaultPressed>
        Pin
      </Toggle>,
    );
    const toggle = screen.getByRole("button", { name: "Pin" });
    expect(toggle).toBeDisabled();
    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-pressed", "true");
  });

  it("is controlled with pressed and onPressedChange, and pressed from a controller", async () => {
    const onPressedChange = vi.fn();
    const controller = createToggleController();
    function Controlled() {
      const [pressed, setPressed] = useState(false);
      return (
        <Toggle
          pressed={pressed}
          controller={controller}
          onPressedChange={(next, details) => {
            onPressedChange(next, details.reason);
            setPressed(next);
          }}
        >
          Star
        </Toggle>
      );
    }
    render(<Controlled />);
    const toggle = screen.getByRole("button", { name: "Star" });
    await userEvent.click(toggle);
    expect(onPressedChange).toHaveBeenLastCalledWith(true, "press");
    expect(toggle).toHaveAttribute("aria-pressed", "true");
    act(() => {
      controller.toggle();
    });
    expect(onPressedChange).toHaveBeenLastCalledWith(false, "imperative");
    expect(toggle).toHaveAttribute("aria-pressed", "false");
  });
});

describe("ToggleGroup", () => {
  function Formatting(props: ToggleGroupProps) {
    return (
      <ToggleGroup aria-label="Text formatting" {...props}>
        <Toggle value="bold">Bold</Toggle>
        <Toggle value="italic">Italic</Toggle>
        <Toggle value="underline">Underline</Toggle>
      </ToggleGroup>
    );
  }

  it("is a named group that passes its variant and size to its toggles", () => {
    render(<Formatting variant="outline" size="sm" />);
    expect(screen.getByRole("group", { name: "Text formatting" })).toHaveClass("flex", "gap-1");
    for (const toggle of screen.getAllByRole("button")) {
      expect(toggle).toHaveClass("border-input", "h-8");
    }
  });

  it("keeps one toggle pressed at a time by default", async () => {
    const onValueChange = vi.fn();
    render(<Formatting onValueChange={onValueChange} />);
    const bold = screen.getByRole("button", { name: "Bold" });
    const italic = screen.getByRole("button", { name: "Italic" });
    await userEvent.click(bold);
    await userEvent.click(italic);
    expect(bold).toHaveAttribute("aria-pressed", "false");
    expect(italic).toHaveAttribute("aria-pressed", "true");
    expect(onValueChange).toHaveBeenLastCalledWith(["italic"], expect.anything());
    await userEvent.click(italic);
    expect(italic).toHaveAttribute("aria-pressed", "false");
  });

  it("keeps several pressed with multiple, in document order", async () => {
    const onValueChange = vi.fn();
    render(<Formatting multiple onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Italic" }));
    await userEvent.click(screen.getByRole("button", { name: "Bold" }));
    expect(onValueChange).toHaveBeenLastCalledWith(["bold", "italic"], expect.anything());
  });

  it("keeps the last toggle pressed when deselectable is false", async () => {
    render(<Formatting defaultValue={["bold"]} deselectable={false} />);
    const bold = screen.getByRole("button", { name: "Bold" });
    await userEvent.click(bold);
    expect(bold).toHaveAttribute("aria-pressed", "true");
  });

  it("is one tab stop, with arrow keys, Home and End moving focus without pressing", async () => {
    render(<Formatting defaultValue={["italic"]} />);
    const [bold, italic, underline] = screen.getAllByRole("button");
    await userEvent.tab();
    expect(italic).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    expect(underline).toHaveFocus();
    expect(underline).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard("{ArrowRight}");
    expect(bold).toHaveFocus();
    await userEvent.keyboard("{End}");
    expect(underline).toHaveFocus();
    await userEvent.keyboard("{Home}");
    expect(bold).toHaveFocus();
    await userEvent.tab();
    expect(document.body).toHaveFocus();
  });

  it("stacks vertically and moves with Up and Down", async () => {
    render(<Formatting orientation="vertical" />);
    const group = screen.getByRole("group");
    expect(group).toHaveAttribute("data-orientation", "vertical");
    expect(group).toHaveClass("data-[orientation=vertical]:flex-col");
    const [bold, italic] = screen.getAllByRole("button");
    await userEvent.tab();
    expect(bold).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    expect(italic).toHaveFocus();
  });

  it("is controlled with value and onValueChange, and cleared from a controller", async () => {
    const controller = createToggleGroupController();
    function Controlled() {
      const [value, setValue] = useState(["bold"]);
      return <Formatting multiple value={value} onValueChange={setValue} controller={controller} />;
    }
    render(<Controlled />);
    const bold = screen.getByRole("button", { name: "Bold" });
    expect(bold).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(screen.getByRole("button", { name: "Underline" }));
    expect(screen.getByRole("button", { name: "Underline" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    act(() => {
      controller.setValue([]);
    });
    expect(bold).toHaveAttribute("aria-pressed", "false");
  });
});
