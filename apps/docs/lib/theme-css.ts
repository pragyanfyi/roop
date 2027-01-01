// A theme's variables as CSS, scoped to `[data-theme="<id>"]`. scripts/sync-themes.mjs writes the
// built-in themes with it, and lib/theme.ts a theme fetched from tweakcn.

export type ThemeVars = Record<string, string>;

const TOKENS = [
  "background",
  "foreground",
  ...["card", "popover", "primary", "secondary", "muted", "accent", "destructive"].flatMap(
    (name) => [name, `${name}-foreground`],
  ),
  ..."border input ring chart-1 chart-2 chart-3 chart-4 chart-5 radius spacing".split(" "),
  ..."tracking-normal shadow-2xs shadow-xs shadow-sm shadow shadow-md shadow-lg".split(" "),
  ..."shadow-xl shadow-2xl edge".split(" "),
];

// Values come from other sites, so drop any that could end the declaration or load a file.
const isSafe = (value: unknown): value is string =>
  typeof value === "string" && !/[;{}<>\\]|\/\*|url\(|image-set\(/i.test(value);

const declarations = (vars: ThemeVars) =>
  TOKENS.filter((name) => isSafe(vars[name]))
    // `#oklch(…)` is a slip some shared themes have; without the `#` it's the color they meant.
    .map((name) => `  --${name}: ${vars[name]?.replace(/^#(?=[a-z]+\()/i, "")};`)
    .join("\n");

export function themeCss({
  id,
  font,
  heading = font,
  light,
  dark,
}: {
  id: string;
  font: string;
  heading?: string;
  light: ThemeVars;
  dark: ThemeVars;
}) {
  const fonts = [font, heading].every(isSafe)
    ? `\n  --theme-font: ${font};\n  --theme-heading: ${heading};`
    : "";
  // The attribute is doubled so a theme on <html> outranks roop's own :root and .dark.
  const scope = `[data-theme][data-theme="${id}"]`;
  return `${scope} {
${declarations(light)}${fonts}
}
.dark${scope},
.dark ${scope} {
${declarations(dark)}
}`;
}

// The families in a font stack that come before the first one the system has. Google Fonts may not
// have them all: a theme can name a font it expects the reader to own, like Circular Std.
export function webFonts(stack: string) {
  const names = stack.split(",").map((name) => name.trim().replace(/^["']|["']$/g, ""));
  const system = names.findIndex((name) =>
    /^(ui-.*|system-ui|-apple-system|BlinkMacSystemFont|serif|sans-serif|monospace)$/.test(name),
  );
  return (system === -1 ? names : names.slice(0, system)).filter(Boolean);
}
