import { act, fireEvent, render, screen } from "@testing-library/react";
import { settle } from "@ui-sdk/core/testing";
import * as React from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  createResizableController,
  Resizable,
  ResizableHandle,
  type ResizableHandleProps,
  ResizablePanel,
  type ResizablePanelProps,
  type ResizableProps,
  type ResizableStorage,
  resizableStorageKey,
} from "./resizable";

function Split({
  files,
  handle,
  ...props
}: ResizableProps & { files?: ResizablePanelProps; handle?: ResizableHandleProps }) {
  return (
    <Resizable data-testid="group" {...props}>
      <ResizablePanel id="files" defaultSize={30} minSize={20} {...files}>
        {files?.children ?? "Files"}
      </ResizablePanel>
      <ResizableHandle aria-label="Resize files" {...handle} />
      <ResizablePanel id="editor" minSize={20}>
        Editor
      </ResizablePanel>
    </Resizable>
  );
}

// The group lays its panels out in a microtask after they mount.
async function mount(ui: React.ReactElement) {
  const result = render(ui);
  await act(settle);
  return result;
}

const handle = (name = "Resize files") => screen.getByRole("separator", { name });
const panel = (id: string) => document.getElementById(id) as HTMLElement;
const size = (id: string) => panel(id).style.getPropertyValue("--resizable-panel-size");

function press(key: string, init: KeyboardEventInit = {}, target = handle()) {
  fireEvent.keyDown(target, { key, ...init });
  fireEvent.keyUp(target, { key, ...init });
}

// jsdom has no layout, so lay a horizontal group out from its panels' sizes in 1000px: a handle is
// 1px wide, where the panels before it end.
function fakeLayout() {
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (
    this: HTMLElement,
  ) {
    const width = (el: Element) =>
      Number.parseFloat((el as HTMLElement).style.getPropertyValue("--resizable-panel-size")) * 10;
    if (this.dataset.slot === "resizable-panel") return new DOMRect(0, 0, width(this), 100);
    if (this.dataset.slot === "resizable-handle") {
      return new DOMRect(width(this.previousElementSibling as Element), 0, 1, 100);
    }
    return new DOMRect(0, 0, 1000, 100);
  });
}

function pointer(type: string, target: Element, clientX: number, buttons = 1) {
  const event = new MouseEvent(type, { bubbles: true, cancelable: true, clientX, buttons });
  Object.assign(event, { pointerId: 1, pointerType: "mouse", isPrimary: true });
  fireEvent(target, event);
}

