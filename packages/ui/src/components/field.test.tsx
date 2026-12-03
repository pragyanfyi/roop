import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { settle } from "@ui-sdk/core/testing";
import { describe, expect, it } from "vitest";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "./field";
import { Input } from "./input";

describe("Field", () => {
  it("names and describes its control", () => {
    render(
      <Field>
        <FieldLabel>Email</FieldLabel>
        <Input />
        <FieldDescription>We never share it.</FieldDescription>
      </Field>,
    );
    const input = screen.getByRole("textbox", { name: "Email" });
    expect(input).toHaveAccessibleDescription("We never share it.");
    expect(input).not.toHaveAttribute("aria-invalid");
  });

  it("renders its label as a roop Label that focuses the control", async () => {
    render(
      <Field>
        <FieldLabel>Name</FieldLabel>
        <Input />
      </Field>,
    );
    const label = screen.getByText("Name");
    expect(label.tagName).toBe("LABEL");
    expect(label).toHaveClass("text-sm", "font-medium", "group-data-disabled:opacity-50");
    await userEvent.click(label);
    expect(screen.getByRole("textbox", { name: "Name" })).toHaveFocus();
  });

  it("hides its error until the field is invalid", () => {
    render(
      <Field>
        <FieldLabel>Email</FieldLabel>
        <Input />
        <FieldError>Enter an email.</FieldError>
      </Field>,
    );
    expect(screen.queryByText("Enter an email.")).not.toBeInTheDocument();
  });

  it("shows its error and marks the control invalid", () => {
    render(
      <Field invalid>
        <FieldLabel>Email</FieldLabel>
        <Input />
        <FieldDescription>Your work email.</FieldDescription>
        <FieldError>Enter an email.</FieldError>
      </Field>,
    );
    const input = screen.getByRole("textbox", { name: "Email" });
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveClass("aria-invalid:border-destructive");
    expect(input).toHaveAccessibleDescription("Your work email. Enter an email.");
    expect(screen.getByText("Enter an email.")).toHaveClass("text-destructive");
    expect(screen.getByText("Email")).toHaveClass("group-data-invalid:text-destructive");
  });

  it("disables its control and marks every part", async () => {
    render(
      <Field disabled>
        <FieldLabel>Name</FieldLabel>
        <Input />
        <FieldDescription>Locked.</FieldDescription>
      </Field>,
    );
    const input = screen.getByRole("textbox", { name: "Name" });
    expect(input).toBeDisabled();
    expect(input.closest("[data-slot=field]")).toHaveAttribute("data-disabled");
    expect(input.closest("[data-slot=field]")).toHaveClass("group");
    expect(screen.getByText("Locked.")).toHaveAttribute("data-disabled");
    await userEvent.type(input, "Hi");
    expect(input).toHaveValue("");
  });

  it("merges className", () => {
    render(
      <Field className="max-w-sm">
        <FieldLabel className="mb-1">Name</FieldLabel>
        <Input />
      </Field>,
    );
    expect(screen.getByText("Name")).toHaveClass("w-fit", "mb-1");
    expect(screen.getByText("Name").parentElement).toHaveClass("flex-col", "max-w-sm");
  });

  it("stacks vertically by default", () => {
    render(
      <Field>
        <FieldLabel>Name</FieldLabel>
        <Input />
      </Field>,
    );
    expect(screen.getByText("Name").parentElement).toHaveAttribute("data-orientation", "vertical");
  });

  it("puts its label beside the control and its description below when horizontal", () => {
    render(
      <Field orientation="horizontal" invalid>
        <Input />
        <FieldLabel>Name</FieldLabel>
        <FieldDescription>Your full name.</FieldDescription>
        <FieldError>Enter a name.</FieldError>
      </Field>,
    );
    const field = screen.getByText("Name").parentElement;
    expect(field).toHaveAttribute("data-orientation", "horizontal");
    // A grid whose first column fits the control, so the text lines up beside any control width.
    expect(field).toHaveClass(
      "data-[orientation=horizontal]:grid",
      "data-[orientation=horizontal]:items-center",
      "data-[orientation=horizontal]:justify-start",
      "data-[orientation=horizontal]:*:col-start-2",
      "data-[orientation=horizontal]:*:first:col-start-1",
    );
    expect(screen.getByText("Your full name.")).not.toHaveClass("pl-6");
    expect(screen.getByRole("textbox", { name: "Name" })).toHaveAccessibleDescription(
      "Your full name. Enter a name.",
    );
  });

  it("ends the row with the control when the label comes first", () => {
    render(
      <Field orientation="horizontal">
        <FieldLabel>Name</FieldLabel>
        <Input />
        <FieldDescription>Your full name.</FieldDescription>
      </Field>,
    );
    const field = screen.getByText("Name").parentElement;
    expect(field).toHaveClass(
      "data-[orientation=horizontal]:has-[>[data-slot=label]:first-child]:justify-between",
      "data-[orientation=horizontal]:has-[>[data-slot=label]:first-child]:*:col-start-1",
    );
    expect(screen.getByRole("textbox", { name: "Name" })).toHaveAccessibleDescription(
      "Your full name.",
    );
  });
});

describe("FieldSet", () => {
  it("is a group named by its legend and described by its description", async () => {
    render(
      <FieldSet>
        <FieldLegend>Address</FieldLegend>
        <FieldDescription>Where we ship your order.</FieldDescription>
        <FieldGroup>
          <Field>
            <FieldLabel>Street</FieldLabel>
            <Input />
          </Field>
          <Field>
            <FieldLabel>City</FieldLabel>
            <Input />
          </Field>
        </FieldGroup>
      </FieldSet>,
    );
    // The legend and description register with the set a microtask after they mount.
    await act(settle);
    const group = screen.getByRole("group", { name: "Address" });
    expect(group.tagName).toBe("FIELDSET");
    expect(group).toHaveAccessibleDescription("Where we ship your order.");
    expect(screen.getByRole("textbox", { name: "Street" })).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "City" })).toBeInTheDocument();
  });

  it("disables every field inside it", () => {
    render(
      <FieldSet disabled>
        <FieldLegend>Account</FieldLegend>
        <Field>
          <FieldLabel>Username</FieldLabel>
          <Input />
        </Field>
      </FieldSet>,
    );
    expect(screen.getByRole("textbox", { name: "Username" })).toBeDisabled();
    expect(screen.getByText("Username").parentElement).toHaveAttribute("data-disabled");
    expect(screen.getByText("Account")).toHaveAttribute("data-disabled");
  });

  it("sizes its legend by variant", () => {
    render(
      <>
        <FieldSet>
          <FieldLegend>Section</FieldLegend>
        </FieldSet>
        <FieldSet>
          <FieldLegend variant="label">Options</FieldLegend>
        </FieldSet>
      </>,
    );
    expect(screen.getByText("Section")).toHaveAttribute("data-variant", "legend");
    expect(screen.getByText("Options")).toHaveAttribute("data-variant", "label");
  });
});

describe("FieldGroup", () => {
  it("stacks fields without a role", () => {
    const { container } = render(
      <FieldGroup>
        <Field>
          <FieldLabel>Name</FieldLabel>
          <Input />
        </Field>
      </FieldGroup>,
    );
    const group = container.firstElementChild;
    expect(group).toHaveAttribute("data-slot", "field-group");
    expect(group).not.toHaveAttribute("role");
    expect(group).toHaveClass("flex-col");
  });
});
