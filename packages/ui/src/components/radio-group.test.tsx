import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { checkPattern } from "@ui-sdk/core/testing";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { Field, FieldDescription, FieldError, FieldLabel, FieldLegend, FieldSet } from "./field";
import { Label } from "./label";
import { RadioGroup, RadioGroupItem } from "./radio-group";

function Plans(props: React.ComponentProps<typeof RadioGroup>) {
  return (
    <RadioGroup aria-label="Plan" {...props}>
      <Label>
        <RadioGroupItem value="free" />
        Free
      </Label>
      <Label>
        <RadioGroupItem value="pro" />
        Pro
      </Label>
      <Label>
        <RadioGroupItem value="team" />
        Team
      </Label>
    </RadioGroup>
  );
}

const radio = (name: string) => screen.getByRole("radio", { name });

describe("RadioGroup", () => {
  it("follows the radio group pattern", async () => {
    render(<Plans />);
    await checkPattern(screen.getByRole("radiogroup", { name: "Plan" }), "radio-group");
  });

  it("checks the radio that's clicked, and only that one", async () => {
    const onValueChange = vi.fn();
    render(<Plans onValueChange={onValueChange} />);
    expect(radio("Free")).toHaveAttribute("aria-checked", "false");
    await userEvent.click(radio("Pro"));
    expect(radio("Pro")).toHaveAttribute("aria-checked", "true");
    expect(radio("Pro")).toHaveAttribute("data-checked");
    expect(onValueChange).toHaveBeenLastCalledWith(
      "pro",
      expect.objectContaining({ reason: "item-press" }),
    );
    await userEvent.click(radio("Team"));
    expect(radio("Team")).toHaveAttribute("aria-checked", "true");
    expect(radio("Pro")).toHaveAttribute("aria-checked", "false");
  });

  it("is one tab stop, on the checked radio", async () => {
    render(
      <>
        <Plans defaultValue="pro" />
        <button type="button">After</button>
      </>,
    );
    await userEvent.tab();
    expect(radio("Pro")).toHaveFocus();
    await userEvent.tab();
    expect(screen.getByRole("button", { name: "After" })).toHaveFocus();
    await userEvent.tab({ shift: true });
    expect(radio("Pro")).toHaveFocus();
  });

  it("moves focus and checks with arrow keys, wrapping at the ends", async () => {
    render(<Plans defaultValue="free" />);
    await userEvent.tab();
    expect(radio("Free")).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    expect(radio("Pro")).toHaveFocus();
    expect(radio("Pro")).toHaveAttribute("aria-checked", "true");
    await userEvent.keyboard("{ArrowRight}");
    expect(radio("Team")).toHaveAttribute("aria-checked", "true");
    await userEvent.keyboard("{ArrowDown}");
    expect(radio("Free")).toHaveFocus();
    expect(radio("Free")).toHaveAttribute("aria-checked", "true");
    await userEvent.keyboard("{ArrowUp}");
    expect(radio("Team")).toHaveFocus();
  });

  it("stops at the ends when loop is false", async () => {
    render(<Plans defaultValue="team" loop={false} />);
    await userEvent.tab();
    await userEvent.keyboard("{ArrowDown}");
    expect(radio("Team")).toHaveFocus();
    expect(radio("Team")).toHaveAttribute("aria-checked", "true");
  });

  it("follows value when controlled", async () => {
    function Controlled() {
      const [value, setValue] = useState<string | null>("free");
      return (
        <>
          <Plans value={value} onValueChange={setValue} />
          <output>{value}</output>
        </>
      );
    }
    render(<Controlled />);
    await userEvent.click(radio("Team"));
    expect(screen.getByRole("status")).toHaveTextContent("team");
    expect(radio("Team")).toHaveAttribute("aria-checked", "true");
  });

  it("keeps a controlled value the parent doesn't update", async () => {
    render(<Plans value="free" onValueChange={() => {}} />);
    await userEvent.click(radio("Pro"));
    expect(radio("Free")).toHaveAttribute("aria-checked", "true");
    expect(radio("Pro")).toHaveAttribute("aria-checked", "false");
  });

  it("shows its dot only while checked", async () => {
    render(<Plans />);
    const indicator = "[data-slot=radio-indicator]";
    expect(radio("Free").querySelector(indicator)).toBeNull();
    await userEvent.click(radio("Free"));
    expect(radio("Free").querySelector(indicator)).toHaveClass("rounded-full", "bg-current");
  });

  it("can't be changed or focused when disabled", async () => {
    render(<Plans defaultValue="free" disabled />);
    const group = screen.getByRole("radiogroup", { name: "Plan" });
    expect(group).toHaveAttribute("data-disabled");
    await userEvent.click(radio("Pro"));
    expect(radio("Free")).toHaveAttribute("aria-checked", "true");
    await userEvent.tab();
    expect(document.body).toHaveFocus();
    for (const item of screen.getAllByRole("radio")) {
      expect(item).toHaveAttribute("data-disabled");
      expect(item).toHaveClass("data-disabled:opacity-50");
    }
  });

  it("skips a disabled radio", async () => {
    render(
      <RadioGroup aria-label="Plan" defaultValue="free">
        <RadioGroupItem value="free" aria-label="Free" />
        <RadioGroupItem value="pro" aria-label="Pro" disabled />
        <RadioGroupItem value="team" aria-label="Team" />
      </RadioGroup>,
    );
    await userEvent.click(radio("Pro"));
    expect(radio("Pro")).toHaveAttribute("aria-checked", "false");
    expect(radio("Pro")).toHaveAttribute("data-disabled");
    await userEvent.tab();
    await userEvent.keyboard("{ArrowDown}");
    expect(radio("Team")).toHaveFocus();
    expect(radio("Team")).toHaveAttribute("aria-checked", "true");
  });

  it("submits the checked value under its name", async () => {
    let data: FormData | undefined;
    render(
      <form
        onSubmit={(event) => {
          event.preventDefault();
          data = new FormData(event.currentTarget);
        }}
      >
        <Plans name="plan" />
        <button type="submit">Send</button>
      </form>,
    );
    const send = screen.getByRole("button", { name: "Send" });
    await userEvent.click(send);
    expect(data?.has("plan")).toBe(false);
    await userEvent.click(radio("Pro"));
    await userEvent.click(send);
    expect(data?.getAll("plan")).toEqual(["pro"]);
  });

  it("blocks submission until a radio is checked when required", async () => {
    const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault());
    render(
      <form onSubmit={onSubmit}>
        <Plans name="plan" required />
        <button type="submit">Send</button>
      </form>,
    );
    expect(screen.getByRole("radiogroup", { name: "Plan" })).toHaveAttribute(
      "aria-required",
      "true",
    );
    const send = screen.getByRole("button", { name: "Send" });
    await userEvent.click(send);
    expect(onSubmit).not.toHaveBeenCalled();
    await userEvent.click(radio("Free"));
    await userEvent.click(send);
    expect(onSubmit).toHaveBeenCalledOnce();
  });

  it("stacks its radios and merges className", () => {
    render(<Plans className="flex-row" />);
    expect(screen.getByRole("radiogroup", { name: "Plan" })).toHaveClass(
      "flex",
      "gap-3",
      "flex-row",
    );
  });

  it("merges className on a radio", () => {
    render(
      <RadioGroup aria-label="Plan">
        <RadioGroupItem value="free" aria-label="Free" className="mt-1" />
      </RadioGroup>,
    );
    expect(radio("Free")).toHaveClass("rounded-full", "border-input", "mt-1");
  });

  describe("with a Label", () => {
    it("is named and checked by a Label pointing at a radio", async () => {
      render(
        <RadioGroup aria-label="Plan">
          <div>
            <RadioGroupItem id="plan-free" value="free" />
            <Label htmlFor="plan-free">Free</Label>
          </div>
          <div>
            <RadioGroupItem id="plan-pro" value="pro" />
            <Label htmlFor="plan-pro">Pro</Label>
          </div>
        </RadioGroup>,
      );
      await userEvent.click(screen.getByText("Pro"));
      expect(radio("Pro")).toHaveAttribute("aria-checked", "true");
      await userEvent.click(screen.getByText("Free"));
      expect(radio("Free")).toHaveAttribute("aria-checked", "true");
      expect(radio("Pro")).toHaveAttribute("aria-checked", "false");
    });

    it("is named and checked by a Label wrapping a radio", async () => {
      render(<Plans />);
      await userEvent.click(screen.getByText("Team"));
      expect(radio("Team")).toHaveAttribute("aria-checked", "true");
    });
  });

  describe("in a Field", () => {
    it("gives each radio its own field's label and description", async () => {
      render(
        <RadioGroup aria-label="Plan">
          <Field orientation="horizontal">
            <RadioGroupItem value="free" />
            <FieldLabel>Free</FieldLabel>
            <FieldDescription>For personal projects.</FieldDescription>
          </Field>
          <Field orientation="horizontal">
            <RadioGroupItem value="pro" />
            <FieldLabel>Pro</FieldLabel>
            <FieldDescription>For growing teams.</FieldDescription>
          </Field>
        </RadioGroup>,
      );
      expect(radio("Free")).toHaveAccessibleDescription("For personal projects.");
      expect(radio("Pro")).toHaveAccessibleDescription("For growing teams.");
      await userEvent.click(screen.getByText("Pro"));
      expect(radio("Pro")).toHaveAttribute("aria-checked", "true");
    });

    it("disables a radio with its own field", async () => {
      render(
        <RadioGroup aria-label="Plan">
          <Field orientation="horizontal">
            <RadioGroupItem value="free" />
            <FieldLabel>Free</FieldLabel>
          </Field>
          <Field orientation="horizontal" disabled>
            <RadioGroupItem value="pro" />
            <FieldLabel>Pro</FieldLabel>
          </Field>
        </RadioGroup>,
      );
      expect(radio("Pro")).toHaveAttribute("data-disabled");
      expect(radio("Free")).not.toHaveAttribute("data-disabled");
      await userEvent.click(screen.getByText("Pro"));
      expect(radio("Pro")).toHaveAttribute("aria-checked", "false");
    });

    it("joins a field around the group, not each radio", async () => {
      let data: FormData | undefined;
      render(
        <form
          onSubmit={(event) => {
            event.preventDefault();
            data = new FormData(event.currentTarget);
          }}
        >
          <Field name="plan" invalid>
            <FieldLabel>Plan</FieldLabel>
            <Plans aria-label={undefined} defaultValue="pro" />
            <FieldError>Pick a plan you can afford.</FieldError>
          </Field>
          <button type="submit">Send</button>
        </form>,
      );
      const group = screen.getByRole("radiogroup", { name: "Plan" });
      expect(group).toHaveAccessibleDescription("Pick a plan you can afford.");
      expect(group).toHaveAttribute("aria-invalid", "true");
      expect(radio("Pro")).toHaveAccessibleName("Pro");
      await userEvent.click(screen.getByRole("button", { name: "Send" }));
      expect(data?.get("plan")).toBe("pro");
    });
  });

  describe("in a FieldSet", () => {
    it("is named by its legend and described by its description", async () => {
      render(
        <FieldSet>
          <FieldLegend variant="label">Plan</FieldLegend>
          <FieldDescription>You can change it later.</FieldDescription>
          <Plans aria-label={undefined} />
        </FieldSet>,
      );
      const set = screen.getByRole("group", { name: "Plan" });
      const group = screen.getByRole("radiogroup", { name: "Plan" });
      expect(set).toContainElement(group);
      expect(group).toHaveAccessibleDescription("You can change it later.");
      await checkPattern(group, "radio-group");
    });

    it("keeps the legend's and description's own ids, and its own description first", () => {
      render(
        <FieldSet>
          <FieldLegend id="plan-legend">Plan</FieldLegend>
          <FieldDescription id="plan-description">You can change it later.</FieldDescription>
          <p id="plan-hint">Billed monthly.</p>
          <Plans aria-label={undefined} aria-describedby="plan-hint" />
        </FieldSet>,
      );
      const group = screen.getByRole("radiogroup", { name: "Plan" });
      expect(group).toHaveAttribute("aria-labelledby", "plan-legend");
      expect(group).toHaveAttribute("aria-describedby", "plan-hint plan-description");
    });

    it("keeps its own aria-label or aria-labelledby over the legend", () => {
      render(
        <FieldSet>
          <FieldLegend>Billing</FieldLegend>
          <Plans aria-label="Plan" />
          <span id="tier">Tier</span>
          <Plans aria-label={undefined} aria-labelledby="tier" />
        </FieldSet>,
      );
      expect(screen.getByRole("radiogroup", { name: "Plan" })).not.toHaveAttribute(
        "aria-labelledby",
      );
      expect(screen.getByRole("radiogroup", { name: "Tier" })).toHaveAttribute(
        "aria-labelledby",
        "tier",
      );
    });

    it("has no name without a legend", () => {
      render(
        <FieldSet>
          <Plans aria-label={undefined} />
        </FieldSet>,
      );
      expect(screen.getByRole("radiogroup")).not.toHaveAttribute("aria-labelledby");
      expect(screen.getByRole("radiogroup")).not.toHaveAttribute("aria-describedby");
    });

    it("keeps the set's legend and description in a Field without a label", () => {
      render(
        <FieldSet>
          <FieldLegend>Payment method</FieldLegend>
          <FieldDescription>Charged today.</FieldDescription>
          <Field invalid>
            <Plans aria-label={undefined} />
            <FieldError>Your card was declined.</FieldError>
          </Field>
        </FieldSet>,
      );
      const group = screen.getByRole("radiogroup", { name: "Payment method" });
      expect(group).toHaveAccessibleDescription("Charged today. Your card was declined.");
      expect(group).toHaveAttribute("aria-invalid", "true");
    });

    it("takes a Field's label over the set's legend inside that Field", () => {
      render(
        <FieldSet>
          <FieldLegend>Billing</FieldLegend>
          <FieldDescription>For the whole account.</FieldDescription>
          <Field>
            <FieldLabel>Plan</FieldLabel>
            <Plans aria-label={undefined} />
          </Field>
        </FieldSet>,
      );
      const group = screen.getByRole("radiogroup", { name: "Plan" });
      expect(group).not.toHaveAccessibleDescription("For the whole account.");
    });

    it("is disabled with it", async () => {
      render(
        <FieldSet disabled>
          <FieldLegend variant="label">Plan</FieldLegend>
          <Plans aria-label={undefined} defaultValue="free" />
        </FieldSet>,
      );
      for (const item of screen.getAllByRole("radio")) {
        expect(item).toHaveAttribute("data-disabled");
      }
      await userEvent.click(radio("Pro"));
      expect(radio("Free")).toHaveAttribute("aria-checked", "true");
    });

    it("is marked invalid by a field around the group, and its radios turn destructive", () => {
      render(
        <FieldSet>
          <FieldLegend variant="label">Plan</FieldLegend>
          <Field invalid>
            <Plans aria-label={undefined} defaultValue="pro" />
            <FieldError>Pick a plan you can afford.</FieldError>
          </Field>
        </FieldSet>,
      );
      const group = screen.getByRole("radiogroup");
      expect(group).toHaveAttribute("aria-invalid", "true");
      expect(group).toHaveAttribute("data-invalid");
      expect(group).toHaveAccessibleDescription("Pick a plan you can afford.");
      expect(radio("Pro")).toHaveClass(
        "in-aria-invalid:border-destructive",
        "in-aria-invalid:data-checked:border-destructive",
      );
    });
  });
});
