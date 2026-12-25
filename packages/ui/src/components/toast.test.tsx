import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { settle } from "@ui-sdk/core/testing";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  createToaster,
  Toast,
  ToastAction,
  ToastClose,
  ToastContent,
  ToastDescription,
  ToastIcon,
  ToastRegion,
  type ToastRegionProps,
  ToastTitle,
  toast,
} from "./toast";

// Each test gets its own queue, so toasts don't carry over between them.
function setup(props: Partial<ToastRegionProps> = {}) {
  const toaster = createToaster<React.ReactNode>();
  const view = render(<ToastRegion toaster={toaster} {...props} />);
  const show = async (run: () => unknown) => {
    act(() => {
      run();
    });
    await act(settle);
  };
  return { toaster, show, ...view };
}

const region = () => screen.getByRole("region", { name: "Notifications" });

describe("Toast", () => {
  afterEach(() => {
    act(() => toast.dismiss());
  });

  it("is a Notifications landmark only while it has toasts, laid out as a stack", async () => {
    const { container, toaster, show } = setup();
    const section = container.ownerDocument.querySelector("[data-slot=toast-region]");
    expect(section).toHaveClass("toast-stack", "w-sm", "p-4");
    expect(section).toHaveAttribute("data-side", "bottom");
    expect(section).toHaveAttribute("data-align", "end");
    expect(screen.queryByRole("region")).toBeNull();
    await show(() => toaster("Event created", { description: "Friday at 10:00 AM" }));
    expect(region()).toHaveAttribute("aria-keyshortcuts", "F6");
    const item = within(region()).getByRole("listitem");
    expect(item).toHaveClass("bg-popover", "text-popover-foreground", "border", "rounded-xl");
    expect(item).toHaveClass("select-none", "focus-visible:ring-ring/50");
    expect(item).toHaveAttribute("data-type", "default");
    expect(item).toHaveAttribute("data-front");
    expect(item).toHaveAccessibleName("Event created");
    expect(item).toHaveAccessibleDescription("Friday at 10:00 AM");
    expect(within(item).getByText("Friday at 10:00 AM")).toHaveClass("text-muted-foreground");
  });

  it("shows toasts from the shared toast(), newest first", async () => {
    render(<ToastRegion />);
    act(() => {
      toast("First");
      toast("Second");
    });
    await act(settle);
    const items = within(region()).getAllByRole("listitem");
    expect(items.map((item) => item.textContent)).toEqual(["Second", "First"]);
  });

  it("draws an icon for each type, with errors in the destructive color", async () => {
    const { toaster, show } = setup({ maxVisible: 6 });
    await show(() => toaster("Plain"));
    expect(document.querySelector("[data-slot=toast-icon]")).toBeNull();
    await show(() => {
      toaster.success("Saved");
      toaster.info("Heads up");
      toaster.warning("Careful");
      toaster.error("Failed");
      toaster.loading("Uploading");
    });
    const icons = [...document.querySelectorAll("[data-slot=toast-icon]")];
    expect(icons.map((icon) => icon.getAttribute("data-type"))).toEqual([
      "loading",
      "error",
      "warning",
      "info",
      "success",
    ]);
    expect(icons[1]).toHaveClass("text-destructive");
    expect(icons[2]).toHaveClass("text-foreground");
    expect(icons[0]?.querySelector("[data-slot=spinner]")).toBeInTheDocument();
    for (const icon of icons) expect(icon).toHaveAttribute("aria-hidden", "true");
  });

  it("runs the action and dismisses the toast", async () => {
    const onAction = vi.fn();
    const onDismiss = vi.fn();
    const { toaster, show } = setup();
    await show(() =>
      toaster("Message archived", { action: { label: "Undo", onAction }, onDismiss }),
    );
    const undo = screen.getByRole("button", { name: "Undo" });
    expect(undo).toHaveClass("bg-primary", "h-7", "text-xs");
    await userEvent.click(undo);
    await act(settle);
    expect(onAction).toHaveBeenCalled();
    expect(onDismiss.mock.calls[0]?.[0]).toMatchObject({ reason: "action" });
    expect(screen.queryByRole("listitem")).toBeNull();
  });

  it("renders an action with an href as a link", async () => {
    const { toaster, show } = setup();
    await show(() => toaster("Invite sent", { action: { label: "View", href: "#invites" } }));
    expect(screen.getByRole("link", { name: "View" })).toHaveAttribute("href", "#invites");
  });

  it("keeps the toast open, pending, while an action's Promise runs", async () => {
    let finish = () => {};
    const { toaster, show } = setup();
    await show(() =>
      toaster("Draft deleted", {
        action: {
          label: "Restore",
          onAction: () => new Promise<void>((resolve) => (finish = resolve)),
        },
      }),
    );
    await userEvent.click(screen.getByRole("button", { name: "Restore" }));
    await act(settle);
    const restore = screen.getByRole("button", { name: "Restore" });
    expect(restore).toHaveAttribute("data-pending");
    expect(restore).toHaveAttribute("aria-busy", "true");
    expect(restore).toHaveClass("data-pending:opacity-70");
    await act(async () => finish());
    await act(settle);
    expect(screen.queryByRole("listitem")).toBeNull();
  });

  it("draws cancel as an outline button that runs onCancel and closes the toast", async () => {
    const onCancel = vi.fn();
    const { toaster, show } = setup();
    await show(() =>
      toaster("Delete 3 files?", {
        action: { label: "Delete" },
        cancel: { label: "Cancel", onCancel },
      }),
    );
    const cancel = screen.getByRole("button", { name: "Cancel" });
    expect(cancel).toHaveClass("border-input", "h-7");
    await userEvent.click(cancel);
    await act(settle);
    expect(onCancel).toHaveBeenCalled();
    expect(screen.queryByRole("listitem")).toBeNull();
  });

  it("adds a close button with closeButton, except on toasts that can't be dismissed", async () => {
    const { toaster, show } = setup({ closeButton: true });
    await show(() => toaster("Closable"));
    await show(() => toaster("Stuck", { dismissible: false }));
    const [stuck, closable] = screen.getAllByRole("listitem");
    if (!stuck || !closable) throw new Error("Expected two toasts");
    expect(within(stuck).queryByRole("button")).toBeNull();
    const close = within(closable).getByRole("button", { name: "Close" });
    expect(close).toHaveClass("size-6", "text-muted-foreground");
    await userEvent.click(close);
    await act(settle);
    expect(screen.getAllByRole("listitem")).toHaveLength(1);
  });

  it("moves focus to the newest toast with F6, and dismisses the focused toast with Escape", async () => {
    const onDismiss = vi.fn();
    const { toaster, show } = setup();
    render(<button type="button">Page</button>);
    const page = screen.getByRole("button", { name: "Page" });
    act(() => page.focus());
    await show(() => toaster("Older"));
    await show(() => toaster("Newer", { onDismiss }));
    await userEvent.keyboard("{F6}");
    const newest = screen.getByRole("listitem", { name: "Newer" });
    expect(newest).toHaveFocus();
    await userEvent.keyboard("{Escape}");
    await act(settle);
    expect(onDismiss.mock.calls[0]?.[0]).toMatchObject({ reason: "escape-key" });
    expect(screen.getByRole("listitem", { name: "Older" })).toHaveFocus();
    await userEvent.keyboard("{F6}");
    expect(page).toHaveFocus();
  });

  it("takes a side, an alignment, a shortcut and a label", async () => {
    const { toaster, show } = setup({
      side: "top",
      align: "center",
      shortcut: "alt+t",
      "aria-label": "Alerts",
    });
    await show(() => toaster("Hello"));
    const section = screen.getByRole("region", { name: "Alerts" });
    expect(section).toHaveAttribute("data-side", "top");
    expect(section).toHaveAttribute("data-align", "center");
    expect(section).toHaveAttribute("aria-keyshortcuts", "Alt+T");
  });

  it("shows up to maxVisible toasts, and expands with expanded", async () => {
    const { toaster, show } = setup({ maxVisible: 2, expanded: true });
    await show(() => {
      toaster("One");
      toaster("Two");
      toaster("Three");
    });
    const items = screen.getAllByRole("listitem");
    expect(items.map((item) => item.textContent)).toEqual(["Three", "Two"]);
    expect(region()).toHaveAttribute("data-expanded");
    for (const item of items) expect(item).toHaveAttribute("data-expanded");
  });

  it("turns a promise's loading toast into a success or an error", async () => {
    const { toaster, show } = setup();
    let resolve: (value: string) => void = () => {};
    await show(() =>
      toaster.promise(new Promise<string>((done) => (resolve = done)), {
        loading: "Saving…",
        success: (name) => `Saved ${name}`,
        error: "Could not save",
      }),
    );
    expect(screen.getByRole("listitem")).toHaveAttribute("data-type", "loading");
    await act(async () => resolve("report.pdf"));
    await act(settle);
    const item = screen.getByRole("listitem");
    expect(item).toHaveAttribute("data-type", "success");
    expect(item).toHaveTextContent("Saved report.pdf");
  });

  it("updates a toast in place by id, and dismisses it", async () => {
    const { toaster, show } = setup();
    await show(() => toaster.loading("Uploading…", { id: "upload" }));
    await show(() => toaster.update("upload", { title: "Uploaded", type: "success" }));
    expect(screen.getByRole("listitem")).toHaveTextContent("Uploaded");
    expect(screen.getAllByRole("listitem")).toHaveLength(1);
    await show(() => toaster.dismiss("upload"));
    expect(screen.queryByRole("listitem")).toBeNull();
  });

  it("renders your own toasts from the parts", async () => {
    const toaster = createToaster<React.ReactNode>();
    render(
      <ToastRegion toaster={toaster}>
        {(data) => (
          <Toast className="gap-4" data-testid="custom">
            <ToastIcon type="info" />
            <ToastContent>
              <ToastTitle />
              <ToastDescription>{`From ${String(data.data)}`}</ToastDescription>
            </ToastContent>
            <ToastAction onAction={() => {}}>Reply</ToastAction>
            <ToastClose>Dismiss</ToastClose>
          </Toast>
        )}
      </ToastRegion>,
    );
    act(() => {
      toaster("New message", { data: "Ada" });
    });
    await act(settle);
    const item = screen.getByTestId("custom");
    expect(item).toHaveClass("gap-4");
    expect(item).toHaveAccessibleName("New message");
    expect(item).toHaveAccessibleDescription("From Ada");
    expect(item.querySelector("[data-slot=toast-icon]")).toHaveAttribute("data-type", "info");
    expect(within(item).getByRole("button", { name: "Reply" })).toBeInTheDocument();
    expect(within(item).getByRole("button", { name: "Dismiss" })).toBeInTheDocument();
  });
});
