import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import registry from "../registry.json";

const REGISTRY_URL = "https://roop.dev/r/";
const root = (path: string) => join(import.meta.dirname, "..", path);

// The tokens shadcn themes and presets set. roop must define all of them so a preset re-skins it.
const SHADCN_COLORS = [
  "background",
  "foreground",
  "card",
  "card-foreground",
  "popover",
  "popover-foreground",
  "primary",
  "primary-foreground",
  "secondary",
  "secondary-foreground",
  "muted",
  "muted-foreground",
  "accent",
  "accent-foreground",
  "destructive",
  "border",
  "input",
  "ring",
  "chart-1",
  "chart-2",
  "chart-3",
  "chart-4",
  "chart-5",
  "sidebar",
  "sidebar-foreground",
  "sidebar-primary",
  "sidebar-primary-foreground",
  "sidebar-accent",
  "sidebar-accent-foreground",
  "sidebar-border",
  "sidebar-ring",
] as const;

// shadcn writes this scale into every project it initializes; roop's must match it exactly.
const SHADCN_RADII = {
  "radius-sm": "calc(var(--radius) * 0.6)",
  "radius-md": "calc(var(--radius) * 0.8)",
  "radius-lg": "var(--radius)",
  "radius-xl": "calc(var(--radius) * 1.4)",
  "radius-2xl": "calc(var(--radius) * 1.8)",
  "radius-3xl": "calc(var(--radius) * 2.2)",
  "radius-4xl": "calc(var(--radius) * 2.6)",
};

// The non-color tokens tweakcn themes set, so roop's theme resets all of them when it's applied
// after a tweakcn theme. tweakcn also writes the knobs it computed its shadows from (`shadow-color`,
// `shadow-blur` and so on), but nothing reads those, so roop leaves them out.
const TWEAKCN_TOKENS = {
  theme: [
    "font-sans",
    "font-serif",
    "font-mono",
    "tracking-tighter",
    "tracking-tight",
    "tracking-wide",
    "tracking-wider",
    "tracking-widest",
  ],
  light: [
    "radius",
    "tracking-normal",
    "spacing",
    "shadow-2xs",
    "shadow-xs",
    "shadow-sm",
    "shadow",
    "shadow-md",
    "shadow-lg",
    "shadow-xl",
    "shadow-2xl",
  ],
};

type CssRule = { [key: string]: string | CssRule };
type Item = (typeof registry.items)[number] & {
  dependencies?: string[];
  registryDependencies?: string[];
  files?: { path: string }[];
  css?: Record<string, unknown>;
};
const items: Item[] = registry.items;
const names = new Set(items.map((item) => item.name));

// Pull `--name: value;` pairs out of the first CSS block opened by `selector {`.
function readVars(css: string, selector: string): Record<string, string> {
  const start = css.indexOf(`${selector} {`);
  if (start === -1) throw new Error(`${selector} not found in styles.css`);
  const body = css.slice(start, css.indexOf("}", start));
  return Object.fromEntries(
    // Formatters wrap long values across lines, so collapse whitespace back to single spaces.
    [...body.matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([, name, value = ""]) => [
      name,
      value.replace(/\s+/g, " "),
    ]),
  );
}

