import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { settle } from "@ui-sdk/core/testing";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { Field, FieldDescription, FieldError, FieldLabel } from "./field";
import { OtpInput, OtpInputGroup, OtpInputSeparator, OtpInputSlot } from "./otp-input";

type CodeProps = Omit<React.ComponentProps<typeof OtpInput>, "children">;

function Code(props: CodeProps) {
  return (
    <OtpInput maxLength={6} {...props}>
      <OtpInputGroup>
        <OtpInputSlot index={0} />
        <OtpInputSlot index={1} />
        <OtpInputSlot index={2} />
      </OtpInputGroup>
      <OtpInputSeparator />
      <OtpInputGroup>
        <OtpInputSlot index={3} />
        <OtpInputSlot index={4} />
        <OtpInputSlot index={5} />
      </OtpInputGroup>
    </OtpInput>
  );
}

const slots = (container: HTMLElement) =>
  Array.from(container.querySelectorAll<HTMLElement>("[data-slot=otp-input-slot]"));

const shown = (container: HTMLElement) => slots(container).map((slot) => slot.textContent);

describe("OtpInput", () => {
  it("is one textbox for the whole code, with the slots hidden from screen readers", () => {
    const { container } = render(<Code aria-label="Code" />);
    const input = screen.getByRole("textbox", { name: "Code" });
    expect(input.tagName).toBe("INPUT");
    expect(input).toHaveAttribute("autocomplete", "one-time-code");
    expect(input).toHaveAttribute("inputmode", "numeric");
    expect(input).toHaveAttribute("maxlength", "6");
    expect(screen.getAllByRole("textbox")).toHaveLength(1);
    expect(slots(container)).toHaveLength(6);
    for (const part of container.querySelectorAll(
      "[data-slot=otp-input-group], [data-slot=otp-input-separator]",
    )) {
      expect(part).toHaveAttribute("aria-hidden", "true");
    }
  });

  it("fills the slots in order as you type, and reports the code", async () => {
    const onValueChange = vi.fn();
    const onValueCommit = vi.fn();
    const { container } = render(
      <Code aria-label="Code" onValueChange={onValueChange} onValueCommit={onValueCommit} />,
    );
    const input = screen.getByRole("textbox", { name: "Code" });
    await userEvent.type(input, "123");
    expect(shown(container)).toEqual(["1", "2", "3", "", "", ""]);
    expect(onValueChange).toHaveBeenLastCalledWith(
      "123",
      expect.objectContaining({ reason: "input-change" }),
    );
    expect(onValueCommit).not.toHaveBeenCalled();
    await userEvent.type(input, "456");
    expect(input).toHaveValue("123456");
    expect(onValueCommit).toHaveBeenCalledWith("123456", expect.anything());
  });

  it("ignores characters outside its pattern", async () => {
    render(<Code aria-label="Code" />);
    const input = screen.getByRole("textbox", { name: "Code" });
    await userEvent.type(input, "1a2-b3");
    expect(input).toHaveValue("123");
  });

  it("takes a pasted code, dropping the dash", async () => {
    const onValueChange = vi.fn();
    const { container } = render(<Code aria-label="Code" onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole("textbox", { name: "Code" }));
    await userEvent.paste("123-456");
    expect(shown(container)).toEqual(["1", "2", "3", "4", "5", "6"]);
    expect(onValueChange).toHaveBeenLastCalledWith(
      "123456",
      expect.objectContaining({ reason: "paste" }),
    );
  });

  it("deletes back across slots", async () => {
    const { container } = render(<Code aria-label="Code" defaultValue="1234" />);
    const input = screen.getByRole("textbox", { name: "Code" });
    await userEvent.click(input);
    await userEvent.keyboard("{End}{Backspace}{Backspace}");
    expect(input).toHaveValue("12");
    expect(shown(container)).toEqual(["1", "2", "", "", "", ""]);
  });

  it("marks the slot typing goes to, with a caret while it's empty", async () => {
    const { container } = render(<Code aria-label="Code" defaultValue="12" />);
    expect(container.querySelector("[data-active]")).toBeNull();
    await userEvent.click(screen.getByRole("textbox", { name: "Code" }));
    await userEvent.keyboard("{End}");
    await act(settle);
    const [, , third] = slots(container);
    expect(third).toHaveAttribute("data-active");
    expect(third).toHaveAttribute("data-fake-caret");
    expect(third).toHaveClass("data-active:ring-3", "data-active:ring-ring/50");
  });

  it("moves the active slot with the arrow keys", async () => {
    const { container } = render(<Code aria-label="Code" defaultValue="123" />);
    await userEvent.click(screen.getByRole("textbox", { name: "Code" }));
    await userEvent.keyboard("{End}{ArrowLeft}");
    await act(settle);
    const active = container.querySelector("[data-active]");
    expect(active).toHaveTextContent("3");
    expect(active).not.toHaveAttribute("data-fake-caret");
  });

  it("follows value when controlled", async () => {
    function Controlled() {
      const [value, setValue] = useState("");
      return (
        <>
          <Code aria-label="Code" value={value} onValueChange={(next) => setValue(next)} />
          <output>{value}</output>
        </>
      );
    }
    render(<Controlled />);
    await userEvent.type(screen.getByRole("textbox", { name: "Code" }), "42");
    expect(screen.getByRole("status")).toHaveTextContent("42");
  });

  it("submits the code with its form", async () => {
    const onSubmit = vi.fn((event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      return new FormData(event.currentTarget).get("code");
    });
    render(
      <form onSubmit={onSubmit}>
        <Code aria-label="Code" name="code" />
        <button type="submit">Verify</button>
      </form>,
    );
    await userEvent.type(screen.getByRole("textbox", { name: "Code" }), "123456");
    await userEvent.click(screen.getByRole("button", { name: "Verify" }));
    expect(onSubmit).toHaveReturnedWith("123456");
  });

  it("can't be edited or focused when disabled", async () => {
    const { container } = render(<Code aria-label="Code" disabled defaultValue="12" />);
    const input = screen.getByRole("textbox", { name: "Code" });
    expect(input).toBeDisabled();
    await userEvent.type(input, "3");
    expect(input).toHaveValue("12");
    await userEvent.tab();
    expect(input).not.toHaveFocus();
    const root = container.querySelector("[data-slot=otp-input]");
    expect(root).toHaveAttribute("data-disabled");
    expect(root).toHaveClass("data-disabled:opacity-50");
  });

  it("shares Input's border, radius and invalid styles", () => {
    const { container } = render(<Code aria-label="Code" aria-invalid />);
    expect(screen.getByRole("textbox", { name: "Code" })).toHaveAttribute("aria-invalid", "true");
    const [first] = slots(container);
    expect(first).toHaveClass(
      "size-9",
      "border-input",
      "first:rounded-l-lg",
      "group-has-[input[aria-invalid=true]]/otp-input:border-destructive",
    );
  });

  it("merges className on every part", () => {
    const { container } = render(
      <OtpInput aria-label="Code" maxLength={2} className="mx-auto">
        <OtpInputGroup className="gap-1">
          <OtpInputSlot index={0} className="rounded-md" />
        </OtpInputGroup>
        <OtpInputSeparator className="px-1" />
      </OtpInput>,
    );
    expect(container.querySelector("[data-slot=otp-input]")).toHaveClass("flex", "mx-auto");
    expect(container.querySelector("[data-slot=otp-input-group]")).toHaveClass("flex", "gap-1");
    expect(container.querySelector("[data-slot=otp-input-slot]")).toHaveClass(
      "size-9",
      "rounded-md",
    );
    expect(container.querySelector("[data-slot=otp-input-separator]")).toHaveClass(
      "text-muted-foreground",
      "px-1",
    );
  });

  describe("in a Field", () => {
    it("is labelled and described by it", () => {
      render(
        <Field>
          <FieldLabel>Verification code</FieldLabel>
          <Code />
          <FieldDescription>We sent it to your phone.</FieldDescription>
        </Field>,
      );
      const input = screen.getByRole("textbox", { name: "Verification code" });
      expect(input).toHaveAccessibleDescription("We sent it to your phone.");
      expect(input).not.toHaveAttribute("aria-invalid");
    });

    it("focuses the code when its label is pressed", async () => {
      render(
        <Field>
          <FieldLabel>Verification code</FieldLabel>
          <Code />
        </Field>,
      );
      await userEvent.click(screen.getByText("Verification code"));
      expect(screen.getByRole("textbox", { name: "Verification code" })).toHaveFocus();
    });

    it("is marked invalid with its field", () => {
      render(
        <Field invalid>
          <FieldLabel>Verification code</FieldLabel>
          <Code />
          <FieldError>That code has expired.</FieldError>
        </Field>,
      );
      const input = screen.getByRole("textbox", { name: "Verification code" });
      expect(input).toHaveAttribute("aria-invalid", "true");
      expect(input).toHaveAccessibleDescription("That code has expired.");
    });

    it("is disabled with its field", async () => {
      const { container } = render(
        <Field disabled>
          <FieldLabel>Verification code</FieldLabel>
          <Code defaultValue="12" />
        </Field>,
      );
      const input = screen.getByRole("textbox", { name: "Verification code" });
      expect(input).toBeDisabled();
      await userEvent.type(input, "3");
      expect(input).toHaveValue("12");
      expect(container.querySelector("[data-slot=otp-input]")).toHaveAttribute("data-disabled");
    });
  });
});
