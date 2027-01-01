import { afterEach, expect, it, vi } from "vitest";
import { presetTheme } from "./lib/preset";

const answer = (radius: string) =>
  vi.stubGlobal(
    "fetch",
    vi.fn(async () =>
      Response.json({ cssVars: { light: { primary: "red", radius }, dark: { primary: "blue" } } }),
    ),
  );

afterEach(() => vi.unstubAllGlobals());

it("turns a preset into a theme", async () => {
  answer("0.625rem");
  const theme = await presetTheme("b1Z6B4ZQQ");
  expect(theme).toMatchObject({
    title: "Vega, b1Z6B4ZQQ",
    font: '"Geist", sans-serif',
    light: { primary: "red", radius: "0.5rem" },
    dark: { primary: "blue" },
  });
});

it("scales the style's corners by the preset's radius", async () => {
  answer("0.875rem");
  expect((await presetTheme("b1YnQPaiI"))?.light.radius).toBe("0.875rem");
  expect((await presetTheme("b1ZhgOX34"))?.light.radius).toBe("0rem");
});

it.each(["b1Z6B4ZQQx", "nova", "../init", "b"])("doesn't ask shadcn about %s", async (code) => {
  answer("0.625rem");
  expect(await presetTheme(code)).toBeNull();
  expect(fetch).not.toHaveBeenCalled();
});
