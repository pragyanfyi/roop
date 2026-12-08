import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Field, FieldDescription, FieldError, FieldLabel } from "./field";
import { PasswordInput } from "./password-input";

// A password field has no role, so tests find it by its label.
const field = (name = "Password") => screen.getByLabelText(name, { selector: "input" });
const toggle = (name = "Show password") => screen.getByRole("button", { name });

describe("PasswordInput", () => {
  it("renders a hidden password field and a toggle that controls it", () => {
    render(<PasswordInput aria-label="Password" placeholder="Your password" />);
    const input = field();
    expect(input).toHaveAttribute("type", "password");
    expect(input).toHaveAttribute("placeholder", "Your password");
    expect(input).toHaveAttribute("autocomplete", "current-password");
    expect(toggle()).toHaveAttribute("aria-pressed", "false");
    expect(toggle()).toHaveAttribute("aria-controls", input.id);
  });

  it("shows and hides the password on click, keeping focus in the field", async () => {
    const onVisibleChange = vi.fn();
    render(<PasswordInput aria-label="Password" onVisibleChange={onVisibleChange} />);
    const input = field();
    await userEvent.type(input, "hunter2");
    await userEvent.click(toggle());
    expect(input).toHaveAttribute("type", "text");
    expect(toggle()).toHaveAttribute("aria-pressed", "true");
    expect(input).toHaveFocus();
    expect(onVisibleChange).toHaveBeenLastCalledWith(
      true,
      expect.objectContaining({ reason: "toggle-press" }),
    );
    await userEvent.click(toggle());
    expect(input).toHaveAttribute("type", "password");
    expect(input).toHaveValue("hunter2");
  });

  it("toggles from the keyboard, keeping focus on the toggle", async () => {
    render(<PasswordInput aria-label="Password" />);
    await userEvent.tab();
    expect(field()).toHaveFocus();
    await userEvent.tab();
    expect(toggle()).toHaveFocus();
    await userEvent.keyboard(" ");
    expect(field()).toHaveAttribute("type", "text");
    await userEvent.keyboard("{Enter}");
    expect(field()).toHaveAttribute("type", "password");
    expect(toggle()).toHaveFocus();
  });

  it("starts shown with defaultVisible and keeps the toggle's name", () => {
    render(<PasswordInput aria-label="Password" defaultVisible toggleLabel="Show PIN" />);
    expect(field()).toHaveAttribute("type", "text");
    expect(toggle("Show PIN")).toHaveAttribute("aria-pressed", "true");
  });

  it("reports typed changes", async () => {
    const onValueChange = vi.fn();
    render(<PasswordInput aria-label="Password" onValueChange={onValueChange} />);
    await userEvent.type(field(), "Hi");
    expect(onValueChange).toHaveBeenLastCalledWith(
      "Hi",
      expect.objectContaining({ reason: "input-change" }),
    );
  });

  it("disables the field and the toggle", async () => {
    render(<PasswordInput aria-label="Password" disabled />);
    expect(field()).toBeDisabled();
    expect(toggle()).toBeDisabled();
    await userEvent.tab();
    expect(field()).not.toHaveFocus();
  });

  it("puts className on the outer box", () => {
    const { container } = render(<PasswordInput aria-label="Password" className="max-w-xs" />);
    expect(container.firstElementChild).toHaveClass("border-input", "max-w-xs");
  });

  it("joins a Field", () => {
    render(
      <Field invalid name="password">
        <FieldLabel>Password</FieldLabel>
        <PasswordInput />
        <FieldDescription>At least 12 characters.</FieldDescription>
        <FieldError>Too short.</FieldError>
      </Field>,
    );
    const input = field();
    expect(input).toHaveAttribute("name", "password");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAccessibleDescription(expect.stringContaining("At least 12 characters."));
  });

  it("follows a disabled Field", () => {
    render(
      <Field disabled>
        <FieldLabel>Password</FieldLabel>
        <PasswordInput />
      </Field>,
    );
    expect(field()).toBeDisabled();
    expect(toggle()).toBeDisabled();
  });
});