// Parse the body of the CSS block opened by `selector {` into the nested object shape an item's
// `css` uses: declarations become `property: value`, nested rules become objects.
function readBlock(css: string, selector: string): CssRule {
  const source = css.replace(/\/\*[\s\S]*?\*\//g, "");
  const start = source.indexOf(`${selector} {`);
  if (start === -1) throw new Error(`${selector} not found in styles.css`);
  let i = start + selector.length + 2;
  const parse = (): CssRule => {
    const rule: CssRule = {};
    let text = "";
    while (i < source.length) {
      const char = source[i++];
      if (char === "{") {
        rule[text.trim()] = parse();
        text = "";
      } else if (char === "}") {
        return rule;
      } else if (char === ";") {
        const colon = text.indexOf(":");
        rule[text.slice(0, colon).trim()] = text.slice(colon + 1).trim();
        text = "";
      } else {
        text += char;
      }
    }
    throw new Error(`${selector} is not closed in styles.css`);
  };
  return parse();
}

describe("registry", () => {
  it("lists files that exist", () => {
    for (const item of items) {
      for (const file of item.files ?? [])
        expect(existsSync(root(file.path)), file.path).toBe(true);
    }
  });

  it("points registry dependencies at items in this registry", () => {
    for (const item of items) {
      for (const dep of item.registryDependencies ?? []) {
        expect(dep.startsWith(REGISTRY_URL), dep).toBe(true);
        expect(names.has(dep.slice(REGISTRY_URL.length, -".json".length)), dep).toBe(true);
      }
    }
  });

  it("declares every package its files import, and no relative imports", () => {
    for (const item of items) {
      const declared = new Set(
        (item.dependencies ?? []).map((dep) => dep.replace(/(?<=.)@[^/]+$/, "")),
      );
      for (const file of item.files ?? []) {
        const source = readFileSync(root(file.path), "utf8");
        for (const [, spec = ""] of source.matchAll(/from\s+"([^"]+)"/g)) {
          // shadcn copies relative imports verbatim, so they break once installed.
          expect(spec.startsWith("."), `${file.path}: ${spec}`).toBe(false);
          if (spec.startsWith("#/") || spec === "react") continue;
          const pkg = spec
            .split("/")
            .slice(0, spec.startsWith("@") ? 2 : 1)
            .join("/");
          expect(declared.has(pkg), `${item.name} imports ${pkg}`).toBe(true);
        }
      }
    }
  });

  it("defines every shadcn theme token, in light and dark", () => {
    const theme = items.find((item) => item.name === "theme");
    if (!theme?.cssVars) throw new Error("theme item is missing cssVars");

    for (const mode of ["light", "dark"] as const) {
      const defined = Object.keys(theme.cssVars[mode]);
      expect(defined, mode).toEqual(expect.arrayContaining([...SHADCN_COLORS]));
    }
    expect(Object.keys(theme.cssVars.light)).toContain("radius");
    expect(Object.keys(theme.cssVars.theme)).toEqual(
      expect.arrayContaining(Object.keys(SHADCN_RADII)),
    );
    for (const [name, value] of Object.entries(SHADCN_RADII))
      expect(theme.cssVars.theme[name as keyof typeof theme.cssVars.theme], name).toBe(value);
  });

  it("defines every token tweakcn themes set, so a tweakcn theme re-skins roop and roop's resets it", () => {
    const theme = items.find((item) => item.name === "theme");
    if (!theme?.cssVars) throw new Error("theme item is missing cssVars");

    expect(Object.keys(theme.cssVars.theme)).toEqual(expect.arrayContaining(TWEAKCN_TOKENS.theme));
    expect(Object.keys(theme.cssVars.light)).toEqual(expect.arrayContaining(TWEAKCN_TOKENS.light));
    // Tailwind reads these through `@theme inline`, so map each one to its CSS variable.
    for (const name of TWEAKCN_TOKENS.light.filter((name) => name !== "radius"))
      expect(theme.cssVars.theme[name as keyof typeof theme.cssVars.theme], name).toBe(
        `var(--${name})`,
      );
  });

  it("only uses radii from the theme, so every component follows --radius", () => {
    const theme = items.find((item) => item.name === "theme");
    if (!theme?.cssVars) throw new Error("theme item is missing cssVars");
    const radii = new Set(
      Object.entries(theme.cssVars.theme)
        .filter(([name, value]) => name.startsWith("radius-") && value.includes("var(--radius)"))
        .map(([name]) => name.slice("radius-".length)),
    );
    expect(radii).toContain("xs");

    for (const item of items) {
      for (const file of item.files ?? []) {
        const source = readFileSync(root(file.path), "utf8");
        // `rounded-none` and `rounded-full` are shapes, not sizes, so they don't need a token.
        for (const [, size = ""] of source.matchAll(
          /\brounded(?:-[trblse]{1,2})?-(xs|sm|md|lg|\d?xl)\b/g,
        ))
          expect(radii.has(size), `${file.path}: rounded-${size}`).toBe(true);
      }
    }
  });

  // @shadcn/lint blocks palette colors (`bg-zinc-500`) and arbitrary values (`shadow-[…]`), but
  // not white and black, which ignore the theme just the same.
  it("uses no white or black, so every color follows the theme", () => {
    for (const item of items) {
      for (const file of item.files ?? []) {
        const source = readFileSync(root(file.path), "utf8");
        for (const [utility] of source.matchAll(/\b[a-z]+(?:-[a-z]+)*-(?:white|black)\b/g))
          expect.fail(`${file.path}: ${utility} ignores the theme. Use a color token instead.`);
      }
    }
  });

  it("keeps the theme item in sync with styles.css", () => {
    const css = readFileSync(root("src/styles.css"), "utf8");
    const theme = items.find((item) => item.name === "theme");
    if (!theme?.cssVars) throw new Error("theme item is missing cssVars");

    expect(theme.cssVars.light).toEqual(readVars(css, ":root"));
    expect(theme.cssVars.dark).toEqual(readVars(css, ".dark"));

    // shadcn writes `--color-x: var(--x)` itself; everything else must be listed.
    const themeInline = readVars(css, "@theme inline");
    const colors = Object.entries(themeInline).filter(([name]) => name.startsWith("color-"));
    for (const [name, value] of colors) expect(value).toBe(`var(--${name.slice("color-".length)})`);
    expect(theme.cssVars.theme).toEqual(
      Object.fromEntries(
        Object.entries(themeInline).filter(([name]) => !name.startsWith("color-")),
      ),
    );
  });

  it("keeps each item's css in sync with styles.css", () => {
    const css = readFileSync(root("src/styles.css"), "utf8");
    for (const item of items) {
      for (const [selector, rule] of Object.entries(item.css ?? {})) {
        // shadcn writes an `@import "x": {}` entry as the statement `@import "x";`.
        if (selector.startsWith("@import ")) {
          expect(rule, `${item.name}: ${selector}`).toEqual({});
          expect(css, `${item.name}: ${selector}`).toContain(`${selector};`);
          continue;
        }
        expect(readBlock(css, selector), `${item.name}: ${selector}`).toEqual(rule);
      }
    }
  });
});
