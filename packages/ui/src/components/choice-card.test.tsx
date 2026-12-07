import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { checkPattern } from "@ui-sdk/core/testing";
import { describe, expect, it, vi } from "vitest";
import { Checkbox, CheckboxGroup } from "./checkbox";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from "./field";
import { RadioGroup, RadioGroupItem } from "./radio-group";

const plans = [
  { value: "hobby", title: "Hobby", description: "Free for personal projects." },
  { value: "pro", title: "Pro", description: "For growing teams." },
  { value: "enterprise", title: "Enterprise", description: "Custom pricing and support." },
];

function PlanCards({
  disabledItem,
  ...props
}: React.ComponentProps<typeof RadioGroup> & { disabledItem?: string }) {
  return (
    <FieldSet>
      <FieldLegend variant="label">Plan</FieldLegend>
      <RadioGroup name="plan" {...props}>
        {plans.map((plan) => (
          <FieldLabel key={plan.value}>
            <Field orientation="horizontal" disabled={plan.value === disabledItem}>
              <FieldContent>
                <FieldTitle>{plan.title}</FieldTitle>
                <FieldDescription>{plan.description}</FieldDescription>
              </FieldContent>
              <RadioGroupItem value={plan.value} />
            </Field>
          </FieldLabel>
        ))}
      </RadioGroup>
    </FieldSet>
  );
}

function NotifyCards(props: React.ComponentProps<typeof CheckboxGroup>) {
  return (
    <FieldSet>
      <FieldLegend variant="label">Notify me about</FieldLegend>
      <CheckboxGroup name="notify" {...props}>
        <FieldLabel>
          <Field orientation="horizontal">
            <Checkbox value="mentions" />
            <FieldContent>
              <FieldTitle>Mentions</FieldTitle>
              <FieldDescription>When someone mentions you.</FieldDescription>
            </FieldContent>
          </Field>
        </FieldLabel>
        <FieldLabel>
          <Field orientation="horizontal">
            <Checkbox value="follows" />
            <FieldContent>
              <FieldTitle>New followers</FieldTitle>
              <FieldDescription>When someone follows you.</FieldDescription>
            </FieldContent>
          </Field>
        </FieldLabel>
      </CheckboxGroup>
    </FieldSet>
  );
}

const radio = (name: string) => screen.getByRole("radio", { name });
const checkbox = (name: string) => screen.getByRole("checkbox", { name });
const card = (text: string) => screen.getByText(text).closest("label") as HTMLLabelElement;

describe("Radio choice cards", () => {
  it("follow the radio group pattern", async () => {
    render(<PlanCards defaultValue="hobby" aria-label="Plan" />);
    await checkPattern(screen.getByRole("radiogroup", { name: "Plan" }), "radio-group");
  });

  it("are named by the set's legend", () => {
    render(<PlanCards />);
    expect(screen.getByRole("radiogroup")).toHaveAccessibleName("Plan");
  });

  it("are named by the set's legend in a field kept for its invalid state", () => {
    render(
      <FieldSet>
        <FieldLegend variant="label">Plan</FieldLegend>
        <Field invalid>
          <RadioGroup name="plan">
            {plans.map((plan) => (
              <FieldLabel key={plan.value}>
                <Field orientation="horizontal">
                  <FieldContent>
                    <FieldTitle>{plan.title}</FieldTitle>
                  </FieldContent>
                  <RadioGroupItem value={plan.value} />
                </Field>
              </FieldLabel>
            ))}
          </RadioGroup>
        </Field>
      </FieldSet>,
    );
    expect(screen.getByRole("radiogroup")).toHaveAccessibleName("Plan");
    expect(radio("Pro")).toHaveAccessibleName("Pro");
  });

  it("name each radio by its title and describe it by its description", () => {
    render(<PlanCards />);
    expect(radio("Pro")).toHaveAccessibleName("Pro");
    expect(radio("Pro")).toHaveAccessibleDescription("For growing teams.");
  });

  it("check the radio when anywhere on the card is clicked", async () => {
    const onValueChange = vi.fn();
    render(<PlanCards defaultValue="hobby" onValueChange={onValueChange} />);
    await userEvent.click(screen.getByText("For growing teams."));
    expect(radio("Pro")).toHaveAttribute("aria-checked", "true");
    expect(radio("Hobby")).toHaveAttribute("aria-checked", "false");
    await userEvent.click(card("Enterprise"));
    expect(radio("Enterprise")).toHaveAttribute("aria-checked", "true");
    await userEvent.click(screen.getByText("Hobby"));
    expect(radio("Hobby")).toHaveAttribute("aria-checked", "true");
    expect(onValueChange).toHaveBeenCalledTimes(3);
  });

  it("move the selection between cards with arrow keys", async () => {
    render(<PlanCards defaultValue="hobby" />);
    await userEvent.tab();
    expect(radio("Hobby")).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    expect(radio("Pro")).toHaveFocus();
    expect(radio("Pro")).toHaveAttribute("aria-checked", "true");
  });

  it("submit the checked value with the form", async () => {
    const onSubmit = vi.fn((event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      return new FormData(event.currentTarget).get("plan");
    });
    render(
      <form onSubmit={onSubmit}>
        <PlanCards defaultValue="hobby" />
        <button type="submit">Save</button>
      </form>,
    );
    await userEvent.click(card("Enterprise"));
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(onSubmit).toHaveReturnedWith("enterprise");
  });

  it("skip a disabled card", async () => {
    render(<PlanCards defaultValue="hobby" disabledItem="pro" />);
    expect(radio("Pro")).toBeDisabled();
    await userEvent.click(card("Pro"));
    expect(radio("Pro")).toHaveAttribute("aria-checked", "false");
    expect(card("Pro")).toHaveClass("has-disabled:opacity-50");
  });

  it("mark the radios invalid inside an invalid group", () => {
    render(<PlanCards aria-invalid />);
    // The `field-card` utility turns a card destructive while it's inside an invalid group.
    expect(card("Pro").closest("[aria-invalid=true]")).toHaveAttribute("role", "radiogroup");
  });
});

