import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Button } from "./button";

describe("Button", () => {
  it("renders a native button that defaults to type=button", () => {
    render(<Button>Save</Button>);
    const button = screen.getByRole("button", { name: "Save" });
    expect(button.tagName).toBe("BUTTON");
    expect(button).toHaveAttribute("type", "button");
  });

  it("calls onClick when pressed", async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Save</Button>);
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("does not call onClick when disabled", async () => {
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Save
      </Button>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(onClick).not.toHaveBeenCalled();
  });

  it("applies variant and size classes and merges className", () => {
    render(
      <Button variant="secondary" size="lg" className="w-full">
        Save
      </Button>,
    );
    const button = screen.getByRole("button", { name: "Save" });
    expect(button).toHaveClass("bg-secondary", "h-10", "w-full");
  });

  it("draws destructive-outline as an outline button that turns red on hover", () => {
    render(<Button variant="destructive-outline">Delete</Button>);
    expect(screen.getByRole("button", { name: "Delete" })).toHaveClass(
      "border-input",
      "text-destructive",
      "hover:border-destructive/30",
      "hover:bg-destructive/5",
    );
  });

  it("stays pending while an async onClick runs and ignores presses", async () => {
    let resolve: () => void = () => {};
    const onClick = vi.fn(
      () =>
        new Promise<void>((r) => {
          resolve = r;
        }),
    );
    render(<Button onClick={onClick}>Save</Button>);
    const button = screen.getByRole("button", { name: "Save" });

    await userEvent.click(button);
    expect(button).toHaveAttribute("data-pending");
    expect(button).toHaveAttribute("aria-busy", "true");

    await userEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);

    resolve();
    await waitFor(() => expect(button).not.toHaveAttribute("data-pending"));
  });
});
