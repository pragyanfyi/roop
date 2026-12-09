import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Kbd, KbdGroup } from "./kbd";

describe("Kbd", () => {
  it("renders its label in a kbd element", () => {
    render(<Kbd>Esc</Kbd>);
    const kbd = screen.getByText("Esc");
    expect(kbd.tagName).toBe("KBD");
    expect(kbd).toHaveAttribute("data-slot", "kbd");
  });

  it("formats keys for the platform", () => {
    render(<Kbd keys="mod+k" data-testid="kbd" />);
    // The test setup fixes the platform to `other`, so mod reads Ctrl.
    expect(screen.getByTestId("kbd")).toHaveTextContent(/Ctrl\+K/);
  });

  it("groups keys in a row", () => {
    render(
      <KbdGroup data-testid="group">
        <Kbd>Shift</Kbd>
        <Kbd>Tab</Kbd>
      </KbdGroup>,
    );
    const group = screen.getByTestId("group");
    expect(group).toHaveAttribute("data-slot", "kbd-group");
    expect(group.querySelectorAll("kbd")).toHaveLength(2);
  });

  it("merges className", () => {
    render(<Kbd className="ms-auto">K</Kbd>);
    expect(screen.getByText("K")).toHaveClass("bg-muted", "ms-auto");
  });
});
