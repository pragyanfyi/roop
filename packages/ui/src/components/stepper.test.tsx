import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { settle } from "@ui-sdk/core/testing";
import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import {
  createStepperController,
  Stepper,
  StepperDescription,
  StepperIndicator,
  StepperItem,
  StepperList,
  StepperNext,
  StepperPanel,
  StepperPrevious,
  type StepperProps,
  StepperSeparator,
  StepperTitle,
  StepperTrigger,
} from "./stepper";

type Step = { value: string; completed?: boolean; disabled?: boolean; invalid?: boolean };

const titles: Record<string, string> = {
  address: "Address",
  shipping: "Shipping",
  payment: "Payment",
  review: "Review",
};

function Checkout({
  steps = Object.keys(titles).map((value) => ({ value })),
  ...props
}: Partial<StepperProps> & { steps?: Step[] }) {
  return (
    <Stepper aria-label="Checkout" {...props}>
      <StepperList>
        {steps.map((step, index) => (
          <StepperItem
            key={step.value}
            value={step.value}
            completed={step.completed}
            disabled={step.disabled}
            invalid={step.invalid}
          >
            <StepperTrigger>
              <StepperIndicator>{index + 1}</StepperIndicator>
            </StepperTrigger>
            <StepperTitle>{titles[step.value]}</StepperTitle>
            <StepperDescription>About {titles[step.value]}</StepperDescription>
            {index < steps.length - 1 && <StepperSeparator />}
          </StepperItem>
        ))}
      </StepperList>
      {steps.map((step) => (
        <StepperPanel key={step.value} value={step.value}>
          {titles[step.value]} panel
        </StepperPanel>
      ))}
      <StepperPrevious />
      <StepperNext />
    </Stepper>
  );
}

const step = (name: string) => screen.getByRole("button", { name });
const back = () => screen.getByRole("button", { name: "Back" });
const next = () => screen.getByRole("button", { name: "Next" });
const item = (name: string) => step(name).closest("li") as HTMLElement;
const current = () =>
  screen.getByRole("group", { name: "Checkout" }).querySelector("[aria-current=step]");

