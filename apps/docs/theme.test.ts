import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { themeCss, webFonts } from "./lib/theme-css";
import { themes } from "./lib/themes.json";

const css = readFileSync(path.join(import.meta.dirname, "app/themes.css"), "utf8");

describe("built-in themes", () => {
  it("each have their own id and name", () => {
    expect(new Set(themes.map((theme) => theme.id)).size).toBe(themes.length);
    expect(new Set(themes.map((theme) => theme.name)).size).toBe(themes.length);
  });

  it.each(themes)("$name has light and dark styles and an id fit for a URL", ({ id }) => {
    expect(id).toMatch(/^[a-z0-9-]+$/);
    expect(css.split(`[data-theme="${id}"]`)).toHaveLength(4);
  });
});

describe("themeCss", () => {
  const theme = { id: "tweakcn-x", font: "Lora, serif", light: {}, dark: {} };

  it("keeps the variables roop reads and drops the rest", () => {
    const result = themeCss({ ...theme, light: { primary: "red", other: "blue" } });
    expect(result).toContain("--primary: red;");
    expect(result).not.toContain("other");
  });

  it.each(["red; } body { display: none", "url(https://example.com/x)", "red /* ", "</style>"])(
    "drops the unsafe value %s",
    (value) => {
      expect(themeCss({ ...theme, light: { primary: value } })).not.toContain("--primary");
      expect(themeCss({ ...theme, font: value })).not.toContain("--theme-font");
    },
  );
});

it("finds the fonts to load, up to the first the system has", () => {
  expect(webFonts("'Circular Std', \"Inter\", -apple-system, Roboto")).toEqual([
    "Circular Std",
    "Inter",
  ]);
  expect(webFonts("ui-sans-serif, system-ui")).toEqual([]);
});
