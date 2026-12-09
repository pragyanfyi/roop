import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { checkPattern, settle } from "@ui-sdk/core/testing";
import { describe, expect, it, vi } from "vitest";
import {
  Command,
  type CommandData,
  CommandDialog,
  CommandDialogContent,
  CommandDialogTrigger,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandItemIcon,
  CommandItemText,
  CommandList,
  CommandPage,
  type CommandProps,
  CommandSeparator,
  CommandShortcut,
  CommandStatus,
  createCommandController,
} from "./command";

function Palette(props: CommandProps) {
  return (
    <Command {...props}>
      <CommandInput aria-label="Search commands" placeholder="Type a command…" />
      <CommandEmpty />
      <CommandList>
        <CommandGroup>
          <CommandGroupLabel>Suggestions</CommandGroupLabel>
          <CommandItem value="calendar">
            <CommandItemIcon>
              <svg viewBox="0 0 24 24" />
            </CommandItemIcon>
            Calendar
          </CommandItem>
          <CommandItem value="calculator" disabled>
            Calculator
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup>
          <CommandGroupLabel>Settings</CommandGroupLabel>
          <CommandItem value="profile" shortcut="mod+p">
            <CommandItemText>Profile</CommandItemText>
            <CommandShortcut />
          </CommandItem>
          <CommandItem value="billing">Billing</CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  );
}

const input = () => screen.getByRole("combobox", { name: "Search commands" });
const option = (name: string | RegExp) => screen.getByRole("option", { name });

