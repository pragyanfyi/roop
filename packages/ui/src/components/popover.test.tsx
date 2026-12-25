import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { checkPattern, settle } from "@ui-sdk/core/testing";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import {
  createPopoverController,
  Popover,
  PopoverArrow,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  type PopoverProps,
  PopoverShortcut,
  PopoverTitle,
  PopoverTrigger,
} from "./popover";

function Share(props: PopoverProps) {
  return (
    <Popover {...props}>
      <PopoverTrigger>Share</PopoverTrigger>
      <PopoverContent sideOffset={10}>
        <PopoverArrow />
        <PopoverHeader>
          <PopoverTitle>Share this page</PopoverTitle>
          <PopoverDescription>Anyone with the link can view it.</PopoverDescription>
        </PopoverHeader>
        <input aria-label="Link" defaultValue="https://roop.dev" />
        <div>
          <PopoverClose>Cancel</PopoverClose>
        </div>
        <PopoverClose />
      </PopoverContent>
    </Popover>
  );
}

async function open() {
  await userEvent.click(screen.getByRole("button", { name: "Share" }));
  await act(settle);
  return screen.getByRole("dialog");
}

describe("Popover", () => {
  it("draws the trigger as an outline Button that reflects the open state", async () => {
    render(<Share />);
    const trigger = screen.getByRole("button", { name: "Share" });
    expect(trigger).toHaveClass("border-input", "bg-background");
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    const dialog = await open();
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(trigger).toHaveAttribute("data-open");
    expect(trigger).toHaveAttribute("aria-controls", dialog.id);
  });

  it("opens a dialog that follows the dialog pattern", async () => {
    render(<Share />);
    await checkPattern(await open(), "dialog");
  });

  it("opens a Popover-styled dialog named by its title and described by its description", async () => {
    render(<Share />);
    const dialog = await open();
    expect(dialog).toHaveAccessibleName("Share this page");
    expect(dialog).toHaveAccessibleDescription("Anyone with the link can view it.");
    expect(dialog).toHaveClass("bg-popover", "text-popover-foreground", "border", "shadow-edge-md");
    expect(dialog).toHaveClass("rounded-xl", "origin-(--transform-origin)");
    expect(dialog).toHaveAttribute("data-presentation", "popover");
    expect(screen.getByRole("heading", { level: 2, name: "Share this page" })).toHaveClass(
      "font-medium",
    );
    expect(dialog.querySelector("[data-slot=popover-arrow]")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
  });

  it("opens from the keyboard with focus in the panel; Escape closes it and returns focus", async () => {
    render(<Share />);
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    await act(settle);
    // jsdom has no layout, so nothing inside counts as tabbable and the panel takes focus itself.
    // In a browser it lands on the first focusable element, the Link field.
    expect(screen.getByRole("dialog")).toContainElement(document.activeElement as HTMLElement);
    await userEvent.keyboard("{Escape}");
    await act(settle);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Share" })).toHaveFocus();
  });

  it("closes from a Close button, and from the corner x", async () => {
    render(<Share />);
    await open();
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    await act(settle);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    await open();
    const corner = screen.getByRole("button", { name: "Close" });
    expect(corner).toHaveClass("absolute");
    await userEvent.click(corner);
    await act(settle);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("starts open with defaultOpen", async () => {
    render(<Share defaultOpen />);
    await act(settle);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("is controlled with open and onOpenChange, which hears the reason", async () => {
    const onOpenChange = vi.fn();
    function Controlled() {
      const [open, setOpen] = useState(false);
      return (
        <Share
          open={open}
          onOpenChange={(next, details) => {
            onOpenChange(next, details.reason);
            setOpen(next);
          }}
        />
      );
    }
    render(<Controlled />);
    await open();
    expect(onOpenChange).toHaveBeenLastCalledWith(true, "trigger-press");
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    await act(settle);
    expect(onOpenChange).toHaveBeenLastCalledWith(false, "close-press");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("doesn't open from a disabled trigger", async () => {
    render(
      <Popover>
        <PopoverTrigger disabled>Share</PopoverTrigger>
        <PopoverContent>Hidden</PopoverContent>
      </Popover>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Share" }));
    await act(settle);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("opens from a shortcut, which the trigger shows and announces", async () => {
    render(
      <Popover>
        <PopoverTrigger shortcut="mod+i">
          Info <PopoverShortcut />
        </PopoverTrigger>
        <PopoverContent>
          <PopoverTitle>Info</PopoverTitle>
        </PopoverContent>
      </Popover>,
    );
    const trigger = screen.getByRole("button", { name: /Info/ });
    expect(trigger).toHaveAttribute("aria-keyshortcuts", "Control+I");
    expect(trigger.querySelector("[data-slot=popover-shortcut]")).toHaveTextContent("Ctrl+I");
    await userEvent.keyboard("{Control>}i{/Control}");
    await act(settle);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("opens from a controller, with a trigger outside the popover passing its payload", async () => {
    const controller = createPopoverController<string>();
    render(
      <>
        <PopoverTrigger controller={controller} payload="Ada">
          Edit Ada
        </PopoverTrigger>
        <Popover controller={controller}>
          <PopoverContent>
            {(state) => <PopoverTitle>Editing {String(state.payload)}</PopoverTitle>}
          </PopoverContent>
        </Popover>
      </>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Edit Ada" }));
    await act(settle);
    expect(screen.getByRole("dialog")).toHaveAccessibleName("Editing Ada");
    act(() => {
      controller.close();
    });
    await act(settle);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