describe("Checkbox choice cards", () => {
  it("follow the checkbox pattern", async () => {
    render(<NotifyCards />);
    await checkPattern(checkbox("Mentions"), "checkbox");
  });

  it("name each checkbox by its title and describe it by its description", () => {
    render(<NotifyCards />);
    expect(checkbox("New followers")).toHaveAccessibleName("New followers");
    expect(checkbox("New followers")).toHaveAccessibleDescription("When someone follows you.");
  });

  it("toggle the checkbox once per click anywhere on the card", async () => {
    const onValueChange = vi.fn();
    render(<NotifyCards onValueChange={onValueChange} />);
    await userEvent.click(screen.getByText("When someone mentions you."));
    expect(checkbox("Mentions")).toHaveAttribute("aria-checked", "true");
    await userEvent.click(screen.getByText("Mentions"));
    expect(checkbox("Mentions")).toHaveAttribute("aria-checked", "false");
    await userEvent.click(card("New followers"));
    expect(checkbox("New followers")).toHaveAttribute("aria-checked", "true");
    expect(onValueChange).toHaveBeenLastCalledWith(["follows"], expect.anything());
  });

  it("toggle with Space", async () => {
    render(<NotifyCards />);
    await userEvent.tab();
    expect(checkbox("Mentions")).toHaveFocus();
    await userEvent.keyboard(" ");
    expect(checkbox("Mentions")).toHaveAttribute("aria-checked", "true");
  });

  it("show an invalid checkbox", () => {
    render(
      <FieldLabel>
        <Field orientation="horizontal" invalid>
          <Checkbox />
          <FieldContent>
            <FieldTitle>Accept the terms</FieldTitle>
          </FieldContent>
        </Field>
      </FieldLabel>,
    );
    expect(checkbox("Accept the terms")).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByText("Accept the terms")).toHaveClass("group-data-invalid:text-destructive");
  });
});

describe("FieldLabel", () => {
  it("styles itself as a card only around a whole field", () => {
    render(
      <>
        <FieldLabel>
          <Field orientation="horizontal">
            <Checkbox />
            <FieldContent>
              <FieldTitle>Card</FieldTitle>
            </FieldContent>
          </Field>
        </FieldLabel>
        <FieldLabel>
          <Checkbox />
          Plain
        </FieldLabel>
      </>,
    );
    // The card styles sit behind `has-[>[data-slot=field]]:`, so a plain label never matches them.
    expect(card("Card")).toHaveClass("has-[>[data-slot=field]]:field-card");
    expect(card("Card").firstElementChild).toHaveAttribute("data-slot", "field");
    expect(checkbox("Plain")).toBeInTheDocument();
  });
});

describe("FieldTitle", () => {
  it("is a block of text, not a nested label", () => {
    render(
      <FieldLabel>
        <Field orientation="horizontal">
          <Checkbox />
          <FieldContent>
            <FieldTitle className="mt-1">Title</FieldTitle>
          </FieldContent>
        </Field>
      </FieldLabel>,
    );
    const title = screen.getByText("Title");
    expect(title.tagName).toBe("DIV");
    expect(title).toHaveClass("font-medium", "mt-1");
    expect(title.parentElement).toHaveAttribute("data-slot", "field-content");
  });
});