describe("Command", () => {
  // checkPattern's combobox expects Escape to close the popup, but this listbox never closes:
  // Escape clears the search instead. So the combobox wiring is asserted here by hand.
  it("is a combobox over a listbox that's always shown, pointing at the highlighted command", async () => {
    render(<Palette />);
    await act(settle);
    const listbox = screen.getByRole("listbox");
    expect(listbox).toBeVisible();
    expect(input()).toHaveAttribute("aria-expanded", "true");
    expect(input()).toHaveAttribute("aria-controls", listbox.id);
    expect(input()).toHaveAttribute("aria-activedescendant", option(/Calendar/).id);
    await userEvent.type(input(), "bil");
    await userEvent.keyboard("{Escape}");
    expect(input()).toHaveValue("");
    expect(listbox).toBeVisible();
  });

  it("is drawn like shadcn's command: a bordered panel, an input row and accent highlights", async () => {
    render(<Palette />);
    await act(settle);
    const root = input().closest("[data-slot=command]");
    expect(root).toHaveClass("bg-popover", "text-popover-foreground", "rounded-xl", "border");
    expect(input().parentElement).toHaveClass("border-b", "h-12");
    expect(screen.getByText("Suggestions")).toHaveClass("text-xs", "text-muted-foreground");
    const calendar = option(/Calendar/);
    expect(calendar).toHaveClass("rounded-md", "data-highlighted:bg-accent");
    expect(calendar).toHaveAttribute("data-highlighted");
    expect(calendar.querySelector("[data-slot=command-item-icon]")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
  });

  it("shows an item's shortcut as a Kbd in the platform's keys, and runs it from the keyboard", async () => {
    const onAction = vi.fn();
    render(<Palette onAction={onAction} />);
    await act(settle);
    const profile = option(/Profile/);
    expect(profile).toHaveAttribute("aria-keyshortcuts", "Control+P");
    const shortcut = profile.querySelector("kbd");
    expect(shortcut).toHaveTextContent("Ctrl+P");
    expect(shortcut).toHaveClass("bg-muted", "ms-auto");
    await userEvent.keyboard("{Control>}p{/Control}");
    await act(settle);
    expect(onAction).toHaveBeenLastCalledWith("profile", expect.anything());
  });

  it("filters as the user types, marks the match, and hides empty groups and separators", async () => {
    render(<Palette />);
    await userEvent.type(input(), "prof");
    await act(settle);
    expect(option(/Profile/)).toHaveAttribute("data-highlighted");
    expect(screen.queryByRole("option", { name: /Calendar/ })).not.toBeInTheDocument();
    expect(screen.getByText("Suggestions")).not.toBeVisible();
    expect(option(/Profile/).querySelector("mark")).toHaveTextContent("Prof");
  });

  it("shows the empty state while nothing matches", async () => {
    render(<Palette />);
    await userEvent.type(input(), "zzz");
    await act(settle);
    expect(screen.getByText("No results found.")).toBeVisible();
    expect(screen.queryAllByRole("option")).toHaveLength(0);
  });

  it("moves the highlight with the arrow keys, skipping disabled commands, and runs it on Enter", async () => {
    const onAction = vi.fn();
    render(<Palette onAction={onAction} />);
    await userEvent.click(input());
    await userEvent.keyboard("{ArrowDown}");
    expect(option(/Profile/)).toHaveAttribute("data-highlighted");
    expect(option(/Calculator/)).toHaveAttribute("aria-disabled", "true");
    await userEvent.keyboard("{Enter}");
    expect(onAction).toHaveBeenLastCalledWith("profile", expect.anything());
    await userEvent.click(option(/Billing/));
    expect(onAction).toHaveBeenLastCalledWith("billing", expect.anything());
  });

  it("scrolls its list in a ScrollArea that the keyboard doesn't stop on", async () => {
    render(<Palette />);
    await act(settle);
    const scrollArea = screen.getByRole("listbox").closest("[data-slot=scroll-area]");
    expect(scrollArea).toHaveClass("max-h-72");
    expect(scrollArea?.querySelector("[data-slot=scroll-area-viewport]")).toHaveAttribute(
      "tabindex",
      "-1",
    );
  });

  it("renders items given as data with the styled parts, and opens their pages", async () => {
    const onAction = vi.fn();
    const items: CommandData = [
      {
        type: "group",
        label: "General",
        items: [
          { value: "inbox", label: "Open inbox", shortcut: "mod+i" },
          {
            value: "theme",
            label: "Change theme",
            items: [
              { value: "light", label: "Light" },
              { value: "dark", label: "Dark" },
            ],
          },
        ],
      },
    ];
    render(
      <Command items={items} onAction={onAction}>
        <CommandInput aria-label="Search" />
        <CommandList />
      </Command>,
    );
    await act(settle);
    expect(screen.getByText("General")).toHaveClass("text-xs");
    expect(option(/Open inbox/)).toHaveClass("rounded-md");
    expect(option(/Open inbox/).querySelector("kbd")).toHaveTextContent("Ctrl+I");
    await userEvent.click(option(/Change theme/));
    await act(settle);
    expect(option("Dark")).toBeInTheDocument();
    expect(screen.queryByRole("option", { name: /Open inbox/ })).not.toBeInTheDocument();
    await userEvent.click(option("Dark"));
    expect(onAction).toHaveBeenLastCalledWith("dark", expect.anything());
  });

  it("opens a composed page, and goes back with Backspace in the empty field", async () => {
    render(
      <Command>
        <CommandInput aria-label="Search" />
        <CommandList>
          <CommandPage>
            <CommandItem value="team" page="teams">
              Switch team
            </CommandItem>
          </CommandPage>
          <CommandPage value="teams">
            <CommandItem value="acme">Acme</CommandItem>
          </CommandPage>
        </CommandList>
      </Command>,
    );
    await userEvent.click(option("Switch team"));
    await act(settle);
    expect(option("Acme")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("combobox"));
    await userEvent.keyboard("{Backspace}");
    await act(settle);
    expect(option("Switch team")).toBeInTheDocument();
  });

  it("marks the list busy and shows a status line while loading", async () => {
    render(
      <Command status="loading" filter={false}>
        <CommandInput aria-label="Search issues" />
        <CommandStatus>{(state) => (state.loading ? "Loading issues…" : null)}</CommandStatus>
        <CommandList />
      </Command>,
    );
    await act(settle);
    expect(screen.getByRole("listbox")).toHaveAttribute("aria-busy", "true");
    expect(screen.getByText("Loading issues…")).toHaveClass("text-muted-foreground");
  });

  it("is driven from a controller", async () => {
    const controller = createCommandController();
    render(<Palette controller={controller} />);
    await act(settle);
    act(() => {
      controller.setQuery("bil");
    });
    await act(settle);
    expect(input()).toHaveValue("bil");
    expect(option(/Billing/)).toHaveAttribute("data-highlighted");
  });
});

function SearchDialog(props: CommandProps) {
  return (
    <CommandDialog>
      <CommandDialogTrigger shortcut="mod+k">Search…</CommandDialogTrigger>
      <CommandDialogContent title="Search documentation">
        <Palette {...props} />
      </CommandDialogContent>
    </CommandDialog>
  );
}

describe("CommandDialog", () => {
  it("opens from its trigger's shortcut, which the trigger shows as a Kbd", async () => {
    render(<SearchDialog />);
    const trigger = screen.getByRole("button", { name: /Search…/ });
    expect(trigger).toHaveAttribute("aria-keyshortcuts", "Control+K");
    expect(trigger.querySelector("kbd")).toHaveTextContent("Ctrl+K");
    await userEvent.keyboard("{Control>}k{/Control}");
    await act(settle);
    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveAccessibleName("Search documentation");
    expect(dialog).toHaveClass("p-0", "gap-0", "*:data-[slot=command]:border-0");
    expect(dialog).toContainElement(screen.getByRole("combobox"));
    await checkPattern(dialog, "dialog");
  });

  it("closes once a command runs, and returns focus to the trigger", async () => {
    const onAction = vi.fn();
    render(<SearchDialog onAction={onAction} />);
    await userEvent.click(screen.getByRole("button", { name: /Search…/ }));
    await act(settle);
    await userEvent.click(option(/Billing/));
    await act(settle);
    expect(onAction).toHaveBeenLastCalledWith("billing", expect.anything());
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Search…/ })).toHaveFocus();
  });

  it("stays open while a pending command runs, and after one whose onSelect prevents it", async () => {
    let resolve = () => {};
    render(
      <CommandDialog defaultOpen>
        <CommandDialogContent>
          <Command onAction={() => new Promise<void>((done) => (resolve = done))}>
            <CommandInput aria-label="Search" />
            <CommandList>
              <CommandItem value="deploy">Deploy</CommandItem>
              <CommandItem value="noop" onSelect={(event) => event.preventDefault()}>
                Nothing
              </CommandItem>
            </CommandList>
          </Command>
        </CommandDialogContent>
      </CommandDialog>,
    );
    await act(settle);
    await userEvent.click(option("Nothing"));
    await act(settle);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    await userEvent.click(option("Deploy"));
    await act(settle);
    expect(option("Deploy")).toHaveAttribute("data-pending");
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    await act(async () => {
      resolve();
      await settle();
    });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("stays open after a command with closeOnAction={false}", async () => {
    render(
      <CommandDialog defaultOpen closeOnAction={false}>
        <CommandDialogContent>
          <Palette />
        </CommandDialogContent>
      </CommandDialog>,
    );
    await act(settle);
    await userEvent.click(option(/Billing/));
    await act(settle);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });
});
