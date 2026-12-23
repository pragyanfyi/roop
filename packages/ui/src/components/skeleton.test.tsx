import { render, screen } from "@testing-library/react";
import { createRef } from "react";
import { describe, expect, it } from "vitest";
import { Skeleton } from "./skeleton";

describe("Skeleton", () => {
  it("renders an empty, pulsing div with no role", () => {
    render(<Skeleton data-testid="skeleton" />);
    const skeleton = screen.getByTestId("skeleton");
    expect(skeleton.tagName).toBe("DIV");
    expect(skeleton).toBeEmptyDOMElement();
    expect(skeleton).toHaveAttribute("data-slot", "skeleton");
    expect(skeleton).not.toHaveAttribute("role");
    expect(skeleton).toHaveClass("animate-pulse", "rounded-md", "bg-muted");
  });

  it("stops pulsing with reduced motion", () => {
    render(<Skeleton data-testid="skeleton" />);
    expect(screen.getByTestId("skeleton")).toHaveClass("motion-reduce:animate-none");
  });

  it("rounds fully with shape circle", () => {
    const { rerender } = render(<Skeleton data-testid="skeleton" />);
    const skeleton = screen.getByTestId("skeleton");
    expect(skeleton).toHaveAttribute("data-shape", "rectangle");

    rerender(<Skeleton data-testid="skeleton" shape="circle" />);
    expect(skeleton).toHaveAttribute("data-shape", "circle");
    expect(skeleton).toHaveClass("rounded-full");
    expect(skeleton).not.toHaveClass("rounded-md");
    expect(skeleton).not.toHaveAttribute("shape");
  });

  it("merges className and forwards props and ref", () => {
    const ref = createRef<HTMLDivElement>();
    render(<Skeleton ref={ref} id="avatar" className="size-10 rounded-xl" aria-hidden />);
    const skeleton = ref.current;
    expect(skeleton).toBeInstanceOf(HTMLDivElement);
    expect(skeleton).toHaveAttribute("id", "avatar");
    expect(skeleton).toHaveAttribute("aria-hidden", "true");
    expect(skeleton).toHaveClass("size-10", "rounded-xl", "animate-pulse");
    expect(skeleton).not.toHaveClass("rounded-md");
  });
});
