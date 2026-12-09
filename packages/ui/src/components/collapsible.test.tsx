import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { checkPattern, settle } from "@ui-sdk/core/testing";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import {
  Collapsible,
  CollapsiblePanel,
  type CollapsibleProps,
  CollapsibleTrigger,
  collapsiblePanelAnimation,
  createCollapsibleController,
} from "./collapsible";

function Order(props: CollapsibleProps) {
  return (
    <Collapsible {...props}>
      <CollapsibleTrigger>Order #4189</CollapsibleTrigger>
      <CollapsiblePanel>
        <p>2 × Linen shirt</p>
      </CollapsiblePanel>
    </Collapsible>
  );
}

const trigger = () => screen.getByRole("button", { name: "Order #4189" });

async function toggle() {
  await userEvent.click(trigger());
  await act(settle);
}

describe("Collapsible", () => {
  it("follows the disclosure pattern", async () => {
    render(<Order />);
    await checkPattern(trigger(), "disclosure");
  });

  it("draws the trigger as a ghost Button with a chevron that turns while open", async () => {
    render(<Order />);
    expect(trigger()).toHaveClass("hover:bg-accent", "justify-between");
    const chevron = trigger().querySelector("[data-slot=collapsible-chevron]");
    expect(chevron).toHaveAttribute("aria-hidden", "true");
    expect(chevron).toHaveClass("group-data-open/collapsible-trigger:rotate-180");
  });

  it("leaves out the chevron with chevron={false}", () => {
    render(
      <Collapsible>
        <CollapsibleTrigger chevron={false}>Order #4189</CollapsibleTrigger>
        <CollapsiblePanel>Items</CollapsiblePanel>
      </Collapsible>,
    );
    expect(trigger().querySelector("svg")).toBeNull();
  });

  it("opens and closes from a press, reflecting the state on the trigger", async () => {
    render(<Order />);
    expect(trigger()).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByText("2 × Linen shirt")).not.toBeInTheDocument();
    await toggle();
    expect(trigger()).toHaveAttribute("aria-expanded", "true");
    expect(trigger()).toHaveAttribute("data-open");
    const panel = screen.getByText("2 × Linen shirt").parentElement as HTMLElement;
    expect(trigger()).toHaveAttribute("aria-controls", panel.id);
    await toggle();
    expect(trigger()).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByText("2 × Linen shirt")).not.toBeInTheDocument();
  });

  it("toggles from Enter and Space, keeping focus on the trigger", async () => {
    render(<Order />);
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    await act(settle);
    expect(trigger()).toHaveAttribute("aria-expanded", "true");
    await userEvent.keyboard(" ");
    await act(settle);
    expect(trigger()).toHaveAttribute("aria-expanded", "false");
    expect(trigger()).toHaveFocus();
  });

  it("animates the panel's measured height with the motion tokens", async () => {
    render(<Order defaultOpen />);
    await act(settle);
    const panel = screen.getByText("2 × Linen shirt").parentElement as HTMLElement;
    expect(panel).toHaveAttribute("data-slot", "collapsible-panel");
    expect(panel).toHaveClass(
      "h-(--collapsible-panel-height)",
      "overflow-hidden",
      "duration-(--duration-normal)",
      "data-starting-style:h-0",
      "data-ending-style:h-0",
    );
    expect(collapsiblePanelAnimation).toContain("h-(--collapsible-panel-height)");
  });

  it("keeps a closed panel mounted and hidden with keepMounted", async () => {
    render(
      <Collapsible>
        <CollapsibleTrigger>Order #4189</CollapsibleTrigger>
        <CollapsiblePanel keepMounted>
          <input aria-label="Note" />
        </CollapsiblePanel>
      </Collapsible>,
    );
    expect(screen.getByLabelText("Note", { selector: "input" })).not.toBeVisible();
    await toggle();
    await userEvent.type(screen.getByLabelText("Note"), "Ring twice");
    await toggle();
    await toggle();
    expect(screen.getByLabelText("Note")).toHaveValue("Ring twice");
  });

  it("doesn't toggle when disabled, but stays focusable", async () => {
    render(<Order disabled />);
    expect(trigger()).toHaveAttribute("aria-disabled", "true");
    await userEvent.tab();
    expect(trigger()).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await toggle();
    expect(trigger()).toHaveAttribute("aria-expanded", "false");
  });

  it("is controlled with open and onOpenChange, which hears the reason", async () => {
    const onOpenChange = vi.fn();
    function Controlled() {
      const [open, setOpen] = useState(false);
      return (
        <Order
          open={open}
          onOpenChange={(next, details) => {
            onOpenChange(next, details.reason);
            setOpen(next);
          }}
        />
      );
    }
    render(<Controlled />);
    await toggle();
    expect(onOpenChange).toHaveBeenLastCalledWith(true, "trigger-press");
    expect(trigger()).toHaveAttribute("aria-expanded", "true");
  });

  it("opens from a controller", async () => {
    const controller = createCollapsibleController();
    render(<Order controller={controller} />);
    act(() => {
      controller.open();
    });
    await act(settle);
    expect(trigger()).toHaveAttribute("aria-expanded", "true");
  });
});
