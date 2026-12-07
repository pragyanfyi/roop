import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Checkbox } from "./checkbox";
import { Field, FieldLabel } from "./field";
import { Input } from "./input";
import { Label } from "./label";
import { Switch } from "./switch";

describe("Label", () => {
  it("renders a native label that names its control by htmlFor", () => {
    render(
      <>
        <Label htmlFor="email">Email</Label>
        <Input id="email" />
      </>,
    );
    expect(screen.getByText("Email").tagName).toBe("LABEL");
    expect(screen.getByRole("textbox", { name: "Email" })).toBeInTheDocument();
  });

  it("names a control it wraps", () => {
    render(
      <Label>
        <input type="checkbox" />
        Accept terms
      </Label>,
    );
    expect(screen.getByRole("checkbox", { name: "Accept terms" })).toBeInTheDocument();
  });

  it("focuses its control when pressed", async () => {
    render(
      <>
        <Label htmlFor="name">Name</Label>
        <Input id="name" />
      </>,
    );
    await userEvent.click(screen.getByText("Name"));
    expect(screen.getByRole("textbox", { name: "Name" })).toHaveFocus();
  });

  it("toggles a checkbox when pressed", async () => {
    render(
      <>
        <input type="checkbox" id="news" />
        <Label htmlFor="news">Newsletter</Label>
      </>,
    );
    const checkbox = screen.getByRole("checkbox", { name: "Newsletter" });
    await userEvent.click(screen.getByText("Newsletter"));
    expect(checkbox).toBeChecked();
    await userEvent.click(screen.getByText("Newsletter"));
    expect(checkbox).not.toBeChecked();
  });

  it("doesn't toggle a disabled control", async () => {
    render(
      <Label>
        <input type="checkbox" disabled />
        Remember me
      </Label>,
    );
    await userEvent.click(screen.getByText("Remember me"));
    expect(screen.getByRole("checkbox", { name: "Remember me" })).not.toBeChecked();
  });

  it("styles itself from its control's disabled state", () => {
    render(<Label>Name</Label>);
    expect(screen.getByText("Name")).toHaveClass(
      "has-disabled:opacity-50",
      "peer-disabled:opacity-50",
      "data-disabled:opacity-50",
      "group-data-disabled:opacity-50",
    );
  });

  it("doesn't dim on its own before a disabled control it names by htmlFor", () => {
    render(
      <div>
        <Label htmlFor="wifi">Wi-Fi</Label>
        <Switch id="wifi" disabled />
      </div>,
    );
    expect(screen.getByText("Wi-Fi")).not.toHaveAttribute("data-disabled");
    expect(screen.getByRole("switch", { name: "Wi-Fi" })).toBeDisabled();
  });

  it("dims with disabled", () => {
    render(
      <div>
        <Label htmlFor="sync" disabled>
          Sync
        </Label>
        <Checkbox id="sync" disabled />
      </div>,
    );
    const label = screen.getByText("Sync");
    expect(label).toHaveAttribute("data-disabled");
    expect(label).toHaveClass("data-disabled:cursor-not-allowed", "data-disabled:opacity-50");
    expect(screen.getByRole("checkbox", { name: "Sync" })).toBeDisabled();
  });

  it("isn't disabled by default", () => {
    render(<Label disabled={false}>Name</Label>);
    expect(screen.getByText("Name")).not.toHaveAttribute("data-disabled");
    render(<Label>Other</Label>);
    expect(screen.getByText("Other")).not.toHaveAttribute("data-disabled");
  });

  it("forwards its ref", () => {
    let node: HTMLLabelElement | null = null;
    render(
      <Label
        ref={(element) => {
          node = element;
        }}
      >
        Name
      </Label>,
    );
    expect(node).toBe(screen.getByText("Name"));
  });

  it("still dims as a FieldLabel in a disabled Field", () => {
    render(
      <Field disabled orientation="horizontal">
        <FieldLabel>Airplane mode</FieldLabel>
        <Switch />
      </Field>,
    );
    expect(screen.getByRole("switch", { name: "Airplane mode" })).toBeDisabled();
    expect(screen.getByText("Airplane mode")).toHaveAttribute("data-disabled");
  });

  it("merges className", () => {
    render(<Label className="mb-2">Name</Label>);
    expect(screen.getByText("Name")).toHaveClass("text-sm", "mb-2");
  });
});