describe("Stepper", () => {
  it("is a named group around a list of steps named by their titles", () => {
    render(<Checkout />);
    const stepper = screen.getByRole("group", { name: "Checkout" });
    expect(stepper).toHaveAttribute("data-orientation", "horizontal");
    const list = within(stepper).getByRole("list");
    expect(within(list).getAllByRole("listitem")).toHaveLength(4);
    expect(step("Address")).toHaveAccessibleDescription("About Address");
    expect(current()).toBe(step("Address"));
    expect(screen.getByText("Address panel")).toBeInTheDocument();
    expect(screen.queryByText("Shipping panel")).not.toBeInTheDocument();
  });

  it("marks each step complete, current or upcoming and styles its parts by it", async () => {
    render(<Checkout defaultValue="shipping" />);
    await act(settle);
    expect(item("Address")).toHaveAttribute("data-complete");
    expect(item("Shipping")).toHaveAttribute("data-current");
    expect(item("Payment")).toHaveAttribute("data-upcoming");
    const indicator = (name: string) =>
      item(name).querySelector("[data-slot=stepper-indicator]") as HTMLElement;
    expect(indicator("Address")).toHaveClass("data-complete:bg-primary");
    expect(item("Address").querySelector("[data-slot=stepper-separator]")).toHaveAttribute(
      "data-complete",
    );
    expect(item("Review").querySelector("[data-slot=stepper-separator]")).toBeNull();
  });

  it("moves with Next and Back, which say they're disabled at the ends", async () => {
    const onValueChange = vi.fn();
    render(<Checkout onValueChange={onValueChange} />);
    await act(settle);
    expect(back()).toHaveAttribute("aria-disabled", "true");
    expect(back()).toHaveClass("border", "border-input");
    expect(next()).toHaveClass("bg-primary");
    fireEvent.click(next());
    await act(settle);
    expect(current()).toBe(step("Shipping"));
    expect(screen.getByText("Shipping panel")).toBeInTheDocument();
    expect(onValueChange).toHaveBeenLastCalledWith(
      "shipping",
      expect.objectContaining({ reason: "next-press" }),
    );
    fireEvent.click(next());
    fireEvent.click(next());
    await act(settle);
    expect(current()).toBe(step("Review"));
    expect(next()).toHaveAttribute("aria-disabled", "true");
    fireEvent.click(back());
    await act(settle);
    expect(current()).toBe(step("Payment"));
  });

  it("keeps a linear stepper's steps further ahead out of reach", async () => {
    render(<Checkout />);
    await act(settle);
    expect(step("Shipping")).not.toHaveAttribute("aria-disabled");
    expect(step("Payment")).toHaveAttribute("aria-disabled", "true");
    fireEvent.click(step("Payment"));
    await act(settle);
    expect(current()).toBe(step("Address"));
    fireEvent.click(step("Shipping"));
    await act(settle);
    expect(current()).toBe(step("Shipping"));
    fireEvent.click(step("Address"));
    await act(settle);
    expect(current()).toBe(step("Address"));
  });

  it("jumps past completed steps and never reaches a disabled one", async () => {
    render(
      <Checkout
        steps={[
          { value: "address" },
          { value: "shipping", completed: true },
          { value: "payment" },
          { value: "review", disabled: true },
        ]}
      />,
    );
    await act(settle);
    expect(item("Shipping")).toHaveAttribute("data-complete");
    fireEvent.click(step("Payment"));
    await act(settle);
    expect(current()).toBe(step("Payment"));
    expect(next()).toHaveAttribute("aria-disabled", "true");
    fireEvent.click(step("Review"));
    await act(settle);
    expect(current()).toBe(step("Payment"));
  });

  it("reaches any step when it isn't linear", async () => {
    render(<Checkout linear={false} />);
    await act(settle);
    fireEvent.click(step("Review"));
    await act(settle);
    expect(current()).toBe(step("Review"));
    expect(item("Payment")).toHaveAttribute("data-complete");
  });

  it("moves focus with the arrow keys along its orientation", async () => {
    render(<Checkout orientation="vertical" linear={false} />);
    await act(settle);
    expect(screen.getByRole("group", { name: "Checkout" })).toHaveAttribute(
      "data-orientation",
      "vertical",
    );
    expect(item("Address")).toHaveClass("data-[orientation=vertical]:ps-12");
    act(() => step("Address").focus());
    fireEvent.keyDown(step("Address"), { key: "ArrowDown" });
    await act(settle);
    expect(step("Shipping")).toHaveFocus();
    fireEvent.keyDown(step("Shipping"), { key: "End" });
    await act(settle);
    expect(step("Review")).toHaveFocus();
    fireEvent.click(step("Review"));
    await act(settle);
    expect(current()).toBe(step("Review"));
  });

  it("is controlled with value and onValueChange, and a change can be canceled", async () => {
    function Controlled() {
      const [value, setValue] = React.useState<string | null>("shipping");
      return (
        <Checkout
          value={value}
          onValueChange={(next, details) => {
            if (next === "payment") details.cancel();
            else setValue(next);
          }}
        />
      );
    }
    render(<Controlled />);
    await act(settle);
    expect(current()).toBe(step("Shipping"));
    fireEvent.click(next());
    await act(settle);
    expect(current()).toBe(step("Shipping"));
    fireEvent.click(back());
    await act(settle);
    expect(current()).toBe(step("Address"));
  });

  it("moves from outside through a controller", async () => {
    const controller = createStepperController();
    render(<Checkout controller={controller} linear={false} />);
    await act(settle);
    act(() => {
      controller.setValue("payment");
    });
    await act(settle);
    expect(current()).toBe(step("Payment"));
    act(() => {
      controller.next();
    });
    await act(settle);
    expect(controller.getValue()).toBe("review");
  });

  it("turns an invalid step destructive with an alert mark", async () => {
    render(<Checkout steps={[{ value: "address", invalid: true }, { value: "shipping" }]} />);
    await act(settle);
    expect(item("Address")).toHaveAttribute("data-invalid");
    expect(item("Shipping")).not.toHaveAttribute("data-invalid");
    const indicator = item("Address").querySelector("[data-slot=stepper-indicator]");
    expect(indicator).toHaveClass("group-data-invalid/step:bg-destructive");
    expect(screen.getByText("Address", { selector: "[data-slot=stepper-title]" })).toHaveClass(
      "group-data-invalid/step:text-destructive",
    );
  });

  it("takes Button's variant and size and its own labels on Back and Next", () => {
    render(
      <Stepper aria-label="Checkout">
        <StepperList>
          <StepperItem value="a">
            <StepperTrigger>
              <StepperIndicator>1</StepperIndicator>
            </StepperTrigger>
            <StepperTitle>A</StepperTitle>
          </StepperItem>
        </StepperList>
        <StepperPrevious variant="ghost" size="sm">
          Previous
        </StepperPrevious>
        <StepperNext size="lg">Continue</StepperNext>
      </Stepper>,
    );
    expect(screen.getByRole("button", { name: "Previous" })).toHaveClass("h-8", "bg-transparent");
    expect(screen.getByRole("button", { name: "Continue" })).toHaveClass("h-12", "bg-primary");
  });

  it("keeps a panel mounted and hidden with keepMounted", async () => {
    render(
      <Stepper aria-label="Checkout">
        <StepperList>
          <StepperItem value="a">
            <StepperTrigger>
              <StepperIndicator>1</StepperIndicator>
            </StepperTrigger>
            <StepperTitle>A</StepperTitle>
            <StepperSeparator />
          </StepperItem>
          <StepperItem value="b">
            <StepperTrigger>
              <StepperIndicator>2</StepperIndicator>
            </StepperTrigger>
            <StepperTitle>B</StepperTitle>
          </StepperItem>
        </StepperList>
        <StepperPanel value="a">A panel</StepperPanel>
        <StepperPanel value="b" keepMounted>
          B panel
        </StepperPanel>
        <StepperNext />
      </Stepper>,
    );
    await act(settle);
    expect(screen.getByText("B panel")).not.toBeVisible();
    expect(screen.getByRole("group", { name: "A" })).toHaveTextContent("A panel");
    fireEvent.click(next());
    await act(settle);
    expect(screen.getByText("B panel")).toBeVisible();
    expect(screen.queryByText("A panel")).not.toBeInTheDocument();
  });
});
