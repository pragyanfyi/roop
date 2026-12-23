import { render, screen } from "@testing-library/react";
import { createRef } from "react";
import { describe, expect, it } from "vitest";
import { Button } from "./button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "./empty";

const parts = [
  ["empty", Empty],
  ["empty-header", EmptyHeader],
  ["empty-media", EmptyMedia],
  ["empty-title", EmptyTitle],
  ["empty-description", EmptyDescription],
  ["empty-content", EmptyContent],
] as const;

describe("Empty", () => {
  it.each(parts)(
    "%s is a plain div that merges className and forwards props and ref",
    (slot, Part) => {
      const ref = createRef<HTMLDivElement>();
      render(
        <Part ref={ref} id={`${slot}-id`} className="mt-2" title={slot}>
          Part
        </Part>,
      );
      const element = ref.current;
      expect(element).toBeInstanceOf(HTMLDivElement);
      expect(element).toHaveAttribute("data-slot", slot);
      expect(element).not.toHaveAttribute("role");
      expect(element).toHaveAttribute("id", `${slot}-id`);
      expect(element).toHaveAttribute("title", slot);
      expect(element).toHaveClass("mt-2");
      expect(element).toHaveTextContent("Part");
    },
  );

  it("lets className override the part's own classes", () => {
    render(<Empty data-testid="empty" className="flex-none p-0" />);
    const empty = screen.getByTestId("empty");
    expect(empty).toHaveClass("flex-none", "p-0");
    expect(empty).not.toHaveClass("flex-1");
    expect(empty).not.toHaveClass("p-6");
  });

  it("draws a dashed outline with `bordered`", () => {
    const { rerender } = render(<Empty data-testid="empty" />);
    const empty = screen.getByTestId("empty");
    expect(empty).not.toHaveClass("border");

    rerender(<Empty data-testid="empty" bordered />);
    expect(empty).toHaveClass("border", "border-dashed");
    expect(empty).not.toHaveAttribute("bordered");
  });

  it("puts EmptyMedia on a muted tile only with the icon variant", () => {
    const { rerender } = render(<EmptyMedia data-testid="media" />);
    const media = screen.getByTestId("media");
    expect(media).toHaveAttribute("data-variant", "default");
    expect(media).not.toHaveClass("bg-muted");

    rerender(<EmptyMedia data-testid="media" variant="icon" />);
    expect(media).toHaveAttribute("data-variant", "icon");
    expect(media).toHaveClass("bg-muted", "size-10");
  });

  it("holds a heading, a link and actions", () => {
    render(
      <Empty role="region" aria-labelledby="projects-title">
        <EmptyHeader>
          <EmptyTitle id="projects-title">
            <h2>No projects yet</h2>
          </EmptyTitle>
          <EmptyDescription>
            Read the <a href="#guide">guide</a> to get started.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button>Create project</Button>
        </EmptyContent>
      </Empty>,
    );
    const region = screen.getByRole("region", { name: "No projects yet" });
    expect(region).toContainElement(screen.getByRole("heading", { level: 2 }));
    expect(region).toContainElement(screen.getByRole("link", { name: "guide" }));
    expect(region).toContainElement(screen.getByRole("button", { name: "Create project" }));
  });
});
