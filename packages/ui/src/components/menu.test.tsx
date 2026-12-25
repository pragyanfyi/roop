import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { checkPattern, settle } from "@ui-sdk/core/testing";
import { describe, expect, it, vi } from "vitest";
import {
  createMenuController,
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuContextTrigger,
  type MenuData,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuItemIcon,
  type MenuProps,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
} from "./menu";

function Actions(props: Omit<MenuProps, "children">) {
  return (
    <Menu {...props}>
      <MenuTrigger>Actions</MenuTrigger>
      <MenuContent>
        <MenuGroup>
          <MenuGroupLabel>File</MenuGroupLabel>
          <MenuItem value="rename">
            <MenuItemIcon>
              <svg viewBox="0 0 24 24" />
            </MenuItemIcon>
            Rename
          </MenuItem>
          <MenuItem value="duplicate" shortcut="mod+d">
            Duplicate
          </MenuItem>
          <MenuItem value="archive" disabled>
            Archive
          </MenuItem>
        </MenuGroup>
        <MenuSeparator />
        <MenuSub>
          <MenuSubTrigger>Move to</MenuSubTrigger>
          <MenuSubContent>
            <MenuItem value="inbox">Inbox</MenuItem>
            <MenuItem value="trash">Trash</MenuItem>
          </MenuSubContent>
        </MenuSub>
        <MenuSeparator />
        <MenuItem value="delete" destructive>
          Delete
        </MenuItem>
      </MenuContent>
    </Menu>
  );
}

function View() {
  return (
    <Menu>
      <MenuTrigger>View</MenuTrigger>
      <MenuContent>
        <MenuCheckboxItem value="status-bar" defaultChecked>
          Status bar
        </MenuCheckboxItem>
        <MenuCheckboxItem value="minimap">Minimap</MenuCheckboxItem>
        <MenuSeparator />
        <MenuRadioGroup defaultValue="comfortable">
          <MenuGroupLabel>Density</MenuGroupLabel>
          <MenuRadioItem value="compact">Compact</MenuRadioItem>
          <MenuRadioItem value="comfortable">Comfortable</MenuRadioItem>
        </MenuRadioGroup>
      </MenuContent>
    </Menu>
  );
}

async function open(name = "Actions") {
  await userEvent.click(screen.getByRole("button", { name }));
  await act(settle);
  return screen.getByRole("menu");
}

const item = (name: string | RegExp) => screen.getByRole("menuitem", { name });

