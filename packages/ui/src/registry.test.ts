import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import registry from "../registry.json";

const REGISTRY_URL = "https://roop.dev/r/";
const root = (path: string) => join(import.meta.dirname, "..", path);

type Item = (typeof registry.items)[number] & {
  dependencies?: string[];
  registryDependencies?: string[];
  files?: { path: string }[];
};
const items: Item[] = registry.items;
const names = new Set(items.map((item) => item.name));

// Pull `--name: value;` pairs out of the first CSS block opened by `selector {`.
function readVars(css: string, selector: string): Record<string, string> {
  const start = css.indexOf(`${selector} {`);
  if (start === -1) throw new Error(`${selector} not found in styles.css`);
  const body = css.slice(start, css.indexOf("}", start));
  return Object.fromEntries(
    [...body.matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [name, value]),
  );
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
});
