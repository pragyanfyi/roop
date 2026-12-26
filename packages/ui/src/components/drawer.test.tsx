import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { settle } from "@ui-sdk/core/testing";
import * as React from "react";
import { beforeAll, describe, expect, it, vi } from "vitest";
import {
  createDrawerController,
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerGrip,
  DrawerHandle,
  DrawerHeader,
  DrawerOutlet,
  type DrawerProps,
  DrawerShortcut,
  DrawerTitle,
  DrawerTrigger,
} from "./drawer";

// The sheet moves, and an outlet follows it, with the Web Animations API, which jsdom lacks. A
// finished, inert animation lets them run; the motion itself is for a browser to check.
beforeAll(() => {
  Element.prototype.animate ??= function animate() {
    return Object.assign(new EventTarget(), {
      currentTime: 0,
      startTime: 0,
      playbackRate: 1,
      onfinish: null,
      finished: Promise.resolve(),
      pause() {},
      play() {},
      cancel() {},
      finish() {},
      commitStyles() {},
      updatePlaybackRate() {},
    }) as unknown as Animation;
  };
});

function Sheet({ children, ...props }: DrawerProps) {
  return (
    <Drawer {...props}>
      <DrawerTrigger>Edit profile</DrawerTrigger>
      <DrawerContent>
        <DrawerGrip data-testid="grip" />
        <DrawerHeader>
          <DrawerTitle>Edit profile</DrawerTitle>
          <DrawerDescription>Changes show on your public page.</DrawerDescription>
        </DrawerHeader>
        <DrawerBody>
          <input aria-label="Name" />
        </DrawerBody>
        <DrawerFooter>
          <DrawerClose value="save" variant="default">
            Save
          </DrawerClose>
          <DrawerClose>Cancel</DrawerClose>
        </DrawerFooter>
        {children}
      </DrawerContent>
    </Drawer>
  );
}

async function open(name = "Edit profile") {
  await userEvent.click(screen.getByRole("button", { name }));
  await act(settle);
  return screen.getByRole("dialog", { name });
}

