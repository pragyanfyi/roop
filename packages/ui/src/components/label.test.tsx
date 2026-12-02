import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Input } from "./input";
import { Label } from "./label";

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
      "group-data-disabled:opacity-50",
    );
  });

  it("merges className", () => {
    render(<Label className="mb-2">Name</Label>);
    expect(screen.getByText("Name")).toHaveClass("text-sm", "mb-2");
  });
});
