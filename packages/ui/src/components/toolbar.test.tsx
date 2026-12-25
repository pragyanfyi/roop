import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { checkPattern, settle } from "@ui-sdk/core/testing";
import { describe, expect, it, vi } from "vitest";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "./menu";
import { Select, SelectContent, SelectItem, SelectTrigger } from "./select";
import { Toggle, ToggleGroup } from "./toggle";
import {
  createToolbarController,
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarInput,
  ToolbarLink,
  type ToolbarProps,
  ToolbarSeparator,
} from "./toolbar";

function Editor({
  onAction,
  onLink,
  ...props
}: Omit<ToolbarProps, "children"> & {
  onAction?: (value: string) => void;
  onLink?: () => void;
}) {
  return (
    <>
      <button type="button">Before</button>
      <Toolbar aria-label="Formatting" {...props}>
        <Select defaultValue="paragraph">
          <ToolbarButton
            render={<SelectTrigger />}
            aria-label="Block type"
            size="sm"
            className="w-32"
          />
          <SelectContent>
            <SelectItem value="paragraph">Paragraph</SelectItem>
            <SelectItem value="heading">Heading</SelectItem>
          </SelectContent>
        </Select>
        <ToolbarSeparator />
        <ToggleGroup multiple aria-label="Text style" size="sm">
          <Toggle value="bold" aria-label="Bold" />
          <Toggle value="italic" aria-label="Italic" />
        </ToggleGroup>
        <ToolbarSeparator />
        <ToggleGroup aria-label="Alignment" defaultValue={["start"]} deselectable={false}>
          <Toggle value="start" aria-label="Align start" />
          <Toggle value="end" aria-label="Align end" />
        </ToggleGroup>
        <Menu onAction={onAction}>
          <ToolbarButton render={<MenuTrigger variant="ghost" />} size="sm">
            Insert
          </ToolbarButton>
          <MenuContent>
            <MenuItem value="image">Image</MenuItem>
            <MenuItem value="table">Table</MenuItem>
          </MenuContent>
        </Menu>
        <ToolbarButton size="sm" onClick={onLink}>
          Link
        </ToolbarButton>
        <ToolbarButton size="sm" disabled>
          Comment
        </ToolbarButton>
      </Toolbar>
      <button type="button">After</button>
    </>
  );
}

const focused = () => document.activeElement;
const button = (name: string) => screen.getByRole("button", { name });

