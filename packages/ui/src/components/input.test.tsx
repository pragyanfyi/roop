import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Input, InputClear, InputGroup } from "./input";

describe("Input", () => {
  it("renders a native text field", () => {
    render(<Input aria-label="Name" placeholder="Hollis" />);
    const input = screen.getByRole("textbox", { name: "Name" });
    expect(input.tagName).toBe("INPUT");
    expect(input).toHaveAttribute("placeholder", "Hollis");
  });

  it("reports typed changes", async () => {
    const onValueChange = vi.fn();
    render(<Input aria-label="Name" onValueChange={onValueChange} />);
    await userEvent.type(screen.getByRole("textbox", { name: "Name" }), "Hi");
    expect(onValueChange).toHaveBeenLastCalledWith(
      "Hi",
      expect.objectContaining({ reason: "input-change" }),
    );
  });

  it("can't be edited or focused when disabled", async () => {
    render(<Input aria-label="Name" disabled />);
    const input = screen.getByRole("textbox", { name: "Name" });
    await userEvent.type(input, "Hi");
    expect(input).toHaveValue("");
    await userEvent.tab();
    expect(input).not.toHaveFocus();
  });

  it("merges className", () => {
    render(<Input aria-label="Name" className="max-w-xs" />);
    expect(screen.getByRole("textbox", { name: "Name" })).toHaveClass("border-input", "max-w-xs");
  });
});

describe("InputGroup", () => {
  it("focuses the input when its text is pressed", async () => {
    render(
      <InputGroup>
        <span>https://</span>
        <Input aria-label="Website" />
      </InputGroup>,
    );
    await userEvent.click(screen.getByText("https://"));
    expect(screen.getByRole("textbox", { name: "Website" })).toHaveFocus();
  });

  it("shows the clear button only while there's text", async () => {
    render(
      <InputGroup>
        <Input aria-label="Search" />
        <InputClear aria-label="Clear search" />
      </InputGroup>,
    );
    expect(screen.queryByRole("button", { name: "Clear search" })).not.toBeInTheDocument();
    await userEvent.type(screen.getByRole("textbox", { name: "Search" }), "roop");
    expect(screen.getByRole("button", { name: "Clear search" })).toBeInTheDocument();
  });

  it("clears the input and returns focus to it", async () => {
    const onValueChange = vi.fn();
    render(
      <InputGroup>
        <Input aria-label="Search" defaultValue="roop" onValueChange={onValueChange} />
        <InputClear />
      </InputGroup>,
    );
    const input = screen.getByRole("textbox", { name: "Search" });
    await userEvent.click(screen.getByRole("button", { name: "Clear" }));
    expect(input).toHaveValue("");
    expect(input).toHaveFocus();
    expect(onValueChange).toHaveBeenLastCalledWith(
      "",
      expect.objectContaining({ reason: "clear-press" }),
    );
  });

  it("clears on Escape", async () => {
    render(
      <InputGroup>
        <Input aria-label="Search" defaultValue="roop" />
        <InputClear />
      </InputGroup>,
    );
    const input = screen.getByRole("textbox", { name: "Search" });
    await userEvent.click(input);
    await userEvent.keyboard("{Escape}");
    expect(input).toHaveValue("");
  });
});
