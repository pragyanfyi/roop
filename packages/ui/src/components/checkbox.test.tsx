import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { checkPattern } from "@ui-sdk/core/testing";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { Checkbox, CheckboxGroup } from "./checkbox";
import { Field, FieldDescription, FieldError, FieldLabel, FieldLegend, FieldSet } from "./field";
import { Label } from "./label";

describe("Checkbox", () => {
  it("follows the checkbox pattern", async () => {
    render(<Checkbox aria-label="Accept" />);
    await checkPattern(screen.getByRole("checkbox", { name: "Accept" }), "checkbox");
  });

  it("toggles when clicked", async () => {
    const onCheckedChange = vi.fn();
    render(<Checkbox aria-label="Accept" onCheckedChange={onCheckedChange} />);
    const checkbox = screen.getByRole("checkbox", { name: "Accept" });
    expect(checkbox).toHaveAttribute("aria-checked", "false");
    await userEvent.click(checkbox);
    expect(checkbox).toHaveAttribute("aria-checked", "true");
    expect(checkbox).toHaveAttribute("data-checked");
    expect(onCheckedChange).toHaveBeenLastCalledWith(
      true,
      expect.objectContaining({ reason: "press" }),
    );
    await userEvent.click(checkbox);
    expect(checkbox).toHaveAttribute("aria-checked", "false");
  });

  it("toggles with Space", async () => {
    render(<Checkbox aria-label="Accept" />);
    const checkbox = screen.getByRole("checkbox", { name: "Accept" });
    await userEvent.tab();
    expect(checkbox).toHaveFocus();
    await userEvent.keyboard(" ");
    expect(checkbox).toHaveAttribute("aria-checked", "true");
    await userEvent.keyboard(" ");
    expect(checkbox).toHaveAttribute("aria-checked", "false");
  });

  it("starts from defaultChecked when uncontrolled", async () => {
    render(<Checkbox aria-label="Accept" defaultChecked />);
    const checkbox = screen.getByRole("checkbox", { name: "Accept" });
    expect(checkbox).toHaveAttribute("aria-checked", "true");
    await userEvent.click(checkbox);
    expect(checkbox).toHaveAttribute("aria-checked", "false");
  });

  it("follows checked when controlled", async () => {
    function Controlled() {
      const [checked, setChecked] = useState(false);
      return (
        <>
          <Checkbox
            aria-label="Accept"
            checked={checked}
            onCheckedChange={(next) => setChecked(next === true)}
          />
          <output>{checked ? "yes" : "no"}</output>
        </>
      );
    }
    render(<Controlled />);
    await userEvent.click(screen.getByRole("checkbox", { name: "Accept" }));
    expect(screen.getByRole("status")).toHaveTextContent("yes");
  });

  it("keeps a controlled value the parent doesn't update", async () => {
    render(<Checkbox aria-label="Accept" checked={false} onCheckedChange={() => {}} />);
    const checkbox = screen.getByRole("checkbox", { name: "Accept" });
    await userEvent.click(checkbox);
    expect(checkbox).toHaveAttribute("aria-checked", "false");
  });

  it("shows a dash while indeterminate, and a press checks it", async () => {
    render(<Checkbox aria-label="Select all" defaultChecked="indeterminate" />);
    const checkbox = screen.getByRole("checkbox", { name: "Select all" });
    expect(checkbox).toHaveAttribute("aria-checked", "mixed");
    expect(checkbox).toHaveAttribute("data-indeterminate");
    expect(checkbox).toHaveClass("data-indeterminate:bg-primary");
    await userEvent.click(checkbox);
    expect(checkbox).toHaveAttribute("aria-checked", "true");
  });

  it("shows its indicator only while checked or indeterminate", async () => {
    render(<Checkbox aria-label="Accept" />);
    const checkbox = screen.getByRole("checkbox", { name: "Accept" });
    expect(checkbox.querySelector("svg")).toBeNull();
    await userEvent.click(checkbox);
    expect(checkbox.querySelectorAll("svg")).toHaveLength(2);
  });

  it("can't be toggled or focused when disabled", async () => {
    render(<Checkbox aria-label="Accept" disabled />);
    const checkbox = screen.getByRole("checkbox", { name: "Accept" });
    await userEvent.click(checkbox);
    expect(checkbox).toHaveAttribute("aria-checked", "false");
    await userEvent.tab();
    expect(checkbox).not.toHaveFocus();
    expect(checkbox).toHaveAttribute("data-disabled");
    expect(checkbox).toHaveClass("data-disabled:opacity-50");
  });

  it("submits its value under its name while checked", async () => {
    let data: FormData | undefined;
    render(
      <form
        onSubmit={(event) => {
          event.preventDefault();
          data = new FormData(event.currentTarget);
        }}
      >
        <Checkbox aria-label="Subscribe" name="subscribe" value="weekly" />
        <button type="submit">Send</button>
      </form>,
    );
    const send = screen.getByRole("button", { name: "Send" });
    await userEvent.click(send);
    expect(data?.has("subscribe")).toBe(false);
    await userEvent.click(screen.getByRole("checkbox", { name: "Subscribe" }));
    await userEvent.click(send);
    expect(data?.get("subscribe")).toBe("weekly");
  });

  it("merges className", () => {
    render(<Checkbox aria-label="Accept" className="mt-1" />);
    expect(screen.getByRole("checkbox", { name: "Accept" })).toHaveClass("border-input", "mt-1");
  });

  describe("with a Label", () => {
    it("is named and toggled by a Label pointing at it", async () => {
      render(
        <div>
          <Checkbox id="terms" />
          <Label htmlFor="terms">Accept terms</Label>
        </div>,
      );
      const checkbox = screen.getByRole("checkbox", { name: "Accept terms" });
      await userEvent.click(screen.getByText("Accept terms"));
      expect(checkbox).toHaveAttribute("aria-checked", "true");
      await userEvent.click(screen.getByText("Accept terms"));
      expect(checkbox).toHaveAttribute("aria-checked", "false");
    });

    it("is named and toggled by a Label wrapping it", async () => {
      render(
        <Label>
          <Checkbox />
          Remember me
        </Label>,
      );
      const checkbox = screen.getByRole("checkbox", { name: "Remember me" });
      await userEvent.click(screen.getByText("Remember me"));
      expect(checkbox).toHaveAttribute("aria-checked", "true");
    });
  });

  describe("in a Field", () => {
    it("is labelled and described by it, and toggled by its label", async () => {
      render(
        <Field orientation="horizontal">
          <Checkbox />
          <FieldLabel>Email me updates</FieldLabel>
          <FieldDescription>About once a month.</FieldDescription>
        </Field>,
      );
      const checkbox = screen.getByRole("checkbox", { name: "Email me updates" });
      expect(checkbox).toHaveAccessibleDescription("About once a month.");
      expect(checkbox).not.toHaveAttribute("aria-invalid");
      await userEvent.click(screen.getByText("Email me updates"));
      expect(checkbox).toHaveAttribute("aria-checked", "true");
    });

    it("is marked invalid with its field", () => {
      render(
        <Field invalid orientation="horizontal">
          <Checkbox />
          <FieldLabel>Accept terms</FieldLabel>
          <FieldError>You must accept the terms.</FieldError>
        </Field>,
      );
      const checkbox = screen.getByRole("checkbox", { name: "Accept terms" });
      expect(checkbox).toHaveAttribute("aria-invalid", "true");
      expect(checkbox).toHaveClass(
        "aria-invalid:border-destructive",
        "aria-invalid:data-checked:border-destructive",
      );
      expect(checkbox).toHaveAccessibleDescription("You must accept the terms.");
    });

    it("is disabled with its field", async () => {
      render(
        <Field disabled orientation="horizontal">
          <Checkbox />
          <FieldLabel>Accept terms</FieldLabel>
        </Field>,
      );
      const checkbox = screen.getByRole("checkbox", { name: "Accept terms" });
      expect(checkbox).toHaveAttribute("data-disabled");
      await userEvent.click(checkbox);
      expect(checkbox).toHaveAttribute("aria-checked", "false");
    });

    it("submits under the field's name", async () => {
      let data: FormData | undefined;
      render(
        <form
          onSubmit={(event) => {
            event.preventDefault();
            data = new FormData(event.currentTarget);
          }}
        >
          <Field name="terms" orientation="horizontal">
            <Checkbox defaultChecked />
            <FieldLabel>Accept terms</FieldLabel>
          </Field>
          <button type="submit">Send</button>
        </form>,
      );
      await userEvent.click(screen.getByRole("button", { name: "Send" }));
      expect(data?.get("terms")).toBe("on");
    });
  });
});

