import { act, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { settle } from "@ui-sdk/core/testing";
import { describe, expect, it, vi } from "vitest";
import { Field, FieldDescription, FieldError, FieldLabel } from "./field";
import {
  createTriggerMenuController,
  type TriggerDefinition,
  TriggerMenu,
  TriggerMenuContent,
  TriggerMenuEmpty,
  TriggerMenuGroup,
  TriggerMenuGroupLabel,
  TriggerMenuHint,
  TriggerMenuInput,
  TriggerMenuItem,
  TriggerMenuItemIcon,
  TriggerMenuList,
  type TriggerMenuProps,
  TriggerMenuSeparator,
  TriggerMenuStatus,
} from "./trigger-menu";

const people = [
  { value: "hollis", label: "Hollis Grant" },
  { value: "ines", label: "Inès Moreau" },
  { value: "kofi", label: "Kofi Mensah" },
  { value: "wren", label: "Wren Takahashi" },
];

const mentions: TriggerDefinition[] = [{ char: "@", items: people }];

function Message(props: Partial<TriggerMenuProps>) {
  return (
    <TriggerMenu triggers={mentions} {...props}>
      <TriggerMenuInput aria-label="Message" />
    </TriggerMenu>
  );
}

function field() {
  return screen.getByRole("textbox", { name: "Message" }) as HTMLTextAreaElement;
}

// The menu opens only for the user's own edits, and jsdom marks the events Testing Library sends
// as untrusted. Text an input method commits counts as the user's, so type through composition.
// Keys in braces, like `{Enter}`, go through user-event.
async function type(text: string, element: HTMLElement = field()) {
  const input = element as HTMLInputElement | HTMLTextAreaElement;
  if (document.activeElement !== input) act(() => input.focus());
  for (const part of text.split(/(\{[^}]+\})/).filter(Boolean)) {
    if (part.startsWith("{")) {
      await userEvent.keyboard(part);
    } else {
      fireEvent.compositionStart(input);
      const end = input.selectionEnd ?? input.value.length;
      input.setRangeText(part, input.selectionStart ?? end, end, "end");
      fireEvent.input(input, { isComposing: true });
      fireEvent.compositionEnd(input, { data: part });
    }
    await act(settle);
  }
}

function options() {
  return within(screen.getByRole("listbox"))
    .getAllByRole("option")
    .map((option) => option.textContent);
}

