import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { settle } from "@ui-sdk/core/testing";
import { describe, expect, it, vi } from "vitest";
import { Button } from "./button";
import {
  createTooltipController,
  Tooltip,
  TooltipArrow,
  TooltipContent,
  type TooltipProps,
  TooltipShortcut,
  TooltipTrigger,
} from "./tooltip";

function Share(props: Partial<TooltipProps>) {
  return (
    <Tooltip {...props}>
      <TooltipTrigger render={<Button variant="outline" />}>Share</TooltipTrigger>
      <TooltipContent>Anyone with the link can view</TooltipContent>
    </Tooltip>
  );
}

function content() {
  return document.querySelector("[data-slot=tooltip-content]") as HTMLElement;
}

describe("Tooltip", () => {
  it("describes a trigger that has a name, and renders it with Button's look", async () => {
    render(<Share />);
    await act(settle);
    const trigger = screen.getByRole("button", { name: "Share" });
    expect(trigger).toHaveAccessibleDescription("Anyone with the link can view");
    expect(trigger).toHaveClass("border-input", "rounded-lg");
  });

  it("names an icon-only trigger", async () => {
    render(
      <Tooltip>
        <TooltipTrigger render={<Button variant="ghost" size="icon" />}>
          <svg aria-hidden="true" />
        </TooltipTrigger>
        <TooltipContent>Add to library</TooltipContent>
      </Tooltip>,
    );
    await act(settle);
    expect(screen.getByRole("button", { name: "Add to library" })).toBeInTheDocument();
  });

  it("stays hidden until focus reaches the trigger, then opens in the foreground color", async () => {
    render(<Share />);
    await act(settle);
    expect(content()).not.toHaveAttribute("data-open");
    await userEvent.tab();
    await act(settle);
    expect(content()).toHaveAttribute("data-open");
    expect(screen.getByRole("tooltip")).toHaveTextContent("Anyone with the link can view");
    expect(content()).toHaveClass("bg-foreground", "text-background", "rounded-md", "text-xs");
  });

  it("closes on Escape and keeps focus on the trigger", async () => {
    render(<Share />);
    await userEvent.tab();
    await act(settle);
    expect(content()).toHaveAttribute("data-open");
    await userEvent.keyboard("{Escape}");
    await act(settle);
    expect(content()).not.toHaveAttribute("data-open");
    expect(screen.getByRole("button", { name: "Share" })).toHaveFocus();
  });

  it("follows `open` and reports why it wants to change", async () => {
    const onOpenChange = vi.fn();
    const { rerender } = render(<Share open={false} onOpenChange={onOpenChange} />);
    await userEvent.tab();
    await act(settle);
    expect(onOpenChange).toHaveBeenCalledWith(
      true,
      expect.objectContaining({ reason: "trigger-focus" }),
    );
    expect(content()).not.toHaveAttribute("data-open");
    rerender(<Share open onOpenChange={onOpenChange} />);
    await act(settle);
    expect(content()).toHaveAttribute("data-open");
  });

  it("doesn't open while disabled", async () => {
    render(<Share disabled />);
    await userEvent.tab();
    await act(settle);
    expect(screen.getByRole("button", { name: "Share" })).toHaveFocus();
    expect(content()).not.toHaveAttribute("data-open");
  });

  it("places the content on a side, with an arrow that points from it", async () => {
    render(
      <Tooltip defaultOpen>
        <TooltipTrigger>Archive</TooltipTrigger>
        <TooltipContent side="right" align="start">
          <TooltipArrow />
          Move to the archive
        </TooltipContent>
      </Tooltip>,
    );
    await act(settle);
    expect(content()).toHaveAttribute("data-side", "right");
    expect(content()).toHaveAttribute("data-align", "start");
    const arrow = document.querySelector("[data-slot=tooltip-arrow]");
    expect(arrow).toHaveAttribute("data-side", "right");
    expect(arrow).toHaveClass("bg-foreground", "data-[side=right]:right-full");
  });

  it("shows its shortcut, and puts the keys on the trigger for screen readers", async () => {
    render(
      <Tooltip shortcut="mod+s">
        <TooltipTrigger>Save</TooltipTrigger>
        <TooltipContent>
          Save draft
          <TooltipShortcut />
        </TooltipContent>
      </Tooltip>,
    );
    await act(settle);
    const trigger = screen.getByRole("button", { name: "Save" });
    expect(trigger).toHaveAttribute("aria-keyshortcuts", "Control+S");
    const shortcut = document.querySelector("[data-slot=tooltip-shortcut]");
    expect(shortcut).toHaveTextContent("Ctrl+S");
    expect(shortcut).toHaveAttribute("aria-hidden", "true");
    expect(shortcut).toHaveClass("bg-background/20");
  });

  it("toggles on press when `toggleable`", async () => {
    render(<Share toggleable />);
    const trigger = screen.getByRole("button", { name: "Share" });
    await userEvent.click(trigger);
    await act(settle);
    expect(content()).toHaveAttribute("data-open");
    await userEvent.click(trigger);
    await act(settle);
    expect(content()).not.toHaveAttribute("data-open");
  });

  it("shares one tooltip between triggers through a controller", async () => {
    const controller = createTooltipController<string>();
    render(
      <>
        <TooltipTrigger controller={controller} payload="Bold">
          B
        </TooltipTrigger>
        <TooltipTrigger controller={controller} payload="Italic">
          I
        </TooltipTrigger>
        <Tooltip controller={controller}>
          <TooltipContent<string>>{(state) => state.payload}</TooltipContent>
        </Tooltip>
      </>,
    );
    await userEvent.tab();
    await userEvent.tab();
    await act(settle);
    expect(content()).toHaveAttribute("data-open");
    expect(content()).toHaveTextContent("Italic");
  });
});