describe("CheckboxGroup", () => {
  function Toppings(props: React.ComponentProps<typeof CheckboxGroup>) {
    return (
      <CheckboxGroup aria-label="Toppings" {...props}>
        <Label>
          <Checkbox value="cheese" />
          Cheese
        </Label>
        <Label>
          <Checkbox value="olives" />
          Olives
        </Label>
      </CheckboxGroup>
    );
  }

  it("checks values and reports them", async () => {
    const onValueChange = vi.fn();
    render(<Toppings defaultValue={["cheese"]} onValueChange={onValueChange} />);
    expect(screen.getByRole("checkbox", { name: "Cheese" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
    await userEvent.click(screen.getByRole("checkbox", { name: "Olives" }));
    expect(onValueChange).toHaveBeenLastCalledWith(["cheese", "olives"], expect.anything());
    await userEvent.click(screen.getByRole("checkbox", { name: "Cheese" }));
    expect(onValueChange).toHaveBeenLastCalledWith(["olives"], expect.anything());
  });

  it("follows value when controlled", async () => {
    function Controlled() {
      const [value, setValue] = useState<string[]>([]);
      return (
        <>
          <Toppings value={value} onValueChange={setValue} />
          <output>{value.join(",")}</output>
        </>
      );
    }
    render(<Controlled />);
    await userEvent.click(screen.getByRole("checkbox", { name: "Olives" }));
    expect(screen.getByRole("status")).toHaveTextContent("olives");
  });

  it("submits every checked value under its name", async () => {
    let data: FormData | undefined;
    render(
      <form
        onSubmit={(event) => {
          event.preventDefault();
          data = new FormData(event.currentTarget);
        }}
      >
        <Toppings name="toppings" defaultValue={["cheese", "olives"]} />
        <button type="submit">Send</button>
      </form>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Send" }));
    expect(data?.getAll("toppings")).toEqual(["cheese", "olives"]);
  });

  it("disables every checkbox", () => {
    render(<Toppings disabled />);
    for (const checkbox of screen.getAllByRole("checkbox")) {
      expect(checkbox).toHaveAttribute("data-disabled");
    }
  });

  it("is disabled with a FieldSet", () => {
    render(
      <FieldSet disabled>
        <FieldLegend variant="label">Toppings</FieldLegend>
        <Toppings aria-label={undefined} />
      </FieldSet>,
    );
    for (const checkbox of screen.getAllByRole("checkbox")) {
      expect(checkbox).toHaveAttribute("data-disabled");
    }
  });

  it("is marked invalid by a field around the group, and its checkboxes turn destructive", () => {
    render(
      <FieldSet>
        <FieldLegend variant="label">Toppings</FieldLegend>
        <Field invalid>
          <Toppings aria-label={undefined} defaultValue={["cheese"]} />
          <FieldError>Pick at least two toppings.</FieldError>
        </Field>
      </FieldSet>,
    );
    const [fieldSet, group] = screen.getAllByRole("group", { name: "Toppings" });
    expect(fieldSet).toHaveAttribute("data-slot", "field-set");
    expect(group).toHaveAttribute("data-slot", "checkbox-group");
    expect(group).toHaveAttribute("aria-invalid", "true");
    expect(group).toHaveAttribute("data-invalid");
    expect(group).toHaveAccessibleDescription("Pick at least two toppings.");
    for (const checkbox of screen.getAllByRole("checkbox")) {
      expect(checkbox).not.toHaveAttribute("aria-invalid");
      expect(checkbox).toHaveClass(
        "in-aria-invalid:border-destructive",
        "in-aria-invalid:data-checked:border-destructive",
        "in-aria-invalid:data-indeterminate:border-destructive",
      );
    }
  });

  it("is named by a FieldSet's legend and described by its description", async () => {
    render(
      <FieldSet>
        <FieldLegend variant="label">Toppings</FieldLegend>
        <FieldDescription>Pick as many as you like.</FieldDescription>
        <Toppings aria-label={undefined} />
      </FieldSet>,
    );
    const [set, group] = screen.getAllByRole("group", { name: "Toppings" });
    expect(set).toHaveAttribute("data-slot", "field-set");
    expect(group).toHaveAttribute("data-slot", "checkbox-group");
    expect(set).toContainElement(group ?? null);
    expect(group).toHaveAccessibleDescription("Pick as many as you like.");
  });

  it("keeps its own aria-label over a FieldSet's legend", () => {
    render(
      <FieldSet>
        <FieldLegend>Pizza</FieldLegend>
        <FieldDescription>Pick as many as you like.</FieldDescription>
        <Toppings />
      </FieldSet>,
    );
    const group = screen.getByRole("group", { name: "Toppings" });
    expect(group).not.toHaveAttribute("aria-labelledby");
    expect(group).toHaveAccessibleDescription("Pick as many as you like.");
  });

  it("isn't named or described outside a FieldSet", () => {
    render(<Toppings />);
    const group = screen.getByRole("group", { name: "Toppings" });
    expect(group).not.toHaveAttribute("aria-labelledby");
    expect(group).not.toHaveAttribute("aria-describedby");
  });

  it("stacks its checkboxes and merges className", () => {
    render(<Toppings className="gap-2" />);
    expect(screen.getByRole("group", { name: "Toppings" })).toHaveClass("flex-col", "gap-2");
  });
});