describe("Toolbar", () => {
  // Without the select: its trigger keeps Home and End for its own list, as a field does.
  it("follows the toolbar pattern", async () => {
    render(
      <Toolbar aria-label="Formatting">
        <ToggleGroup multiple aria-label="Text style">
          <Toggle value="bold" aria-label="Bold" />
          <Toggle value="italic" aria-label="Italic" />
        </ToggleGroup>
        <ToolbarSeparator />
        <Menu>
          <ToolbarButton render={<MenuTrigger variant="ghost" />}>Insert</ToolbarButton>
          <MenuContent>
            <MenuItem value="image">Image</MenuItem>
          </MenuContent>
        </Menu>
        <ToolbarButton>Link</ToolbarButton>
      </Toolbar>,
    );
    await checkPattern(screen.getByRole("toolbar", { name: "Formatting" }), "toolbar");
  });

  it("draws a bordered strip of flat items in Toggle's look", () => {
    render(<Editor />);
    const toolbar = screen.getByRole("toolbar");
    expect(toolbar).toHaveAttribute("data-slot", "toolbar");
    expect(toolbar).toHaveClass("flex", "w-fit", "rounded-lg", "border", "bg-background");
    const link = button("Link");
    expect(link).toHaveAttribute("data-slot", "toolbar-button");
    expect(link).toHaveClass("h-8", "min-w-8", "bg-transparent", "hover:bg-muted");
    expect(link).not.toHaveClass("border-input");
    const separators = toolbar.querySelectorAll("[data-slot=toolbar-separator]");
    expect(separators).toHaveLength(2);
    for (const separator of separators) {
      expect(separator).toHaveAttribute("role", "separator");
      expect(separator).toHaveAttribute("data-orientation", "vertical");
      expect(separator).toHaveClass("bg-border", "data-[orientation=vertical]:w-px");
    }
  });

  it("restyles a menu or select trigger rendered through ToolbarButton", () => {
    render(<Editor />);
    const insert = button("Insert");
    expect(insert).toHaveAttribute("data-slot", "menu-trigger");
    expect(insert).toHaveClass("h-8", "data-open:bg-accent");
    expect(insert).not.toHaveClass("h-10", "border-input");
    const select = screen.getByRole("combobox", { name: "Block type" });
    expect(select).toHaveClass("h-8", "w-32");
    expect(select).not.toHaveClass("h-10", "w-full");
  });

  it("is one tab stop, with arrows through selects, toggle groups, menus and buttons", async () => {
    render(<Editor />);
    button("Before").focus();
    await userEvent.tab();
    expect(screen.getByRole("combobox", { name: "Block type" })).toHaveFocus();
    const order = ["Bold", "Italic", "Align start", "Align end", "Insert", "Link", "Comment"];
    for (const name of order) {
      await userEvent.keyboard("{ArrowRight}");
      expect(button(name)).toHaveFocus();
    }
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("combobox", { name: "Block type" })).toHaveFocus();
    await userEvent.keyboard("{ArrowLeft}");
    expect(button("Comment")).toHaveFocus();
    await userEvent.keyboard("{Home}");
    expect(screen.getByRole("combobox", { name: "Block type" })).toHaveFocus();
    // The select trigger keeps End for its own list, so step off it first.
    await userEvent.keyboard("{ArrowRight}{End}");
    expect(button("Comment")).toHaveFocus();
    await userEvent.tab();
    expect(button("After")).toHaveFocus();
  });

  it("returns to the item focused last, and arrows never press a toggle", async () => {
    render(<Editor />);
    button("Bold").focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(button("Italic")).toHaveFocus();
    expect(button("Bold")).toHaveAttribute("aria-pressed", "false");
    expect(button("Italic")).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    expect(button("Italic")).toHaveAttribute("aria-pressed", "true");
    await userEvent.tab();
    expect(button("After")).toHaveFocus();
    await userEvent.tab({ shift: true });
    expect(button("Italic")).toHaveFocus();
  });

  it("opens a menu with ArrowDown and returns focus to its trigger after a choice", async () => {
    const onAction = vi.fn();
    render(<Editor onAction={onAction} />);
    button("Insert").focus();
    await userEvent.keyboard("{ArrowDown}");
    await act(settle);
    expect(screen.getByRole("menuitem", { name: "Image" })).toHaveFocus();
    expect(button("Insert")).toHaveAttribute("data-open");
    await userEvent.keyboard("{ArrowDown}{Enter}");
    await act(settle);
    expect(onAction).toHaveBeenCalledWith("table", expect.anything());
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    expect(button("Insert")).toHaveFocus();
  });

  it("keeps a disabled item reachable but inert", async () => {
    const onClick = vi.fn();
    render(
      <Toolbar aria-label="Review">
        <ToolbarButton>Reply</ToolbarButton>
        <ToolbarButton disabled onClick={onClick}>
          Archive
        </ToolbarButton>
        <ToolbarButton disabled focusableWhenDisabled={false}>
          Delete
        </ToolbarButton>
        <ToolbarButton>Share</ToolbarButton>
      </Toolbar>,
    );
    button("Reply").focus();
    await userEvent.keyboard("{ArrowRight}");
    const archive = button("Archive");
    expect(archive).toHaveFocus();
    expect(archive).toHaveAttribute("aria-disabled", "true");
    expect(archive).toHaveClass("data-disabled:opacity-50");
    await userEvent.keyboard("{Enter}");
    expect(onClick).not.toHaveBeenCalled();
    await userEvent.keyboard("{ArrowRight}");
    expect(button("Share")).toHaveFocus();
  });

  it("disables every item in a disabled group, toggles included", () => {
    render(
      <Toolbar aria-label="Edit">
        <ToolbarGroup aria-label="History" disabled>
          <ToolbarButton>Undo</ToolbarButton>
          <Toggle aria-label="Bold" />
        </ToolbarGroup>
        <ToolbarButton>Copy</ToolbarButton>
      </Toolbar>,
    );
    const group = screen.getByRole("group", { name: "History" });
    expect(group).toHaveAttribute("data-slot", "toolbar-group");
    expect(group).toHaveClass("flex", "gap-1");
    expect(button("Undo")).toHaveAttribute("aria-disabled", "true");
    expect(button("Bold")).toHaveAttribute("aria-disabled", "true");
    expect(button("Copy")).not.toHaveAttribute("aria-disabled");
  });

  it("disables every item in a disabled toolbar and keeps its tab stop", async () => {
    render(<Editor disabled />);
    button("Before").focus();
    await userEvent.tab();
    expect(screen.getByRole("toolbar")).toContainElement(focused() as HTMLElement);
    for (const name of ["Bold", "Insert", "Link"]) {
      expect(button(name)).toHaveAttribute("aria-disabled", "true");
    }
  });

  it("moves with Up and Down when vertical, with separators running across", async () => {
    render(
      <Toolbar aria-label="Canvas" orientation="vertical">
        <ToggleGroup orientation="vertical" aria-label="Tool" defaultValue={["select"]}>
          <Toggle value="select" aria-label="Select" />
          <Toggle value="draw" aria-label="Draw" />
        </ToggleGroup>
        <ToolbarSeparator />
        <ToolbarButton aria-label="Delete" />
      </Toolbar>,
    );
    const toolbar = screen.getByRole("toolbar");
    expect(toolbar).toHaveAttribute("aria-orientation", "vertical");
    expect(toolbar).toHaveClass("data-[orientation=vertical]:flex-col");
    expect(screen.getByRole("separator")).toHaveAttribute("data-orientation", "horizontal");
    button("Select").focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(button("Select")).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    expect(button("Draw")).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    expect(button("Delete")).toHaveFocus();
    await userEvent.keyboard("{ArrowUp}");
    expect(button("Draw")).toHaveFocus();
  });

  it("draws a field as roop's Input, keeping Home and End for its caret", async () => {
    render(
      <Toolbar aria-label="Search">
        <ToolbarButton>Prev</ToolbarButton>
        <ToolbarInput aria-label="Find" defaultValue="roop" />
        <ToolbarLink href="#help">Help</ToolbarLink>
      </Toolbar>,
    );
    const find = screen.getByRole("textbox", { name: "Find" });
    expect(find).toHaveClass("rounded-lg", "border-input", "w-40");
    expect(find).not.toHaveClass("w-full");
    button("Prev").focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(find).toHaveFocus();
    await userEvent.keyboard("{Home}");
    expect(find).toHaveFocus();
    expect((find as HTMLInputElement).selectionStart).toBe(0);
    await userEvent.keyboard("{End}{ArrowRight}");
    const link = screen.getByRole("link", { name: "Help" });
    expect(link).toHaveFocus();
    expect(link).toHaveAttribute("data-slot", "toolbar-link");
    expect(link).toHaveClass("hover:bg-muted");
  });

  it("focuses the item focused last from a controller", async () => {
    const controller = createToolbarController();
    render(<Editor controller={controller} />);
    act(() => controller.focus());
    expect(screen.getByRole("combobox", { name: "Block type" })).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}{ArrowRight}");
    button("After").focus();
    act(() => controller.focus());
    expect(button("Italic")).toHaveFocus();
  });
});
