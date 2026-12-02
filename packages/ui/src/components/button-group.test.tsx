import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Button } from "./button";
import { ButtonGroup } from "./button-group";
import { Input, InputGroup } from "./input";
import { Separator } from "./separator";

describe("ButtonGroup", () => {
  it("renders a labelled group", () => {
    render(
      <ButtonGroup aria-label="Text alignment">
        <Button>Left</Button>
        <Button>Right</Button>
      </ButtonGroup>,
    );
    const group = screen.getByRole("group", { name: "Text alignment" });
    expect(group).toContainElement(screen.getByRole("button", { name: "Left" }));
    expect(group).toContainElement(screen.getByRole("button", { name: "Right" }));
  });

  it("defaults to horizontal and reflects orientation", () => {
    const { rerender } = render(<ButtonGroup aria-label="Actions" />);
    const group = screen.getByRole("group", { name: "Actions" });
    expect(group).toHaveAttribute("data-orientation", "horizontal");

    rerender(<ButtonGroup aria-label="Actions" orientation="vertical" />);
    expect(group).toHaveAttribute("data-orientation", "vertical");
  });

  it("leaves its buttons' behavior alone", async () => {
    const onSave = vi.fn();
    const onDelete = vi.fn();
    render(
      <ButtonGroup aria-label="Actions">
        <Button onClick={onSave}>Save</Button>
        <Button disabled onClick={onDelete}>
          Delete
        </Button>
      </ButtonGroup>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    await userEvent.click(screen.getByRole("button", { name: "Delete" }));
    expect(onSave).toHaveBeenCalledTimes(1);
    expect(onDelete).not.toHaveBeenCalled();
  });

  it("keeps each item in the tab order and skips separators", async () => {
    render(
      <ButtonGroup aria-label="Pages">
        <Button>Previous</Button>
        <Separator orientation="vertical" decorative />
        <Button>Next</Button>
      </ButtonGroup>,
    );
    await userEvent.tab();
    expect(screen.getByRole("button", { name: "Previous" })).toHaveFocus();
    await userEvent.tab();
    expect(screen.getByRole("button", { name: "Next" })).toHaveFocus();
  });

  it("holds inputs and input groups", async () => {
    render(
      <ButtonGroup aria-label="Website">
        <InputGroup>
          <span>https://</span>
          <Input aria-label="Domain" />
        </InputGroup>
        <Button>Go</Button>
      </ButtonGroup>,
    );
    await userEvent.click(screen.getByText("https://"));
    expect(screen.getByRole("textbox", { name: "Domain" })).toHaveFocus();
    expect(screen.getByRole("group", { name: "Website" })).toContainElement(
      screen.getByRole("button", { name: "Go" }),
    );
  });

  it("merges className", () => {
    render(<ButtonGroup aria-label="Actions" className="w-full" />);
    expect(screen.getByRole("group", { name: "Actions" })).toHaveClass("flex", "w-full");
  });
});
