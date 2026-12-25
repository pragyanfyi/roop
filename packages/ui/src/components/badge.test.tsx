import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { renderToString } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { Badge, badgeVariants } from "./badge";

const variants = [
  ["default", "bg-primary"],
  ["secondary", "bg-secondary"],
  ["destructive", "bg-destructive"],
  ["outline", "border-border"],
  ["ghost", "text-foreground"],
  ["link", "underline-offset-4"],
] as const;

describe("Badge", () => {
  it("renders a plain span in the default variant", () => {
    render(<Badge>New</Badge>);
    const badge = screen.getByText("New");
    expect(badge.tagName).toBe("SPAN");
    expect(badge).toHaveAttribute("data-slot", "badge");
    expect(badge).toHaveAttribute("data-variant", "default");
    expect(badge).not.toHaveAttribute("role");
    expect(badge).not.toHaveAttribute("tabindex");
    expect(badge).toHaveClass("bg-primary", "text-primary-foreground");
  });

  it.each(variants)("styles the %s variant", (variant, className) => {
    render(<Badge variant={variant}>Label</Badge>);
    const badge = screen.getByText("Label");
    expect(badge).toHaveAttribute("data-variant", variant);
    expect(badge).toHaveClass(className);
  });

  it.each(variants)("limits the %s variant's hover styles to links and buttons", (variant) => {
    const hover = badgeVariants({ variant })
      .split(" ")
      .filter((name) => name.includes("hover:"));
    expect(hover).not.toHaveLength(0);
    for (const name of hover) expect(name).toMatch(/^(dark:)?\[a,button\]:hover:/);
  });

  it("merges className and forwards props and ref", () => {
    const ref = createRef<HTMLSpanElement>();
    render(
      <Badge ref={ref} id="count" title="Unread" className="px-1">
        8
      </Badge>,
    );
    expect(ref.current).toBe(screen.getByText("8"));
    expect(ref.current).toHaveAttribute("id", "count");
    expect(ref.current).toHaveAttribute("title", "Unread");
    expect(ref.current).toHaveClass("px-1");
    expect(ref.current).not.toHaveClass("px-2");
  });

  it("renders as a link", async () => {
    const ref = createRef<HTMLElement>();
    render(
      <Badge ref={ref} variant="outline" className="mt-2" render={<a href="/releases" />}>
        Releases
      </Badge>,
    );
    const link = screen.getByRole("link", { name: "Releases" });
    expect(ref.current).toBe(link);
    expect(link).toHaveAttribute("href", "/releases");
    expect(link).toHaveAttribute("data-slot", "badge");
    expect(link).toHaveAttribute("data-variant", "outline");
    expect(link).toHaveClass("mt-2", "border-border", "focus-visible:ring-3");
    expect(link).not.toHaveAttribute("render");

    await userEvent.tab();
    expect(link).toHaveFocus();
  });

  it("renders as a button that keeps its own handler", async () => {
    const onBadgeClick = vi.fn();
    const onButtonClick = vi.fn();
    render(
      <Badge onClick={onBadgeClick} render={<button type="button" onClick={onButtonClick} />}>
        Filter
      </Badge>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Filter" }));
    expect(onBadgeClick).toHaveBeenCalledOnce();
    expect(onButtonClick).toHaveBeenCalledOnce();
  });

  it("accepts a render function", () => {
    render(<Badge render={(props) => <a href="/docs" {...props} />}>Docs</Badge>);
    expect(screen.getByRole("link", { name: "Docs" })).toHaveAttribute("data-slot", "badge");
  });

  it("renders on the server", () => {
    expect(renderToString(<Badge render={<a href="/new" />}>New</Badge>)).toMatch(
      /^<a .*href="\/new".*>New<\/a>$/,
    );
  });
});