describe("Drawer", () => {
  it("renders a closed outline Button trigger that opens a dialog", async () => {
    render(<Sheet />);
    const trigger = screen.getByRole("button", { name: "Edit profile" });
    expect(trigger).toHaveClass("border-input", "rounded-lg");
    expect(trigger).toHaveAttribute("aria-haspopup", "dialog");
    expect(trigger).toHaveAttribute("data-closed");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    const dialog = await open();
    expect(trigger).toHaveAttribute("data-open");
    expect(trigger).toHaveAttribute("aria-controls", dialog.id);
    expect(dialog).toHaveAttribute("data-open");
  });

  // Not checkPattern(…, "dialog") on the open sheet: its Tab step needs the browser's focus
  // navigation, which jsdom lacks, so focus stays on the content even for the bare ui-sdk primitive.
  // This checks the rest of the pattern by hand.
  it("is a modal dialog, named by its title and described by its description", async () => {
    render(<Sheet />);
    const dialog = await open();
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(dialog).toHaveAccessibleDescription("Changes show on your public page.");
    expect(within(dialog).getByRole("heading", { level: 2, name: "Edit profile" })).toBeVisible();
    expect(dialog).toContainElement(document.activeElement as HTMLElement);
  });

  it("draws the sheet with theme tokens, from the bottom by default", async () => {
    render(<Sheet />);
    const dialog = await open();
    expect(dialog).toHaveClass("bg-popover", "text-popover-foreground", "shadow-edge-lg");
    expect(dialog).toHaveAttribute("data-side", "bottom");
    const backdrops = document.querySelectorAll("[data-slot=drawer-backdrop]");
    expect(backdrops).toHaveLength(1);
    expect(backdrops[0]).toHaveClass("bg-foreground/20", "dark:bg-background/70");
    expect(screen.getByTestId("grip")).toHaveAttribute("aria-hidden", "true");
  });

  it.each([false, "trap-focus"] as const)("has no backdrop with modal={%s}", async (modal) => {
    render(<Sheet modal={modal} />);
    await open();
    expect(document.querySelector("[data-slot=drawer-backdrop]")).toBeNull();
  });

  it("leaves the backdrop out with backdrop={false}", async () => {
    render(
      <Drawer defaultOpen>
        <DrawerContent backdrop={false}>
          <DrawerTitle>Plain</DrawerTitle>
        </DrawerContent>
      </Drawer>,
    );
    await act(settle);
    expect(screen.getByRole("dialog", { name: "Plain" })).toBeInTheDocument();
    expect(document.querySelector("[data-slot=drawer-backdrop]")).toBeNull();
  });

  it.each(["top", "left", "right"] as const)("comes from the %s", async (side) => {
    render(<Sheet side={side} />);
    const dialog = await open();
    expect(dialog).toHaveAttribute("data-side", side);
  });

  it("resolves start and end to a physical side", async () => {
    render(<Sheet side="end" />);
    const dialog = await open();
    expect(dialog).toHaveAttribute("data-side", "right");
  });

  it("closes on Escape and returns focus to the trigger", async () => {
    const onOpenChange = vi.fn();
    render(<Sheet onOpenChange={onOpenChange} />);
    const trigger = screen.getByRole("button", { name: "Edit profile" });
    await open();
    await userEvent.keyboard("{Escape}");
    await act(settle);
    expect(onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: "escape-key" }),
    );
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it("closes from a DrawerClose, reporting its value", async () => {
    const onOpenChange = vi.fn();
    render(<Sheet onOpenChange={onOpenChange} />);
    const dialog = await open();
    const save = within(dialog).getByRole("button", { name: "Save" });
    expect(save).toHaveClass("bg-primary");
    expect(within(dialog).getByRole("button", { name: "Cancel" })).toHaveClass("border-input");
    await userEvent.click(save);
    await act(settle);
    expect(onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: "close-press", returnValue: "save" }),
    );
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("renders an icon close button named Close without children", async () => {
    render(
      <Sheet>
        <DrawerClose />
      </Sheet>,
    );
    const dialog = await open();
    const close = within(dialog).getByRole("button", { name: "Close" });
    expect(close).toHaveClass("size-8", "text-muted-foreground");
    await userEvent.click(close);
    await act(settle);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("keeps the drawer open while a close action is pending", async () => {
    let finish = () => {};
    const action = () =>
      new Promise<void>((resolve) => {
        finish = resolve;
      });
    render(
      <Sheet>
        <DrawerClose action={action}>Submit</DrawerClose>
      </Sheet>,
    );
    const dialog = await open();
    const submit = within(dialog).getByRole("button", { name: "Submit" });
    await userEvent.click(submit);
    await act(settle);
    expect(dialog).toBeInTheDocument();
    expect(submit).toHaveAttribute("data-pending");
    expect(submit).toHaveAttribute("aria-busy", "true");
    await act(async () => finish());
    await act(settle);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("refuses Escape when not dismissible, and reports the attempt", async () => {
    const onDismissAttempt = vi.fn();
    render(<Sheet dismissible={false} onDismissAttempt={onDismissAttempt} />);
    const dialog = await open();
    await userEvent.keyboard("{Escape}");
    await act(settle);
    expect(dialog).toBeInTheDocument();
    expect(onDismissAttempt).toHaveBeenCalledWith(
      expect.objectContaining({ reason: "escape-key" }),
    );
  });

  it("is controlled with open and onOpenChange", async () => {
    function Controlled() {
      const [isOpen, setOpen] = React.useState(false);
      return (
        <>
          <span data-testid="state">{isOpen ? "open" : "closed"}</span>
          <Sheet open={isOpen} onOpenChange={setOpen} />
        </>
      );
    }
    render(<Controlled />);
    await open();
    expect(screen.getByTestId("state")).toHaveTextContent("open");
    await userEvent.keyboard("{Escape}");
    await act(settle);
    expect(screen.getByTestId("state")).toHaveTextContent("closed");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("opens from a controller, with a trigger outside the drawer and a payload", async () => {
    const controller = createDrawerController<string>();
    render(
      <>
        <DrawerTrigger controller={controller} payload="Ada">
          Open Ada
        </DrawerTrigger>
        <Drawer controller={controller}>
          <DrawerContent>
            {({ payload }) => <DrawerTitle>{`Details for ${payload}`}</DrawerTitle>}
          </DrawerContent>
        </Drawer>
      </>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Open Ada" }));
    await act(settle);
    expect(screen.getByRole("dialog", { name: "Details for Ada" })).toBeInTheDocument();
    act(() => {
      controller.close();
    });
    await act(settle);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(controller.isOpen()).toBe(false);
  });

  it("shows the trigger's shortcut, and opens from it", async () => {
    render(
      <Drawer>
        <DrawerTrigger shortcut="mod+k">
          Search
          <DrawerShortcut />
        </DrawerTrigger>
        <DrawerContent>
          <DrawerTitle>Search</DrawerTitle>
        </DrawerContent>
      </Drawer>,
    );
    const trigger = screen.getByRole("button", { name: /Search/ });
    expect(trigger).toHaveAttribute("aria-keyshortcuts", "Control+K");
    expect(within(trigger).getByText(/Ctrl\+K/)).toHaveAttribute("aria-hidden", "true");
    await userEvent.keyboard("{Control>}k{/Control}");
    await act(settle);
    expect(screen.getByRole("dialog", { name: "Search" })).toBeInTheDocument();
  });

  // jsdom lays nothing out, so every snap point measures zero and they merge into one. Moving
  // between them, by drag, handle press or arrow key, is for a browser to check.
  it("has a handle button named Resize that controls the sheet", async () => {
    render(
      <Sheet snapPoints={[0.5, 1]}>
        <DrawerHandle />
      </Sheet>,
    );
    const dialog = await open();
    const handle = within(dialog).getByRole("button", { name: "Resize" });
    expect(handle).toHaveAttribute("type", "button");
    expect(handle).toHaveAttribute("aria-controls", dialog.id);
    expect(handle).toHaveAttribute("data-slot", "drawer-handle");
    expect(handle.firstElementChild).toHaveAttribute("aria-hidden", "true");
    expect(dialog).toHaveAttribute("data-snap-point");
  });

  it("marks an outlet open while the drawer is", async () => {
    const controller = createDrawerController();
    render(
      <>
        <DrawerOutlet controller={controller} data-testid="page" keyframes={{ scale: [1, 0.94] }} />
        <Sheet controller={controller} />
      </>,
    );
    const page = screen.getByTestId("page");
    expect(page).toHaveAttribute("data-closed");
    await open();
    expect(page).toHaveAttribute("data-open");
  });
});
