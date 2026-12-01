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
document.head.append(
  Object.assign(document.createElement("style"), {
    textContent: "[popover] { display: block !important }",
  }),
);

afterEach(() => {
  cleanup();
});
