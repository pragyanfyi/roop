import { act, render, screen } from "@testing-library/react";
import { settle } from "@ui-sdk/core/testing";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  createScrollAreaController,
  ScrollArea,
  ScrollAreaContent,
  ScrollAreaCorner,
  ScrollAreaFade,
  type ScrollAreaProps,
  ScrollAreaScrollbar,
  ScrollAreaScrollToEnd,
  ScrollAreaThumb,
  ScrollAreaViewport,
} from "./scroll-area";

const tags = Array.from({ length: 40 }, (_, index) => `v1.${index}`);

function Tags(props: ScrollAreaProps) {
  return (
    <ScrollArea className="h-72 w-48" {...props}>
      <ScrollAreaViewport role="region" aria-label="Tags">
        <ScrollAreaContent>
          {tags.map((tag) => (
            <div key={tag}>{tag}</div>
          ))}
        </ScrollAreaContent>
      </ScrollAreaViewport>
      <ScrollAreaFade edge="top" />
      <ScrollAreaFade edge="bottom" />
      <ScrollAreaScrollbar />
      <ScrollAreaScrollbar orientation="horizontal">
        <ScrollAreaThumb className="bg-ring" />
      </ScrollAreaScrollbar>
      <ScrollAreaCorner />
      <ScrollAreaScrollToEnd>Jump to the end</ScrollAreaScrollToEnd>
    </ScrollArea>
  );
}

// jsdom has no layout, so give every element a 100px box around 400px of content: both axes
// overflow, and a scroll area sees it as it would in a browser.
function fakeOverflow() {
  const sizes = { clientHeight: 100, clientWidth: 100, scrollHeight: 400, scrollWidth: 400 };
  for (const [name, value] of Object.entries(sizes)) {
    vi.spyOn(HTMLElement.prototype, name as keyof typeof sizes, "get").mockReturnValue(value);
  }
}

function parts() {
  const viewport = screen.getByRole("region", { name: "Tags" });
  const root = viewport.parentElement as HTMLElement;
  const [vertical, horizontal] = root.querySelectorAll<HTMLElement>(
    "[data-slot=scroll-area-scrollbar]",
  );
  return { root, viewport, vertical, horizontal };
}

describe("ScrollArea", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    Reflect.deleteProperty(HTMLElement.prototype, "scrollTo");
  });

  it("scrolls natively in a viewport that fills the root and rings on focus", async () => {
    render(<Tags />);
    await act(settle);
    const { root, viewport } = parts();
    expect(root).toHaveAttribute("data-slot", "scroll-area");
    expect(root).toHaveClass("group/scroll-area", "h-72", "w-48");
    expect(root).toHaveStyle({ position: "relative" });
    expect(viewport).toHaveAttribute("data-slot", "scroll-area-viewport");
    expect(viewport).toHaveClass("size-full", "outline-none", "focus-visible:ring-3");
    expect(viewport).toHaveStyle({ overflow: "auto" });
    expect(viewport.querySelector("[data-slot=scroll-area-content]")).toHaveTextContent("v1.39");
  });

  it("draws thin scrollbars, hidden from screen readers, that fade in when visible", async () => {
    render(<Tags />);
    await act(settle);
    const { vertical, horizontal } = parts();
    expect(vertical).toHaveAttribute("aria-hidden", "true");
    expect(vertical).toHaveAttribute("data-orientation", "vertical");
    expect(vertical).toHaveClass("opacity-0", "data-visible:opacity-100");
    expect(vertical).toHaveClass("data-[orientation=vertical]:w-2.5");
    expect(horizontal).toHaveAttribute("data-orientation", "horizontal");
    expect(horizontal).toHaveClass("data-[orientation=horizontal]:h-2.5");
  });

  it("matches a fade to the surface behind it", () => {
    render(
      <ScrollArea>
        <ScrollAreaFade edge="end" surface="popover" />
      </ScrollArea>,
    );
    const fade = document.querySelector("[data-slot=scroll-area-fade]");
    expect(fade).toHaveClass("from-popover", "end-0", "w-8");
    expect(fade).not.toHaveClass("from-background");
  });

  describe("with overflowing content", () => {
    beforeEach(fakeOverflow);

    it("renders a rounded bg-border thumb by default, and takes a custom one", async () => {
      render(<Tags type="auto" />);
      await act(settle);
      const { root, vertical, horizontal } = parts();
      expect(root).toHaveAttribute("data-overflow-y");
      expect(root).toHaveAttribute("data-overflow-x");
      const thumb = vertical?.querySelector("[data-slot=scroll-area-thumb]");
      expect(thumb).toHaveClass("rounded-full", "bg-border", "data-[orientation=vertical]:w-full");
      expect(thumb).toHaveAttribute("data-orientation", "vertical");
      const custom = horizontal?.querySelector("[data-slot=scroll-area-thumb]");
      expect(custom).toHaveClass("bg-ring");
      expect(custom).not.toHaveClass("bg-border");
    });

    it('shows its scrollbars with type="auto" and hides them on hover type until hovered', async () => {
      const { unmount } = render(<Tags type="auto" />);
      await act(settle);
      expect(parts().vertical).toHaveAttribute("data-visible");
      unmount();

      render(<Tags />);
      await act(settle);
      expect(parts().vertical).not.toHaveAttribute("data-visible");
      expect(parts().vertical).toHaveStyle({ pointerEvents: "none" });
    });

    it("fades the edges with more content past them, and not the one it's at", async () => {
      render(<Tags />);
      await act(settle);
      const { root } = parts();
      expect(root).toHaveAttribute("data-at-y-start");
      expect(root).not.toHaveAttribute("data-at-y-end");
      const [top, bottom] = root.querySelectorAll("[data-slot=scroll-area-fade]");
      expect(top).toHaveAttribute("aria-hidden", "true");
      expect(top).toHaveAttribute("data-edge", "top");
      expect(top).toHaveClass("top-0", "bg-linear-to-b", "from-background");
      expect(top).toHaveClass("group-data-at-y-start/scroll-area:opacity-0");
      expect(bottom).toHaveClass("bottom-0", "group-data-at-y-end/scroll-area:opacity-0");
    });

    it("shows a jump-to-end button away from the end, which scrolls there", async () => {
      const scrollTo = vi.fn();
      HTMLElement.prototype.scrollTo = scrollTo;
      render(<Tags />);
      await act(settle);
      const button = screen.getByRole("button", { name: "Jump to the end" });
      expect(button).toHaveAttribute("type", "button");
      expect(button).toHaveAttribute("data-visible");
      expect(button).toHaveClass("border-input", "rounded-full", "absolute", "bottom-3");
      button.click();
      await act(settle);
      expect(scrollTo).toHaveBeenCalled();
    });

    it("scrolls from a controller and reads where it is", async () => {
      const scrollTo = vi.fn();
      HTMLElement.prototype.scrollTo = scrollTo;
      const controller = createScrollAreaController();
      render(<Tags controller={controller} />);
      await act(settle);
      expect(controller.isAtStart()).toBe(true);
      expect(controller.isAtEnd()).toBe(false);
      act(() => {
        controller.scrollToEnd({ behavior: "instant" });
      });
      expect(scrollTo).toHaveBeenLastCalledWith({ top: 300, behavior: "instant" });
      act(() => {
        controller.scrollToStart({ behavior: "instant" });
      });
      expect(scrollTo).toHaveBeenLastCalledWith({ top: 0, behavior: "instant" });
    });
  });
});
