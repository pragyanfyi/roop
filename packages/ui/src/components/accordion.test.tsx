import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { checkPattern, settle } from "@ui-sdk/core/testing";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  type AccordionProps,
  AccordionTrigger,
  accordionPanelAnimation,
  createAccordionController,
} from "./accordion";

function Faq({ disabledReturns, ...props }: AccordionProps & { disabledReturns?: boolean }) {
  return (
    <Accordion {...props}>
      <AccordionItem value="shipping">
        <AccordionHeader>
          <AccordionTrigger>Shipping</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>Orders arrive in five to seven days.</AccordionPanel>
      </AccordionItem>
      <AccordionItem value="returns" disabled={disabledReturns}>
        <AccordionHeader>
          <AccordionTrigger>Returns</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>Return anything within 30 days.</AccordionPanel>
      </AccordionItem>
    </Accordion>
  );
}

const trigger = (name: string) => screen.getByRole("button", { name });

async function press(name: string) {
  await userEvent.click(trigger(name));
  await act(settle);
}

describe("Accordion", () => {
  it("follows the accordion pattern", async () => {
    const { container } = render(<Faq />);
    await checkPattern(container.firstElementChild as HTMLElement, "accordion");
  });

  it("puts each trigger in an h3 and separates items with a bottom border", () => {
    render(<Faq />);
    const heading = screen.getByRole("heading", { level: 3, name: "Shipping" });
    expect(heading).toContainElement(trigger("Shipping"));
    const item = heading.parentElement as HTMLElement;
    expect(item).toHaveClass("border-b", "last:border-b-0");
  });

  it("draws the trigger as medium text-sm with a hover underline and a chevron that turns", () => {
    render(<Faq />);
    expect(trigger("Shipping")).toHaveClass("text-sm", "font-medium", "hover:underline");
    const chevron = trigger("Shipping").querySelector("[data-slot=accordion-chevron]");
    expect(chevron).toHaveAttribute("aria-hidden", "true");
    expect(chevron).toHaveClass("group-data-open/accordion-trigger:rotate-180");
  });

  it("animates the panel on its own height variable, with padding on an inner wrapper", async () => {
    render(<Faq />);
    await press("Shipping");
    const region = screen.getByRole("region", { name: "Shipping" });
    expect(accordionPanelAnimation).toContain("h-(--accordion-panel-height)");
    expect(region).toHaveClass("h-(--accordion-panel-height)", "overflow-hidden", "text-sm");
    expect(region).toHaveClass("data-starting-style:h-0", "data-ending-style:h-0");
    expect(region).not.toHaveClass("pb-4");
    const content = region.querySelector("[data-slot=accordion-panel-content]");
    expect(content).toHaveClass("pb-4");
    expect(content).toHaveTextContent("Orders arrive in five to seven days.");
  });

  it("opens one item at a time, and closes the open one when pressed again", async () => {
    render(<Faq />);
    expect(trigger("Shipping")).toHaveAttribute("aria-expanded", "false");
    await press("Shipping");
    expect(trigger("Shipping")).toHaveAttribute("aria-expanded", "true");
    expect(trigger("Shipping")).toHaveAttribute("data-open");
    await press("Returns");
    expect(trigger("Returns")).toHaveAttribute("aria-expanded", "true");
    expect(trigger("Shipping")).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByText("Orders arrive in five to seven days.")).not.toBeInTheDocument();
    await press("Returns");
    expect(trigger("Returns")).toHaveAttribute("aria-expanded", "false");
  });

  it("keeps several items open with multiple", async () => {
    render(<Faq multiple />);
    await press("Shipping");
    await press("Returns");
    expect(trigger("Shipping")).toHaveAttribute("aria-expanded", "true");
    expect(trigger("Returns")).toHaveAttribute("aria-expanded", "true");
  });

  it("keeps the open item open with collapsible={false}", async () => {
    render(<Faq collapsible={false} defaultValue={["shipping"]} />);
    await act(settle);
    expect(trigger("Shipping")).toHaveAttribute("aria-disabled", "true");
    await press("Shipping");
    expect(trigger("Shipping")).toHaveAttribute("aria-expanded", "true");
    await press("Returns");
    expect(trigger("Shipping")).toHaveAttribute("aria-expanded", "false");
  });

  it("toggles from Enter and Space, keeping focus on the trigger", async () => {
    render(<Faq />);
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    await act(settle);
    expect(trigger("Shipping")).toHaveAttribute("aria-expanded", "true");
    await userEvent.keyboard(" ");
    await act(settle);
    expect(trigger("Shipping")).toHaveAttribute("aria-expanded", "false");
    expect(trigger("Shipping")).toHaveFocus();
  });

  it("doesn't open a disabled item, which stays focusable and dims", async () => {
    render(<Faq disabledReturns />);
    expect(trigger("Returns")).toHaveAttribute("aria-disabled", "true");
    expect(trigger("Returns")).toHaveAttribute("data-disabled");
    expect(trigger("Returns")).toHaveClass("data-disabled:opacity-50");
    await press("Returns");
    expect(trigger("Returns")).toHaveAttribute("aria-expanded", "false");
    await userEvent.tab({ shift: true });
    await userEvent.tab();
    expect(trigger("Returns")).toHaveFocus();
  });

  it("disables every item when the accordion is disabled", async () => {
    render(<Faq disabled />);
    await press("Shipping");
    expect(trigger("Shipping")).toHaveAttribute("aria-expanded", "false");
    expect(trigger("Returns")).toHaveAttribute("aria-disabled", "true");
  });

  it("is controlled with value and onValueChange, which hears the reason", async () => {
    const onValueChange = vi.fn();
    function Controlled() {
      const [value, setValue] = useState<string[]>([]);
      return (
        <Faq
          value={value}
          onValueChange={(next, details) => {
            onValueChange(next, details.reason);
            setValue(next);
          }}
        />
      );
    }
    render(<Controlled />);
    await press("Returns");
    expect(onValueChange).toHaveBeenLastCalledWith(["returns"], "trigger-press");
    expect(trigger("Returns")).toHaveAttribute("aria-expanded", "true");
  });

  it("opens and closes every item from a controller", async () => {
    const controller = createAccordionController();
    render(<Faq multiple controller={controller} />);
    await act(async () => {
      controller.openAll();
      await settle();
    });
    expect(trigger("Shipping")).toHaveAttribute("aria-expanded", "true");
    expect(trigger("Returns")).toHaveAttribute("aria-expanded", "true");
    await act(async () => {
      controller.closeAll();
      await settle();
    });
    expect(trigger("Shipping")).toHaveAttribute("aria-expanded", "false");
  });

  it("keeps a closed panel's content mounted with keepMounted", async () => {
    render(<Faq keepMounted />);
    expect(screen.getByText("Orders arrive in five to seven days.")).not.toBeVisible();
  });

  it("passes the item state to function children of the trigger and panel", async () => {
    render(
      <Accordion>
        <AccordionItem value="steps">
          <AccordionHeader>
            <AccordionTrigger>
              {(state) => (state.open ? "Hide steps" : "Show steps")}
            </AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel>{(state) => (state.open ? "Open" : "Closed")}</AccordionPanel>
        </AccordionItem>
      </Accordion>,
    );
    await press("Show steps");
    expect(trigger("Hide steps")).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("region", { name: "Hide steps" })).toHaveTextContent("Open");
  });
});
