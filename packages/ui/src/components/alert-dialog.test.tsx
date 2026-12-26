import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { checkPattern, settle } from "@ui-sdk/core/testing";
import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  type AlertDialogContentProps,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  type AlertDialogProps,
  AlertDialogShortcut,
  AlertDialogTitle,
  AlertDialogTrigger,
  createConfirm,
} from "./alert-dialog";

// jsdom has no layout, so every element has empty client rects and ui-sdk's focus trap finds no
// tab stops. Count an element visible unless it's inside something hidden.
Element.prototype.checkVisibility ??= function (this: Element) {
  return !this.closest("[hidden]");
};

function DeleteProject({
  content,
  action,
  ...props
}: AlertDialogProps & {
  content?: AlertDialogContentProps;
  action?: () => unknown;
}) {
  return (
    <AlertDialog {...props}>
      <AlertDialogTrigger variant="destructive">Delete project</AlertDialogTrigger>
      <AlertDialogContent {...content}>
        <AlertDialogHeader>
          <AlertDialogMedia variant="destructive">!</AlertDialogMedia>
          <AlertDialogTitle>Delete this project?</AlertDialogTitle>
          <AlertDialogDescription>
            Its files and history are removed for good.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive" action={action}>
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

// Opens it from the keyboard, as a press with a mouse or touch would focus the dialog itself.
async function open() {
  screen.getByRole("button", { name: "Delete project" }).focus();
  await userEvent.keyboard("{Enter}");
  await act(settle);
  return screen.getByRole("alertdialog");
}

describe("AlertDialog", () => {
  it("draws the trigger like a Button", () => {
    render(<DeleteProject />);
    const trigger = screen.getByRole("button", { name: "Delete project" });
    expect(trigger).toHaveClass("bg-destructive", "text-destructive-foreground", "h-9");
    expect(trigger).toHaveAttribute("data-slot", "alert-dialog-trigger");
  });

  it("follows the alert dialog pattern", async () => {
    render(<DeleteProject />);
    await checkPattern(await open(), "alertdialog");
  });

  it("opens a Card-styled alert dialog over a backdrop, named and described", async () => {
    render(<DeleteProject />);
    expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument();
    const dialog = await open();
    expect(dialog).toHaveAccessibleName("Delete this project?");
    expect(dialog).toHaveAccessibleDescription("Its files and history are removed for good.");
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(dialog).toHaveClass("bg-card", "text-card-foreground", "rounded-xl", "max-w-md");
    expect(within(dialog).getByRole("heading", { level: 2 })).toHaveClass("font-medium");
    const backdrop = document.querySelector("[data-slot=alert-dialog-backdrop]");
    expect(backdrop).toHaveClass("bg-foreground/20", "dark:bg-background/70");
    expect(backdrop).toHaveAttribute("data-open");
  });

  it("leaves the backdrop out with backdrop={false}", async () => {
    render(<DeleteProject content={{ backdrop: false }} />);
    await open();
    expect(document.querySelector("[data-slot=alert-dialog-backdrop]")).not.toBeInTheDocument();
  });

  it("starts focus on Cancel, the least destructive answer", async () => {
    render(<DeleteProject />);
    const dialog = await open();
    expect(within(dialog).getByRole("button", { name: "Cancel" })).toHaveFocus();
  });

  it("draws Cancel as an outline button and the destructive Action as a destructive one", async () => {
    render(<DeleteProject />);
    const dialog = await open();
    expect(within(dialog).getByRole("button", { name: "Cancel" })).toHaveClass("border-input");
    expect(within(dialog).getByRole("button", { name: "Delete" })).toHaveClass("bg-destructive");
  });

  it("reports which answer closed it, and Escape as a dismissal", async () => {
    const onOpenChange = vi.fn();
    render(<DeleteProject onOpenChange={onOpenChange} />);
    let dialog = await open();
    await userEvent.click(within(dialog).getByRole("button", { name: "Delete" }));
    await act(settle);
    expect(onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: "close-press", returnValue: "confirm" }),
    );
    expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument();

    dialog = await open();
    await userEvent.keyboard("{Escape}");
    await act(settle);
    expect(onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: "escape-key" }),
    );
    expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Delete project" })).toHaveFocus();
  });

  it("refuses Escape while not dismissible", async () => {
    const onDismissAttempt = vi.fn();
    render(<DeleteProject dismissible={false} onDismissAttempt={onDismissAttempt} />);
    await open();
    await userEvent.keyboard("{Escape}");
    await act(settle);
    expect(screen.getByRole("alertdialog")).toBeInTheDocument();
    expect(onDismissAttempt).toHaveBeenCalled();
  });

  it("can be controlled", async () => {
    function Controlled() {
      const [open, setOpen] = React.useState(true);
      return (
        <>
          <span data-testid="state">{open ? "open" : "closed"}</span>
          <DeleteProject open={open} onOpenChange={setOpen} />
        </>
      );
    }
    render(<Controlled />);
    await act(settle);
    const dialog = screen.getByRole("alertdialog");
    await userEvent.click(within(dialog).getByRole("button", { name: "Cancel" }));
    await act(settle);
    expect(screen.getByTestId("state")).toHaveTextContent("closed");
    expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument();
  });

  it("keeps it open while an async action runs, then closes", async () => {
    let finish = () => {};
    const action = vi.fn(
      () =>
        new Promise<void>((resolve) => {
          finish = resolve;
        }),
    );
    render(<DeleteProject action={action} />);
    const dialog = await open();
    const confirm = within(dialog).getByRole("button", { name: "Delete" });
    await userEvent.click(confirm);
    await act(settle);
    expect(action).toHaveBeenCalled();
    expect(confirm).toHaveAttribute("data-pending");
    expect(confirm).toHaveAttribute("aria-busy", "true");
    const cancel = within(dialog).getByRole("button", { name: "Cancel" });
    expect(cancel).toHaveAttribute("data-disabled");
    expect(cancel).toHaveClass("data-disabled:opacity-50");
    await act(async () => {
      finish();
      await settle();
    });
    expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument();
  });

  it("resolves createConfirm with the answer", async () => {
    const confirm = createConfirm<{ name: string }>();
    render(
      <AlertDialog controller={confirm.controller}>
        <AlertDialogContent<{ name: string }>>
          {(state) => (
            <>
              <AlertDialogTitle>Delete {state.payload?.name}?</AlertDialogTitle>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction>Delete</AlertDialogAction>
              </AlertDialogFooter>
            </>
          )}
        </AlertDialogContent>
      </AlertDialog>,
    );
    let answer: Promise<boolean> | undefined;
    await act(async () => {
      answer = confirm({ name: "Acme" });
      await settle();
    });
    const dialog = screen.getByRole("alertdialog", { name: "Delete Acme?" });
    await userEvent.click(within(dialog).getByRole("button", { name: "Delete" }));
    await act(settle);
    await expect(answer).resolves.toBe(true);
  });

  it("opens from the trigger's shortcut and shows it", async () => {
    render(
      <AlertDialog>
        <AlertDialogTrigger shortcut="mod+shift+h">
          Clear history
          <AlertDialogShortcut />
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogTitle>Clear history?</AlertDialogTitle>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction>Clear</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>,
    );
    const trigger = screen.getByRole("button", { name: /Clear history/ });
    expect(trigger).toHaveAttribute("aria-keyshortcuts", "Control+Shift+H");
    const shortcut = trigger.querySelector("[data-slot=alert-dialog-shortcut]");
    expect(shortcut).toHaveTextContent("Ctrl+Shift+H");
    expect(shortcut).toHaveAttribute("aria-hidden", "true");
    await userEvent.keyboard("{Control>}{Shift>}h{/Shift}{/Control}");
    await act(settle);
    expect(screen.getByRole("alertdialog", { name: "Clear history?" })).toBeInTheDocument();
  });
});
