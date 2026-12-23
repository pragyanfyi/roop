import { render, screen } from "@testing-library/react";
import { createRef } from "react";
import { describe, expect, it } from "vitest";
import { Button } from "./button";
import { Spinner } from "./spinner";

describe("Spinner", () => {
  it("is a status named Loading", () => {
    render(<Spinner />);
    const spinner = screen.getByRole("status", { name: "Loading" });
    expect(spinner.tagName).toBe("svg");
    expect(spinner).toHaveAttribute("data-slot", "spinner");
    expect(spinner).toHaveAttribute("stroke", "currentColor");
  });

  it("takes another name", () => {
    render(<Spinner aria-label="Loading results" />);
    expect(screen.getByRole("status")).toHaveAccessibleName("Loading results");
  });

  it("turns, and fades in place instead with reduced motion", () => {
    render(<Spinner />);
    expect(screen.getByRole("status")).toHaveClass("animate-spin", "motion-reduce:animate-pulse");
  });

  it("is sized and colored with className", () => {
    render(<Spinner className="size-8 text-muted-foreground" />);
    const spinner = screen.getByRole("status");
    expect(spinner).toHaveClass("size-8", "text-muted-foreground", "animate-spin");
    expect(spinner).not.toHaveClass("size-4");
  });

  it("forwards props and ref", () => {
    const ref = createRef<SVGSVGElement>();
    render(<Spinner ref={ref} id="spinner" strokeWidth={3} />);
    expect(ref.current).toBe(screen.getByRole("status"));
    expect(ref.current).toHaveAttribute("id", "spinner");
    expect(ref.current).toHaveAttribute("stroke-width", "3");
  });

  it("stays out of a button's name when hidden", () => {
    render(
      <Button>
        <Spinner aria-hidden="true" />
        Saving…
      </Button>,
    );
    expect(screen.getByRole("button")).toHaveAccessibleName("Saving…");
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });
});
