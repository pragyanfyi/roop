import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { Field, FieldDescription, FieldError, FieldLabel } from "./field";
import { Textarea } from "./textarea";

describe("Textarea", () => {
  it("renders a native textarea", () => {
    render(<Textarea aria-label="Bio" placeholder="About you" />);
    const textarea = screen.getByRole("textbox", { name: "Bio" });
    expect(textarea.tagName).toBe("TEXTAREA");
    expect(textarea).toHaveAttribute("placeholder", "About you");
  });

  it("reports typed changes, new lines included", async () => {
    const onValueChange = vi.fn();
    render(<Textarea aria-label="Bio" onValueChange={onValueChange} />);
    const textarea = screen.getByRole("textbox", { name: "Bio" });
    await userEvent.type(textarea, "Hi{Enter}there");
    expect(textarea).toHaveValue("Hi\nthere");
    expect(onValueChange).toHaveBeenLastCalledWith(
      "Hi\nthere",
      expect.objectContaining({ reason: "input-change" }),
    );
  });

  it("starts from defaultValue when uncontrolled", async () => {
    render(<Textarea aria-label="Bio" defaultValue="Hello" />);
    const textarea = screen.getByRole("textbox", { name: "Bio" });
    expect(textarea).toHaveValue("Hello");
    await userEvent.type(textarea, "!");
    expect(textarea).toHaveValue("Hello!");
  });

  it("follows value when controlled", async () => {
    function Controlled() {
      const [value, setValue] = useState("");
      return (
        <>
          <Textarea aria-label="Bio" value={value} onValueChange={(next) => setValue(next)} />
          <output>{value.toUpperCase()}</output>
        </>
      );
    }
    render(<Controlled />);
    await userEvent.type(screen.getByRole("textbox", { name: "Bio" }), "roop");
    expect(screen.getByRole("status")).toHaveTextContent("ROOP");
  });

  it("keeps a controlled value the parent doesn't update", async () => {
    render(<Textarea aria-label="Bio" value="fixed" onValueChange={() => {}} />);
    const textarea = screen.getByRole("textbox", { name: "Bio" });
    await userEvent.type(textarea, "x");
    expect(textarea).toHaveValue("fixed");
  });

  it("can't be edited or focused when disabled", async () => {
    render(<Textarea aria-label="Bio" disabled />);
    const textarea = screen.getByRole("textbox", { name: "Bio" });
    await userEvent.type(textarea, "Hi");
    expect(textarea).toHaveValue("");
    await userEvent.tab();
    expect(textarea).not.toHaveFocus();
    expect(textarea).toHaveClass("disabled:opacity-50");
  });

  it("merges className", () => {
    render(<Textarea aria-label="Bio" className="max-h-40" />);
    expect(screen.getByRole("textbox", { name: "Bio" })).toHaveClass("border-input", "max-h-40");
  });

  it("can be resized by hand unless it auto-resizes", () => {
    const { rerender } = render(<Textarea aria-label="Bio" />);
    const textarea = screen.getByRole("textbox", { name: "Bio" });
    expect(textarea).not.toHaveAttribute("data-auto-resize");
    rerender(<Textarea aria-label="Bio" autoResize />);
    expect(textarea).toHaveAttribute("data-auto-resize");
    expect(textarea).toHaveClass("data-auto-resize:resize-none");
  });

  // jsdom has no layout, so these check that the textarea sizes itself to its content (with
  // CSS `field-sizing`, which jsdom reports support for) rather than measure it growing.
  describe("autoResize", () => {
    it("sizes itself to its content", () => {
      render(<Textarea aria-label="Bio" autoResize />);
      const textarea = screen.getByRole("textbox", { name: "Bio" });
      expect(textarea.style.getPropertyValue("field-sizing")).toBe("content");
    });

    it("stops sizing itself when turned off", () => {
      const { rerender } = render(<Textarea aria-label="Bio" autoResize />);
      const textarea = screen.getByRole("textbox", { name: "Bio" });
      rerender(<Textarea aria-label="Bio" />);
      expect(textarea.style.getPropertyValue("field-sizing")).toBe("");
    });
  });

  describe("submitShortcut", () => {
    it("submits on Enter and adds a line on Shift+Enter", async () => {
      const onSubmit = vi.fn();
      render(<Textarea aria-label="Message" submitShortcut="enter" onSubmit={onSubmit} />);
      const textarea = screen.getByRole("textbox", { name: "Message" });
      await userEvent.type(textarea, "Hi{Shift>}{Enter}{/Shift}there");
      expect(onSubmit).not.toHaveBeenCalled();
      await userEvent.keyboard("{Enter}");
      expect(onSubmit).toHaveBeenCalledWith("Hi\nthere", expect.anything());
      expect(textarea).toHaveValue("Hi\nthere");
    });

    it("submits on Ctrl+Enter and adds a line on Enter", async () => {
      const onSubmit = vi.fn();
      render(<Textarea aria-label="Message" submitShortcut="mod+enter" onSubmit={onSubmit} />);
      const textarea = screen.getByRole("textbox", { name: "Message" });
      await userEvent.type(textarea, "Hi{Enter}");
      expect(onSubmit).not.toHaveBeenCalled();
      await userEvent.keyboard("{Control>}{Enter}{/Control}");
      expect(onSubmit).toHaveBeenCalledWith("Hi\n", expect.anything());
    });

    it("submits its form without onSubmit", async () => {
      const onFormSubmit = vi.fn((event: React.FormEvent) => event.preventDefault());
      render(
        <form onSubmit={onFormSubmit}>
          <Textarea aria-label="Message" submitShortcut="enter" />
        </form>,
      );
      await userEvent.type(screen.getByRole("textbox", { name: "Message" }), "Hi{Enter}");
      expect(onFormSubmit).toHaveBeenCalledOnce();
    });
  });

  describe("in a Field", () => {
    it("is labelled and described by it", () => {
      render(
        <Field>
          <FieldLabel>Bio</FieldLabel>
          <Textarea />
          <FieldDescription>A few lines about you.</FieldDescription>
        </Field>,
      );
      const textarea = screen.getByRole("textbox", { name: "Bio" });
      expect(textarea).toHaveAccessibleDescription("A few lines about you.");
      expect(textarea).not.toHaveAttribute("aria-invalid");
    });

    it("is marked invalid with its field", () => {
      render(
        <Field invalid>
          <FieldLabel>Bio</FieldLabel>
          <Textarea />
          <FieldError>Keep it under 200 characters.</FieldError>
        </Field>,
      );
      const textarea = screen.getByRole("textbox", { name: "Bio" });
      expect(textarea).toHaveAttribute("aria-invalid", "true");
      expect(textarea).toHaveClass("aria-invalid:border-destructive");
      expect(textarea).toHaveAccessibleDescription("Keep it under 200 characters.");
    });

    it("is disabled with its field", async () => {
      render(
        <Field disabled>
          <FieldLabel>Bio</FieldLabel>
          <Textarea defaultValue="Locked" />
        </Field>,
      );
      const textarea = screen.getByRole("textbox", { name: "Bio" });
      expect(textarea).toBeDisabled();
      await userEvent.type(textarea, "!");
      expect(textarea).toHaveValue("Locked");
    });
  });
});
