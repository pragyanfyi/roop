import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { checkPattern, settle } from "@ui-sdk/core/testing";
import { useState } from "react";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import {
  createDialogController,
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  type DialogContentProps,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  type DialogProps,
  DialogShortcut,
  DialogTitle,
  DialogTrigger,
} from "./dialog";
import { Field, FieldLabel } from "./field";
import { Input } from "./input";

function Example({
  content,
  ...props
}: Omit<DialogProps, "children"> & { content?: Omit<DialogContentProps, "children"> }) {
  return (
    <Dialog {...props}>
      <DialogTrigger>Edit profile</DialogTrigger>
      <DialogContent {...content}>
        <DialogHeader>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>Change how others see you.</DialogDescription>
        </DialogHeader>
        <DialogBody>
          <Field>
            <FieldLabel>Name</FieldLabel>
            <Input defaultValue="Ada" />
          </Field>
        </DialogBody>
        <DialogFooter>
          <DialogClose>Cancel</DialogClose>
          <DialogClose variant="default" value="save">
            Save
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

async function open() {
  await userEvent.click(screen.getByRole("button", { name: "Edit profile" }));
  await act(settle);
  return screen.getByRole("dialog", { name: "Edit profile" });
}

// jsdom lays nothing out, so every element has no client rects and ui-sdk finds nothing it can
// tab to: focus would stay on the content and the focus trap would have no stops. Treat elements
// as visible here, so checkPattern can drive Tab through the dialog as a browser would.
const checkVisibility = Element.prototype.checkVisibility;
beforeAll(() => {
  Element.prototype.checkVisibility = () => true;
});
afterAll(() => {
  Element.prototype.checkVisibility = checkVisibility;
});

describe("Dialog", () => {
  it("renders only the trigger while closed, styled as an outline Button", () => {
    render(<Example />);
    const trigger = screen.getByRole("button", { name: "Edit profile" });
    expect(trigger).toHaveAttribute("aria-haspopup", "dialog");
    expect(trigger).toHaveClass("border-input");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("opens a modal dialog named by its title and described by its description", async () => {
    render(<Example />);
    const dialog = await open();
    expect(dialog).toHaveAttribute("aria-modal", "true");
    const description = within(dialog).getByText("Change how others see you.");
    expect(dialog).toHaveAttribute("aria-describedby", description.id);
    const title = within(dialog).getByRole("heading", { level: 2, name: "Edit profile" });
    expect(dialog).toHaveAttribute("aria-labelledby", title.id);
    expect(within(dialog).getByRole("textbox", { name: "Name" })).toHaveFocus();
    // Drives Tab and Shift+Tab around the focus trap, and Escape.
    await checkPattern(dialog, "dialog");
  });

  it("draws the content like a Popover over a backdrop, in the chosen size", async () => {
    render(<Example content={{ size: "xl" }} />);
    const dialog = await open();
    expect(dialog).toHaveClass("bg-popover", "text-popover-foreground", "max-w-2xl");
    expect(dialog).toHaveAttribute("data-size", "xl");
    const backdrop = document.querySelector('[data-slot="dialog-backdrop"]');
    expect(backdrop).toHaveClass("bg-foreground/20", "dark:bg-background/70");
  });

  it("leaves out the backdrop with backdrop={false}", async () => {
    render(<Example content={{ backdrop: false }} />);
    await open();
    expect(document.querySelector('[data-slot="dialog-backdrop"]')).toBeNull();
  });

  it("closes with the X button and returns focus to the trigger", async () => {
    const onOpenChange = vi.fn();
    render(<Example onOpenChange={onOpenChange} />);
    const dialog = await open();
    await userEvent.click(within(dialog).getByRole("button", { name: "Close" }));
    await act(settle);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Edit profile" })).toHaveFocus();
    expect(onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: "close-press" }),
    );
  });

  it("names the X button with closeLabel, or leaves it out", async () => {
    const { unmount } = render(<Example content={{ closeLabel: "Fermer" }} />);
    let dialog = await open();
    expect(within(dialog).getByRole("button", { name: "Fermer" })).toBeInTheDocument();
    unmount();
    render(<Example content={{ showCloseButton: false }} />);
    dialog = await open();
    expect(within(dialog).queryByRole("button", { name: "Close" })).not.toBeInTheDocument();
    expect(dialog).not.toHaveAttribute("data-closable");
  });

  it("closes on Escape", async () => {
    render(<Example />);
    await open();
    await userEvent.keyboard("{Escape}");
    await act(settle);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Edit profile" })).toHaveFocus();
  });

  it("refuses Escape when not dismissible, but a Close still closes it", async () => {
    const onDismissAttempt = vi.fn();
    render(<Example dismissible={false} onDismissAttempt={onDismissAttempt} />);
    const dialog = await open();
    await userEvent.keyboard("{Escape}");
    await act(settle);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(onDismissAttempt).toHaveBeenCalledWith(
      expect.objectContaining({ reason: "escape-key" }),
    );
    await userEvent.click(within(dialog).getByRole("button", { name: "Cancel" }));
    await act(settle);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("reports a Close's value as the returnValue", async () => {
    const onOpenChange = vi.fn();
    render(<Example onOpenChange={onOpenChange} />);
    const dialog = await open();
    await userEvent.click(within(dialog).getByRole("button", { name: "Save" }));
    await act(settle);
    expect(onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: "close-press", returnValue: "save" }),
    );
  });

  it("can be controlled", async () => {
    function Controlled() {
      const [open, setOpen] = useState(true);
      return (
        <>
          <p>{open ? "open" : "closed"}</p>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Controlled</DialogTitle>
              </DialogHeader>
            </DialogContent>
          </Dialog>
        </>
      );
    }
    render(<Controlled />);
    await act(settle);
    const dialog = screen.getByRole("dialog", { name: "Controlled" });
    await userEvent.click(within(dialog).getByRole("button", { name: "Close" }));
    await act(settle);
    expect(screen.getByText("closed")).toBeInTheDocument();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("opens from a controller, passing a payload to the content", async () => {
    const controller = createDialogController<string>();
    render(
      <Dialog controller={controller}>
        <DialogContent<string>>
          {(state) => (
            <DialogHeader>
              <DialogTitle>Rename {state.payload}</DialogTitle>
            </DialogHeader>
          )}
        </DialogContent>
      </Dialog>,
    );
    await act(async () => {
      controller.open({ payload: "notes.txt" });
      await settle();
    });
    expect(screen.getByRole("dialog", { name: "Rename notes.txt" })).toBeInTheDocument();
  });

  it("opens with its trigger's shortcut, which it shows", async () => {
    render(
      <Dialog>
        <DialogTrigger shortcut="mod+j">
          New contact <DialogShortcut />
        </DialogTrigger>
        <DialogContent>
          <DialogTitle>New contact</DialogTitle>
        </DialogContent>
      </Dialog>,
    );
    const trigger = screen.getByRole("button", { name: /New contact/ });
    expect(trigger).toHaveAttribute("aria-keyshortcuts", "Control+J");
    expect(trigger).toHaveTextContent("Ctrl+J");
    await userEvent.keyboard("{Control>}j{/Control}");
    await act(settle);
    expect(screen.getByRole("dialog", { name: "New contact" })).toBeInTheDocument();
  });

  it("lays out the header, body and footer", async () => {
    render(<Example />);
    const dialog = await open();
    const header = dialog.querySelector('[data-slot="dialog-header"]');
    const body = dialog.querySelector('[data-slot="dialog-body"]');
    const footer = dialog.querySelector('[data-slot="dialog-footer"]');
    expect(header).toHaveClass("px-6");
    expect(body).toHaveClass("overflow-y-auto", "min-h-0");
    // Room for a field's focus ring, which the scrolling body would clip.
    expect(body).toHaveClass("-my-1", "py-1");
    expect(footer).toHaveClass("flex-col-reverse", "sm:justify-end");
  });
});
