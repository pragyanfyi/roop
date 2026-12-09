"use client";

import { useSyncExternalStore } from "react";
import { STORAGE_KEY } from "@/lib/color-scheme-script";

// The reader's light, dark or system choice, the same as the playground's
// (apps/playground/src/color-scheme.ts). It's saved in localStorage and applied as the `.dark`
// class on <html>. `colorSchemeScript` (lib/color-scheme-script.ts) runs in the root layout's
// <head>, so the saved choice is applied before first paint and a dark page never flashes light.
export type ColorScheme = "light" | "dark" | "system";

const CHANGE_EVENT = "roop-color-scheme-change";

declare global {
  interface Window {
    __applyColorScheme?: () => void;
  }
}

function read(): ColorScheme {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch {}
  return "system";
}

function subscribe(onChange: () => void) {
  // `storage` fires when another tab changes it.
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

export function setColorScheme(scheme: ColorScheme) {
  try {
    if (scheme === "system") localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, scheme);
  } catch {}
  window.__applyColorScheme?.();
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

// The saved choice, or null on the server and during hydration, when it isn't known yet. The
// page's colors are already right by then, from the head script.
export function useColorScheme(): ColorScheme | null {
  return useSyncExternalStore(subscribe, read, () => null);
}
