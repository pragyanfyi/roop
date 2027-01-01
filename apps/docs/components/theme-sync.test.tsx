// @vitest-environment jsdom

import { act, cleanup, render } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { findTheme, removeTheme, resetTheme, setTheme, type Theme } from "@/lib/theme";
import { ThemeSync } from "./theme-sync";

const { toastError } = vi.hoisted(() => ({ toastError: vi.fn() }));
vi.mock("@roop/ui", () => ({ toast: { error: toastError } }));
vi.mock("next/navigation", () => ({
  usePathname: () => window.location.pathname,
  useSearchParams: () => new URLSearchParams(window.location.search),
}));

const LINK = "/docs?theme=tweakcn-abc123";
const shared = {
  name: "Shared",
  cssVars: {
    theme: { "font-sans": "sans-serif" },
    light: { card: "white", radius: "1rem" },
  },
};
const shownTheme = () => document.documentElement.dataset.theme;
const asked = () => new URLSearchParams(window.location.search).get("theme");
const wait = (ms: number) => act(() => vi.advanceTimersByTimeAsync(ms));

let answer: (response: Response) => void;

beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal(
    "fetch",
    vi.fn(
      () =>
        new Promise<Response>((resolve) => {
          answer = resolve;
        }),
    ),
  );
});

afterEach(() => {
  cleanup();
  removeTheme("tweakcn-abc123");
  resetTheme();
  delete document.documentElement.dataset.theme;
  toastError.mockReset();
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

it("wears a built-in theme from the link and saves it", async () => {
  window.history.replaceState(null, "", "/docs?theme=merlot");
  render(<ThemeSync />);
  await wait(300);
  expect(shownTheme()).toBe("merlot");
  expect(localStorage.getItem("roop-theme")).toContain("merlot");
  expect(asked()).toBe("merlot");
});

it("fetches a community theme, with roop's dark colors for the ones it leaves out", async () => {
  window.history.replaceState(null, "", LINK);
  render(<ThemeSync />);
  answer(Response.json(shared));
  await wait(300);
  expect(shownTheme()).toBe("tweakcn-abc123");
  const dark = document.getElementById("theme-css-tweakcn-abc123")?.textContent?.split(".dark")[1];
  expect(dark).toBeDefined();
  const saved: Theme = JSON.parse(localStorage.getItem("roop-theme") ?? "");
  expect(saved.css?.split(".dark ")[1]).toMatch(/--card: oklch/);
});

it("keeps a theme picked while the link's is still loading", async () => {
  window.history.replaceState(null, "", LINK);
  render(<ThemeSync />);
  act(() => setTheme(findTheme("lipstick") as Theme));
  expect(shownTheme()).toBe("lipstick");
  answer(Response.json(shared));
  await wait(300);
  expect(shownTheme()).toBe("lipstick");
  expect(asked()).toBe("lipstick");
});

it("leaves the link alone when its theme can't load, until another is picked", async () => {
  window.history.replaceState(null, "", "/docs?theme=tweakcn-gone");
  render(<ThemeSync />);
  answer(new Response(null, { status: 500 }));
  await wait(300);
  expect(toastError).toHaveBeenCalledOnce();
  expect(asked()).toBe("tweakcn-gone");
  act(() => setTheme(findTheme("lipstick") as Theme));
  await wait(300);
  expect(asked()).toBe("lipstick");
});

it("writes the address bar once for a run of quick changes", async () => {
  window.history.replaceState(null, "", "/docs");
  render(<ThemeSync />);
  await wait(300);
  const replaceState = vi.spyOn(window.history, "replaceState");
  for (const id of ["lipstick", "merlot", "harbor"]) {
    act(() => setTheme(findTheme(id) as Theme));
    await wait(30);
  }
  await wait(300);
  expect(replaceState).toHaveBeenCalledOnce();
  expect(asked()).toBe("harbor");
  replaceState.mockRestore();
});

it("keeps a link's theme with the added ones until it's removed", async () => {
  window.history.replaceState(null, "", LINK);
  render(<ThemeSync />);
  answer(Response.json(shared));
  await wait(300);
  expect(findTheme("tweakcn-abc123")?.name).toBe("Shared");
  act(() => removeTheme("tweakcn-abc123"));
  await wait(300);
  expect(findTheme("tweakcn-abc123")).toBeUndefined();
  expect(shownTheme()).toBeUndefined();
  expect(asked()).toBeNull();
});
