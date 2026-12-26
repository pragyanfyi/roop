import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useCopyToClipboard } from "./use-copy-to-clipboard";

const writeText = vi.fn<(text: string) => Promise<void>>();

beforeEach(() => {
  vi.useFakeTimers();
  writeText.mockReset().mockResolvedValue();
  vi.stubGlobal("navigator", { clipboard: { writeText } });
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("useCopyToClipboard", () => {
  it("copies the text, then resets", async () => {
    const { result } = renderHook(() => useCopyToClipboard());
    expect(await act(() => result.current.copy("hello"))).toBe(true);
    expect(writeText).toHaveBeenCalledWith("hello");
    expect(result.current.copied).toBe(true);
    act(() => vi.advanceTimersByTime(2000));
    expect(result.current.copied).toBe(false);
  });

  it("starts the timeout over on another copy", async () => {
    const { result } = renderHook(() => useCopyToClipboard({ timeout: 500 }));
    await act(() => result.current.copy("a"));
    act(() => vi.advanceTimersByTime(400));
    await act(() => result.current.copy("b"));
    act(() => vi.advanceTimersByTime(400));
    expect(result.current.copied).toBe(true);
    act(() => vi.advanceTimersByTime(100));
    expect(result.current.copied).toBe(false);
  });

  it("resolves to false when the browser refuses, and stops showing an earlier copy", async () => {
    const { result } = renderHook(() => useCopyToClipboard());
    await act(() => result.current.copy("a"));
    writeText.mockRejectedValue(new Error("no"));
    expect(await act(() => result.current.copy("b"))).toBe(false);
    expect(result.current.copied).toBe(false);
  });

  it("resolves to false where there's no clipboard", async () => {
    vi.stubGlobal("navigator", {});
    const { result } = renderHook(() => useCopyToClipboard());
    expect(await act(() => result.current.copy("a"))).toBe(false);
    expect(result.current.copied).toBe(false);
  });
});
