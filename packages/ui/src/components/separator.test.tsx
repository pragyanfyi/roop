import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Separator } from "./separator";

describe("Separator", () => {
  it("is announced as a horizontal separator by default", () => {
    render(<Separator />);
    const separator = screen.getByRole("separator");
    expect(separator).toHaveAttribute("data-orientation", "horizontal");
  });

  it("runs vertically when asked", () => {
    render(<Separator orientation="vertical" />);
    const separator = screen.getByRole("separator");
    expect(separator).toHaveAttribute("aria-orientation", "vertical");
    expect(separator).toHaveAttribute("data-orientation", "vertical");
  });

  it("is hidden from assistive technology when decorative", () => {
    render(<Separator decorative />);
    expect(screen.queryByRole("separator")).not.toBeInTheDocument();
    expect(screen.getByRole("none")).toHaveAttribute("data-orientation", "horizontal");
  });

  it("never takes focus", async () => {
    render(
      <>
        <button type="button">Before</button>
        <Separator />
        <button type="button">After</button>
      </>,
    );
    await userEvent.tab();
    await userEvent.tab();
    expect(screen.getByRole("button", { name: "After" })).toHaveFocus();
  });

  it("merges className", () => {
    render(<Separator className="my-4" />);
    expect(screen.getByRole("separator")).toHaveClass("bg-border", "my-4");
  });
});
