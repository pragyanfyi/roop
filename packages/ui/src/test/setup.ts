import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { setPlatform } from "@ui-sdk/core/testing";
import { afterEach } from "vitest";

// Fix shortcut labels (⌘ vs Ctrl) so tests pass the same on every machine.
setPlatform("other");

// jsdom lacks the popover and animation APIs ui-sdk popups call. These stubs
// let them mount; they don't exercise native popup or animation behavior.
HTMLElement.prototype.showPopover ??= () => {};
HTMLElement.prototype.hidePopover ??= () => {};
Element.prototype.getAnimations ??= () => [];
// A Menu scrolls the highlighted item into view as the arrow keys move. jsdom doesn't scroll.
Element.prototype.scrollIntoView ??= () => {};
// A Drawer measures its sheet and re-measures on resize. jsdom lays nothing out, so there's nothing
// to observe.
globalThis.ResizeObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
};
// A Trigger Menu inside a Token Input anchors at the caret, measured from a Range, which jsdom
// can't measure. An empty rect lets it place itself.
Range.prototype.getBoundingClientRect ??= () => new DOMRect();
Range.prototype.getClientRects ??= () => Object.assign([], { item: () => null }) as DOMRectList;
document.head.append(
  Object.assign(document.createElement("style"), {
    textContent: "[popover] { display: block !important }",
  }),
);

afterEach(() => {
  cleanup();
});
