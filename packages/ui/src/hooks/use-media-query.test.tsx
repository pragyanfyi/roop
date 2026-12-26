import { act, renderHook } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useMediaQuery } from "./use-media-query";

// jsdom has no matchMedia. This one matches the queries in `matching`.
const matching = new Set<string>();
const listeners = new Map<string, Set<() => void>>();

function change(query: string, matches: boolean) {
  if (matches) matching.add(query);
  else matching.delete(query);
  for (const listener of listeners.get(query) ?? []) listener();
}

beforeEach(() => {
  matching.clear();
  listeners.clear();
  vi.stubGlobal("matchMedia", (query: string) => {
    const own = listeners.get(query) ?? new Set();
    listeners.set(query, own);
    return {
      matches: matching.has(query),
      addEventListener: (_: string, listener: () => void) => own.add(listener),
      removeEventListener: (_: string, listener: () => void) => own.delete(listener),
    };
  });
});

afterEach(() => vi.unstubAllGlobals());

const wide = "(min-width: 48rem)";
const touch = "(pointer: coarse)";

describe("useMediaQuery", () => {
  it("follows the query as it starts and stops matching", () => {
    const { result } = renderHook(() => useMediaQuery(wide));
    expect(result.current).toBe(false);
    act(() => change(wide, true));
    expect(result.current).toBe(true);
    act(() => change(wide, false));
    expect(result.current).toBe(false);
  });

  it("switches to a new query and stops listening to the old one", () => {
    matching.add(touch);
    const { result, rerender, unmount } = renderHook((query: string) => useMediaQuery(query), {
      initialProps: wide,
    });
    expect(result.current).toBe(false);
    rerender(touch);
    expect(result.current).toBe(true);
    expect(listeners.get(wide)?.size).toBe(0);
    unmount();
    expect(listeners.get(touch)?.size).toBe(0);
  });

  it("is false on the server", () => {
    matching.add(wide);
    const Probe = () => String(useMediaQuery(wide));
    expect(renderToString(<Probe />)).toBe("false");
  });
});
