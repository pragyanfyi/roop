import { formatShortcut } from "@ui-sdk/core";
import { describe, expect, it } from "vitest";

describe("test setup", () => {
  it("pins the platform so shortcut labels are stable", () => {
    expect(formatShortcut("mod+b")).toContain("Ctrl+B");
  });

  it("stubs the popover and animation APIs jsdom lacks", () => {
    const el = document.createElement("div");
    expect(() => el.showPopover()).not.toThrow();
    expect(() => el.hidePopover()).not.toThrow();
    expect(el.getAnimations()).toEqual([]);
  });
});
