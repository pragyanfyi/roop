import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { checkPattern, settle } from "@ui-sdk/core/testing";
import { describe, expect, it, vi } from "vitest";
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuItem,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
} from "./menu";
import { createMenubarController, Menubar, type MenubarProps, MenubarTrigger } from "./menubar";

function App({
  onAction,
  ...props
}: Omit<MenubarProps, "children"> & { onAction?: (value: string) => void }) {
  return (
    <Menubar aria-label="Application" {...props}>
      <Menu onAction={onAction}>
        <MenubarTrigger>File</MenubarTrigger>
        <MenuContent>
          <MenuItem value="new" shortcut="mod+n">
            New
          </MenuItem>
          <MenuSub>
            <MenuSubTrigger>Open recent</MenuSubTrigger>
            <MenuSubContent>
              <MenuItem value="roadmap">Roadmap</MenuItem>
            </MenuSubContent>
          </MenuSub>
          <MenuSeparator />
          <MenuItem value="close">Close</MenuItem>
        </MenuContent>
      </Menu>
      <Menu onAction={onAction}>
        <MenubarTrigger>Edit</MenubarTrigger>
        <MenuContent>
          <MenuItem value="undo">Undo</MenuItem>
          <MenuItem value="redo">Redo</MenuItem>
        </MenuContent>
      </Menu>
      <Menu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenuContent>
          <MenuCheckboxItem value="ruler">Show ruler</MenuCheckboxItem>
          <MenuRadioGroup defaultValue="system">
            <MenuRadioItem value="light">Light</MenuRadioItem>
            <MenuRadioItem value="system">System</MenuRadioItem>
          </MenuRadioGroup>
        </MenuContent>
      </Menu>
      <Menu>
        <MenubarTrigger disabled>Help</MenubarTrigger>
        <MenuContent>
          <MenuItem value="docs">Docs</MenuItem>
        </MenuContent>
      </Menu>
    </Menubar>
  );
}

const trigger = (name: string) => screen.getByRole("menuitem", { name });

describe("Menubar", () => {
  it("follows the menubar pattern", async () => {
    render(<App />);
    await checkPattern(screen.getByRole("menubar", { name: "Application" }), "menubar");
  });

  it("draws a bordered bar with flat triggers that take the accent while open", async () => {
    render(<App />);
    const bar = screen.getByRole("menubar");
    expect(bar).toHaveAttribute("data-slot", "menubar");
    expect(bar).toHaveClass("flex", "rounded-lg", "border", "bg-background", "shadow-xs");
    const file = trigger("File");
    expect(file).toHaveClass("rounded-md", "text-sm", "data-open:bg-accent");
    expect(file).not.toHaveClass("border-input");
    await userEvent.click(file);
    await act(settle);
    expect(file).toHaveAttribute("data-open");
    expect(bar).toHaveAttribute("data-open");
  });

  it("is one tab stop, with arrows between the triggers", async () => {
    render(<App />);
    await userEvent.tab();
    expect(trigger("File")).toHaveFocus();
    expect(trigger("Edit")).toHaveAttribute("tabindex", "-1");
    await userEvent.keyboard("{ArrowRight}");
    expect(trigger("Edit")).toHaveFocus();
    await userEvent.keyboard("{End}");
    expect(trigger("Help")).toHaveFocus();
    await userEvent.keyboard("{Home}");
    expect(trigger("File")).toHaveFocus();
  });

  it("opens a menu with roop's Menu parts, and moves between open menus with the arrows", async () => {
    render(<App />);
    trigger("File").focus();
    await userEvent.keyboard("{ArrowDown}");
    await act(settle);
    const menu = screen.getByRole("menu");
    expect(menu).toHaveAttribute("data-slot", "menu-content");
    expect(menu).toHaveClass("bg-popover", "rounded-xl");
    expect(screen.getByRole("menuitem", { name: /New/ })).toHaveFocus();
    expect(menu.querySelector("[data-slot=kbd]")).toBeInTheDocument();
    await userEvent.keyboard("{ArrowRight}");
    await act(settle);
    expect(screen.getByRole("menuitem", { name: "Undo" })).toHaveFocus();
    expect(trigger("Edit")).toHaveAttribute("aria-expanded", "true");
    expect(trigger("File")).toHaveAttribute("aria-expanded", "false");
    await userEvent.keyboard("{Escape}");
    await act(settle);
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    expect(screen.getByRole("menubar")).toContainElement(document.activeElement as HTMLElement);
  });

  it("enters a submenu with the arrow toward it", async () => {
    render(<App />);
    trigger("File").focus();
    await userEvent.keyboard("{ArrowDown}{ArrowDown}");
    expect(screen.getByRole("menuitem", { name: "Open recent" })).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    await act(settle);
    expect(screen.getByRole("menuitem", { name: "Roadmap" })).toHaveFocus();
  });

  it("switches menus when pointing at another trigger while one is open", async () => {
    render(<App />);
    await userEvent.click(trigger("File"));
    await act(settle);
    await userEvent.hover(trigger("Edit"));
    await act(settle);
    expect(trigger("Edit")).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("menuitem", { name: "Undo" })).toBeInTheDocument();
  });

  it("runs the chosen item and returns focus to its trigger", async () => {
    const onAction = vi.fn();
    render(<App onAction={onAction} />);
    await userEvent.click(trigger("Edit"));
    await act(settle);
    await userEvent.click(screen.getByRole("menuitem", { name: "Redo" }));
    await act(settle);
    expect(onAction).toHaveBeenCalledWith("redo", expect.anything());
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    expect(trigger("Edit")).toHaveFocus();
  });

  it("keeps a disabled trigger focusable but closed", async () => {
    render(<App />);
    const help = trigger("Help");
    expect(help).toHaveAttribute("aria-disabled", "true");
    expect(help).toHaveClass("data-disabled:opacity-50");
    help.focus();
    await userEvent.keyboard("{ArrowDown}");
    await act(settle);
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("stacks the triggers when vertical", () => {
    render(<App orientation="vertical" />);
    const bar = screen.getByRole("menubar");
    expect(bar).toHaveAttribute("data-orientation", "vertical");
    expect(bar).toHaveClass("data-[orientation=vertical]:flex-col");
  });

  it("focuses and closes from a controller", async () => {
    const controller = createMenubarController();
    render(<App controller={controller} />);
    act(() => controller.focus());
    expect(trigger("File")).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await act(settle);
    expect(controller.isOpen()).toBe(true);
    act(() => {
      controller.close();
    });
    await act(settle);
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });
});