describe("Resizable", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
  });

  it("names a separator that reads the size and bounds of the panel before it", async () => {
    await mount(<Split />);
    expect(handle()).toHaveAttribute("tabindex", "0");
    expect(handle()).toHaveAttribute("aria-orientation", "vertical");
    expect(handle()).toHaveAttribute("aria-controls", "files");
    expect(handle()).toHaveAttribute("aria-valuenow", "30");
    expect(handle()).toHaveAttribute("aria-valuemin", "20");
    expect(handle()).toHaveAttribute("aria-valuemax", "80");
    // The panel without a defaultSize takes the rest.
    expect(size("editor")).toBe("70%");
  });

  it("moves a handle with the arrow keys, by step and largeStep, within the bounds", async () => {
    await mount(<Split step={2} largeStep={20} files={{ maxSize: 60 }} />);
    press("ArrowRight");
    expect(size("files")).toBe("32%");
    press("ArrowLeft");
    press("ArrowRight", { shiftKey: true });
    expect(size("files")).toBe("50%");
    press("ArrowDown");
    expect(size("files")).toBe("50%");
    press("End");
    expect(size("files")).toBe("60%");
    press("Home");
    expect(size("files")).toBe("20%");
  });

  it("stacks panels when vertical, moved with Up and Down", async () => {
    await mount(<Split orientation="vertical" />);
    expect(screen.getByTestId("group")).toHaveAttribute("data-orientation", "vertical");
    expect(handle()).toHaveAttribute("aria-orientation", "horizontal");
    press("ArrowDown");
    expect(size("files")).toBe("31%");
    press("ArrowRight");
    expect(size("files")).toBe("31%");
  });

  it("swaps the arrow keys in right-to-left layouts", async () => {
    await mount(
      <div dir="rtl">
        <Split />
      </div>,
    );
    press("ArrowLeft");
    expect(size("files")).toBe("31%");
  });

  it("drags a handle, marks it while dragging and commits once", async () => {
    fakeLayout();
    const onLayoutChange = vi.fn();
    const onLayoutCommit = vi.fn();
    await mount(<Split onLayoutChange={onLayoutChange} onLayoutCommit={onLayoutCommit} />);
    // From 4px beside the line, over the panel.
    pointer("pointerdown", panel("files"), 296);
    pointer("pointermove", handle(), 346);
    pointer("pointermove", handle(), 396);
    await act(settle);
    expect(handle()).toHaveAttribute("data-dragging");
    expect(screen.getByTestId("group")).toHaveAttribute("data-dragging");
    expect(onLayoutCommit).not.toHaveBeenCalled();
    pointer("pointerup", handle(), 396, 0);
    await act(settle);
    expect(handle()).not.toHaveAttribute("data-dragging");
    expect(size("files")).toBe("40%");
    expect(onLayoutChange).toHaveBeenLastCalledWith(
      [40, 60],
      expect.objectContaining({ reason: "drag" }),
    );
    expect(onLayoutCommit).toHaveBeenCalledExactlyOnceWith(
      [40, 60],
      expect.objectContaining({ reason: "drag" }),
    );
  });

  it("puts a handle back where it started on a double-click", async () => {
    const onLayoutCommit = vi.fn();
    await mount(<Split onLayoutCommit={onLayoutCommit} />);
    press("End");
    expect(size("files")).toBe("80%");
    fireEvent.doubleClick(handle());
    expect(size("files")).toBe("30%");
    expect(onLayoutCommit).toHaveBeenLastCalledWith(
      [30, 70],
      expect.objectContaining({ reason: "handle-reset" }),
    );
  });

  it("collapses a collapsible panel with Enter or a double-click, and restores its size", async () => {
    await mount(<Split files={{ collapsible: true }} />);
    press("ArrowRight");
    press("Enter");
    expect(panel("files")).toHaveAttribute("data-collapsed");
    expect(panel("files")).toHaveAttribute("inert");
    expect(size("files")).toBe("0%");
    press("Enter");
    expect(panel("files")).not.toHaveAttribute("data-collapsed");
    expect(size("files")).toBe("31%");
    fireEvent.doubleClick(handle());
    expect(panel("files")).toHaveAttribute("data-collapsed");
  });

  it("keeps a panel collapsed to a size in reach", async () => {
    await mount(<Split files={{ collapsible: true, collapsedSize: 5 }} />);
    press("Home");
    expect(size("files")).toBe("5%");
    expect(panel("files")).toHaveAttribute("data-collapsed");
    expect(panel("files")).not.toHaveAttribute("inert");
  });

  it("passes a move on past a panel at its minimum, up to a disabled handle", async () => {
    const mail = (disabled: boolean) => (
      <Resizable defaultLayout={[30, 30, 40]}>
        <ResizablePanel id="folders" minSize={20} />
        <ResizableHandle aria-label="Resize folders" disabled={disabled} />
        <ResizablePanel id="inbox" minSize={20} />
        <ResizableHandle aria-label="Resize inbox" />
        <ResizablePanel id="message" minSize={20} />
      </Resizable>
    );
    const { unmount } = await mount(mail(false));
    press("Home", {}, handle("Resize inbox"));
    press("ArrowLeft", { shiftKey: true }, handle("Resize inbox"));
    expect([size("folders"), size("inbox"), size("message")]).toEqual(["20%", "20%", "60%"]);
    unmount();

    await mount(mail(true));
    expect(handle("Resize folders")).toHaveAttribute("aria-disabled", "true");
    expect(handle("Resize folders")).not.toHaveAttribute("tabindex");
    press("ArrowLeft", { shiftKey: true }, handle("Resize inbox"));
    press("ArrowLeft", { shiftKey: true }, handle("Resize inbox"));
    expect([size("folders"), size("inbox"), size("message")]).toEqual(["30%", "20%", "50%"]);
  });

  it("fixes every handle when disabled", async () => {
    await mount(<Split disabled />);
    expect(screen.getByTestId("group")).toHaveAttribute("data-disabled");
    expect(handle()).not.toHaveAttribute("tabindex");
    press("ArrowRight");
    fireEvent.doubleClick(handle());
    expect(size("files")).toBe("30%");
  });

  it("nests a group in a panel, each with its own layout", async () => {
    await mount(
      <Resizable>
        <ResizablePanel id="files" defaultSize={30} />
        <ResizableHandle aria-label="Resize files" />
        <ResizablePanel id="main">
          <Resizable orientation="vertical">
            <ResizablePanel id="editor" defaultSize={60} />
            <ResizableHandle aria-label="Resize editor" />
            <ResizablePanel id="terminal" />
          </Resizable>
        </ResizablePanel>
      </Resizable>,
    );
    press("ArrowDown", {}, handle("Resize editor"));
    expect(size("editor")).toBe("61%");
    expect(size("files")).toBe("30%");
    press("ArrowRight");
    expect(size("files")).toBe("31%");
    expect(size("editor")).toBe("61%");
  });

  it("follows a controlled layout, and keeps it when a change is canceled", async () => {
    function Controlled() {
      const [layout, setLayout] = React.useState([30, 70]);
      return (
        <>
          <button type="button" onClick={() => setLayout([50, 50])}>
            Split evenly
          </button>
          <Split
            layout={layout}
            onLayoutChange={(next, details) => {
              if ((next[0] ?? 0) > 50) details.cancel();
              else setLayout(next);
            }}
          />
        </>
      );
    }
    await mount(<Controlled />);
    press("ArrowRight");
    await act(settle);
    expect(size("files")).toBe("31%");
    fireEvent.click(screen.getByRole("button", { name: "Split evenly" }));
    await act(settle);
    expect(size("files")).toBe("50%");
    press("ArrowRight");
    await act(settle);
    expect(size("files")).toBe("50%");
  });

  it("resizes and collapses through a controller", async () => {
    const controller = createResizableController();
    const onLayoutChange = vi.fn();
    await mount(
      <Split
        controller={controller}
        onLayoutChange={onLayoutChange}
        files={{ collapsible: true }}
      />,
    );
    act(() => void controller.resize("files", 45));
    expect(controller.getLayout()).toEqual([45, 55]);
    expect(onLayoutChange).toHaveBeenLastCalledWith(
      [45, 55],
      expect.objectContaining({ reason: "imperative" }),
    );
    act(() => void controller.collapse("files"));
    expect(controller.isCollapsed("files")).toBe(true);
    act(() => void controller.expand(0));
    expect(controller.getLayout()).toEqual([45, 55]);
    act(() => void controller.setLayout([25, 75]));
    expect(size("files")).toBe("25%");
  });

  it("saves its layout under autoSaveId and restores it", async () => {
    const { unmount } = await mount(<Split autoSaveId="test" />);
    press("ArrowRight", { shiftKey: true });
    expect(JSON.parse(localStorage.getItem(resizableStorageKey("test")) ?? "")).toEqual({
      "files,editor": [40, 60],
    });
    unmount();
    await mount(<Split autoSaveId="test" />);
    expect(size("files")).toBe("40%");
  });

  it("saves to a storage of your own", async () => {
    const saved = new Map<string, string>();
    const storage: ResizableStorage = {
      getItem: (key) => saved.get(key) ?? null,
      setItem: (key, value) => saved.set(key, value),
    };
    await mount(<Split autoSaveId="test" storage={storage} />);
    press("ArrowRight");
    expect(saved.get(resizableStorageKey("test"))).toBe('{"files,editor":[31,69]}');
    expect(localStorage).toHaveLength(0);
  });

  it("shows a grip only when asked, hidden from screen readers, or your own children", async () => {
    const { rerender } = await mount(<Split />);
    expect(handle()).toBeEmptyDOMElement();
    rerender(<Split handle={{ grip: true }} />);
    expect(handle().firstElementChild).toHaveAttribute("aria-hidden", "true");
    rerender(<Split handle={{ grip: true, children: <i data-testid="own" /> }} />);
    expect(handle().children).toHaveLength(1);
    expect(screen.getByTestId("own")).toBeInTheDocument();
  });

  it("passes state to a panel's children function and merges classes", async () => {
    await mount(
      <Split
        className="h-72"
        files={{ className: "overflow-auto", children: (state) => `${state.size}%` }}
      />,
    );
    expect(panel("files")).toHaveTextContent("30%");
    press("ArrowRight");
    await act(settle);
    expect(panel("files")).toHaveTextContent("31%");
    expect(panel("files")).toHaveClass("overflow-auto");
    expect(panel("files")).not.toHaveClass("overflow-hidden");
    expect(screen.getByTestId("group")).toHaveClass("h-72", "w-full");
    expect(screen.getByTestId("group")).not.toHaveClass("h-full");
  });
});