describe("TriggerMenu", () => {
  it("renders a textarea that looks like Textarea", () => {
    render(<Message />);
    expect(field().tagName).toBe("TEXTAREA");
    expect(field()).toHaveClass(
      "min-h-16",
      "rounded-lg",
      "border-input",
      "focus-visible:ring-ring/50",
    );
  });

  it("opens at a trigger in a Popover-styled list, and filters as you type", async () => {
    render(<Message />);
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    await type("Hi @");
    const listbox = screen.getByRole("listbox");
    expect(listbox.closest("[data-slot=trigger-menu-content]")).toHaveClass(
      "bg-popover",
      "text-popover-foreground",
      "rounded-xl",
      "shadow-edge-md",
    );
    expect(options()).toEqual(["Hollis Grant", "Inès Moreau", "Kofi Mensah", "Wren Takahashi"]);
    await type("in");
    expect(options()).toEqual(["Inès Moreau"]);
  });

  it("highlights the first match in the accent and inserts it on Enter", async () => {
    render(<Message />);
    await type("Hi @ko");
    const [option] = screen.getAllByRole("option");
    expect(option).toHaveAttribute("data-highlighted");
    expect(option).toHaveClass("data-highlighted:bg-accent");
    await type("{Enter}");
    expect(field().value).toBe("Hi @Kofi Mensah ");
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("moves the highlight with the arrow keys and closes on Escape", async () => {
    render(<Message />);
    await type("@");
    await type("{ArrowDown}");
    expect(screen.getAllByRole("option")[1]).toHaveAttribute("data-highlighted");
    await type("{Escape}");
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    expect(field().value).toBe("@");
    expect(field()).toHaveFocus();
  });

  it("renders a single line that looks like Input", async () => {
    render(
      <TriggerMenu triggers={mentions}>
        <TriggerMenuInput render={<input />} aria-label="Task" />
      </TriggerMenu>,
    );
    const input = screen.getByRole("combobox", { name: "Task" });
    expect(input.tagName).toBe("INPUT");
    expect(input).toHaveClass("h-9");
    expect(input).not.toHaveClass("min-h-16");
    await type("@", input);
    expect(input).toHaveAttribute("aria-expanded", "true");
  });

  it("renders composed content once, wherever it sits", async () => {
    function People() {
      return (
        <TriggerMenuContent>
          <TriggerMenuEmpty />
          <TriggerMenuList>
            <TriggerMenuGroup>
              <TriggerMenuGroupLabel>People</TriggerMenuGroupLabel>
              <TriggerMenuItem value="hollis">Hollis</TriggerMenuItem>
              <TriggerMenuItem value="tomasz" disabled>
                Tomasz
              </TriggerMenuItem>
            </TriggerMenuGroup>
            <TriggerMenuSeparator />
            <TriggerMenuItem value="here" label="here">
              <TriggerMenuItemIcon>
                <svg aria-hidden="true" />
              </TriggerMenuItemIcon>
              Notify everyone
            </TriggerMenuItem>
          </TriggerMenuList>
        </TriggerMenuContent>
      );
    }
    render(
      <TriggerMenu triggers={[{ char: "@" }]}>
        <TriggerMenuInput aria-label="Message" />
        <People />
      </TriggerMenu>,
    );
    await type("@");
    expect(screen.getAllByRole("listbox")).toHaveLength(1);
    expect(screen.getByText("People")).toHaveClass("text-muted-foreground");
    expect(screen.getByRole("option", { name: "Tomasz" })).toHaveAttribute("data-disabled");
    expect(
      screen.getByRole("listbox").querySelector("[data-slot=trigger-menu-separator]"),
    ).toHaveClass("bg-border");
    expect(screen.getByRole("option", { name: "Notify everyone" })).toHaveAttribute(
      "data-has-icon",
    );
    await type("zz");
    expect(screen.getByText("No results found.")).toBeVisible();
  });

  it("asks for a command's arguments with ghost text", async () => {
    const onSelect = vi.fn();
    render(
      <TriggerMenu
        triggers={[
          {
            char: "/",
            boundary: "start",
            items: [
              {
                value: "status",
                label: "status",
                arguments: [
                  { name: "status", hint: "<status>", required: true, items: ["busy", "away"] },
                ],
              },
            ],
          },
        ]}
        onSelect={onSelect}
      >
        <TriggerMenuInput aria-label="Message" />
        <TriggerMenuHint />
      </TriggerMenu>,
    );
    await type("/st");
    await type("{Tab}");
    expect(field().value).toBe("/status ");
    expect(document.querySelector("[data-slot=trigger-menu-hint]")).toHaveTextContent("<status>");
    expect(options()).toEqual(["busy", "away"]);
    await type("{Enter}");
    expect(onSelect).toHaveBeenCalledWith(
      "status",
      expect.objectContaining({ arguments: { status: "busy" } }),
    );
  });

  it("keeps the default status for screen readers only", () => {
    render(
      <TriggerMenu triggers={mentions}>
        <TriggerMenuInput aria-label="Message" />
        <TriggerMenuStatus />
      </TriggerMenu>,
    );
    expect(document.querySelector("[data-slot=trigger-menu-status]")).toHaveClass("sr-only");
  });

  it("inserts at the caret through a controller", async () => {
    const controller = createTriggerMenuController();
    render(<Message controller={controller} />);
    await type("Due ");
    act(() => controller.insert("Friday"));
    expect(field().value).toBe("Due Friday");
  });

  it("takes a Field's label, description, invalid and disabled state", () => {
    render(
      <>
        <Field invalid>
          <FieldLabel>Comment</FieldLabel>
          <TriggerMenu triggers={mentions}>
            <TriggerMenuInput />
          </TriggerMenu>
          <FieldDescription>Mention a teammate.</FieldDescription>
          <FieldError>Required.</FieldError>
        </Field>
        <Field disabled>
          <FieldLabel>Notes</FieldLabel>
          <TriggerMenu triggers={mentions}>
            <TriggerMenuInput />
          </TriggerMenu>
        </Field>
      </>,
    );
    const comment = screen.getByRole("textbox", { name: "Comment" });
    expect(comment).toHaveAccessibleDescription(/Mention a teammate\./);
    expect(comment).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByRole("textbox", { name: "Notes" })).toBeDisabled();
  });
});