describe("Menu", () => {
  it("opens a menu that follows the menu pattern", async () => {
    render(<Actions />);
    await checkPattern(await open(), "menu");
  });

  it("draws the trigger as an outline Button and the menu like a Popover", async () => {
    render(<Actions />);
    const trigger = screen.getByRole("button", { name: "Actions" });
    expect(trigger).toHaveClass("border", "border-input");
    expect(trigger).toHaveAttribute("aria-haspopup", "menu");
    const menu = await open();
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(menu).toHaveClass(
      "bg-popover",
      "text-popover-foreground",
      "rounded-xl",
      "shadow-edge-md",
    );
    expect(menu).toHaveClass("data-starting-style:opacity-0", "duration-(--duration-fast)");
    expect(screen.getByText("File")).toHaveClass("text-xs", "text-muted-foreground");
    expect(document.querySelector("[data-slot=menu-separator]")).toHaveClass("h-px", "bg-border");
  });

  it("highlights items in the accent, and marks which items have an icon", async () => {
    render(<Actions />);
    screen.getByRole("button", { name: "Actions" }).focus();
    await userEvent.keyboard("{Enter}");
    await act(settle);
    const menu = screen.getByRole("menu");
    expect(menu).toHaveAttribute("data-has-icons");
    const rename = item("Rename");
    expect(rename).toHaveAttribute("data-highlighted");
    expect(rename).toHaveClass("data-highlighted:bg-accent", "rounded-md");
    expect(rename.querySelector("[data-slot=menu-item-icon]")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
    // styles.css lines up items without an icon from these attributes. jsdom can't apply its
    // @scope rule, so the padding itself was checked in a browser.
    expect(rename).toHaveAttribute("data-has-icon");
    expect(item(/Duplicate/)).not.toHaveAttribute("data-has-icon");
  });

  it("runs an item through onAction and closes", async () => {
    const onAction = vi.fn();
    render(<Actions onAction={onAction} />);
    await open();
    await userEvent.click(item("Rename"));
    await act(settle);
    expect(onAction).toHaveBeenCalledWith("rename", expect.anything());
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("shows an item's shortcut once, as a Kbd in the platform's keys", async () => {
    render(<Actions />);
    await open();
    const duplicate = item(/Duplicate/);
    expect(duplicate).toHaveAttribute("aria-keyshortcuts", "Control+D");
    expect(duplicate).toHaveAccessibleName("Duplicate");
    const kbd = duplicate.querySelector("kbd");
    expect(kbd).toHaveTextContent("Ctrl+D");
    expect(kbd).toHaveClass("bg-muted", "ms-auto");
    // ui-sdk's own shortcut text is hidden, so the keys show once.
    expect(duplicate).toHaveClass("*:data-[slot=menu-shortcut]:hidden");
  });

  it("keeps a disabled item focusable but doesn't run it", async () => {
    const onAction = vi.fn();
    render(<Actions onAction={onAction} />);
    await open();
    const archive = item("Archive");
    expect(archive).toHaveAttribute("aria-disabled", "true");
    expect(archive).toHaveClass("data-disabled:opacity-50");
    fireEvent.click(archive);
    await act(settle);
    expect(onAction).not.toHaveBeenCalled();
  });

  it("draws a destructive item in the destructive color", async () => {
    render(<Actions />);
    await open();
    const remove = item("Delete");
    expect(remove).toHaveAttribute("data-destructive");
    expect(remove).toHaveClass("data-destructive:text-destructive");
  });

  it("opens a submenu with ArrowRight and runs its items", async () => {
    const onAction = vi.fn();
    render(<Actions onAction={onAction} />);
    await open();
    const moveTo = item("Move to");
    expect(moveTo).toHaveAttribute("aria-haspopup", "menu");
    expect(moveTo.querySelector("svg")).toHaveClass("ms-auto", "rtl:-scale-x-100");
    moveTo.focus();
    await userEvent.keyboard("{ArrowRight}");
    await act(settle);
    expect(item("Inbox")).toHaveFocus();
    expect(item("Inbox").closest("[data-slot=menu-content]")).toHaveAttribute("data-nested");
    await userEvent.keyboard("{Enter}");
    await act(settle);
    expect(onAction).toHaveBeenCalledWith("inbox", expect.anything());
  });

  it("toggles checkbox items and picks one radio item, staying open", async () => {
    render(<View />);
    await open("View");
    const status = screen.getByRole("menuitemcheckbox", { name: "Status bar" });
    const minimap = screen.getByRole("menuitemcheckbox", { name: "Minimap" });
    expect(status).toHaveAttribute("aria-checked", "true");
    expect(status.querySelector("[data-slot=menu-item-indicator]")).toBeInTheDocument();
    expect(minimap).toHaveClass("ps-8");
    await userEvent.click(minimap);
    await act(settle);
    expect(minimap).toHaveAttribute("aria-checked", "true");
    const compact = screen.getByRole("menuitemradio", { name: "Compact" });
    await userEvent.click(compact);
    await act(settle);
    expect(compact).toHaveAttribute("aria-checked", "true");
    expect(screen.getByRole("menuitemradio", { name: "Comfortable" })).toHaveAttribute(
      "aria-checked",
      "false",
    );
    expect(screen.getByRole("menu")).toBeInTheDocument();
  });

  it("opens a context menu on a right-click", async () => {
    const onAction = vi.fn();
    render(
      <Menu onAction={onAction}>
        <MenuContextTrigger tabIndex={0}>Right-click here</MenuContextTrigger>
        <MenuContent>
          <MenuItem value="reload">Reload</MenuItem>
        </MenuContent>
      </Menu>,
    );
    fireEvent.contextMenu(screen.getByText("Right-click here"), { clientX: 20, clientY: 20 });
    await act(settle);
    await userEvent.click(item("Reload"));
    expect(onAction).toHaveBeenCalledWith("reload", expect.anything());
  });

  it("renders a menu given as data with the styled parts", async () => {
    const onAction = vi.fn();
    const onCheckedChange = vi.fn();
    const items: MenuData = [
      { value: "open", label: "Open", shortcut: "mod+o" },
      { type: "separator" },
      { type: "checkbox", value: "toolbar", label: "Toolbar", defaultChecked: true },
      {
        type: "radio-group",
        name: "sort",
        label: "Sort by",
        defaultValue: "name",
        items: [
          { value: "name", label: "Name" },
          { value: "date", label: "Date" },
        ],
      },
      { type: "submenu", label: "Share", items: ["Copy link", "Email"] },
      { value: "delete", label: "Delete", destructive: true },
    ];
    render(
      <Menu items={items} onAction={onAction} onCheckedChange={onCheckedChange}>
        <MenuTrigger>File</MenuTrigger>
        <MenuContent />
      </Menu>,
    );
    await open("File");
    expect(item(/Open/).querySelector("kbd")).toHaveTextContent("Ctrl+O");
    expect(item("Delete")).toHaveAttribute("data-destructive");
    expect(screen.getByText("Sort by")).toHaveClass("text-muted-foreground");
    expect(screen.getByRole("menuitemradio", { name: "Name" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
    expect(item("Share")).toHaveAttribute("aria-haspopup", "menu");
    await userEvent.click(screen.getByRole("menuitemcheckbox", { name: "Toolbar" }));
    expect(onCheckedChange).toHaveBeenCalledWith(
      false,
      expect.objectContaining({ value: "toolbar" }),
    );
  });

  it("runs a data menu's shortcuts while it's closed", async () => {
    const onAction = vi.fn();
    render(
      <Menu items={[{ value: "save", label: "Save", shortcut: "mod+s" }]} onAction={onAction}>
        <MenuTrigger>File</MenuTrigger>
        <MenuContent />
      </Menu>,
    );
    await userEvent.keyboard("{Control>}s{/Control}");
    await act(settle);
    expect(onAction).toHaveBeenCalledWith("save", expect.anything());
  });

  it("opens from a controller with a payload for the content", async () => {
    const controller = createMenuController<{ name: string }>();
    render(
      <Menu controller={controller}>
        <MenuTrigger controller={controller} payload={{ name: "Roadmap.pdf" }}>
          Row actions
        </MenuTrigger>
        <MenuContent<{ name: string }>>
          {(state) => <MenuItem value="open">Open {state.payload?.name}</MenuItem>}
        </MenuContent>
      </Menu>,
    );
    await open("Row actions");
    expect(item("Open Roadmap.pdf")).toBeInTheDocument();
    act(() => {
      controller.close();
    });
    await act(settle);
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });
});
