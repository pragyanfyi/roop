import { decodePreset, encodePreset } from "shadcn/preset";
import type { ThemeVars } from "./theme-css";

// Turns a shadcn preset into a theme. Used by scripts/sync-themes.mjs for the roop themes, and by
// app/api/preset for one someone pastes.
//
// A preset's style only changes shadcn's own component files, so the corners, spacing, shadow and
// letter-spacing below stand in for it.

const SOFT = "0 2px 6px -1px rgb(0 0 0 / 0.08), 0 1px 2px 0 rgb(0 0 0 / 0.04)";
const LIFTED = "0 8px 20px -6px rgb(0 0 0 / 0.16), 0 2px 5px -1px rgb(0 0 0 / 0.07)";
const NONE = "0 0 transparent";

// How each shadcn style feels, in values roop reads, taken from its Button and Card. The radius is
// in rem, and is the one the style has at the preset's default radius.
const STYLES: Record<string, { radius: number; vars: ThemeVars }> = {
  nova: { radius: 0.625, vars: { spacing: "0.24rem", "shadow-xs": NONE } },
  vega: { radius: 0.5, vars: {} },
  maia: { radius: 1.25, vars: { spacing: "0.26rem", "shadow-xs": NONE } },
  lyra: { radius: 0, vars: { spacing: "0.235rem", "shadow-xs": NONE, edge: NONE } },
  mira: { radius: 0.4, vars: { spacing: "0.22rem", "shadow-xs": NONE } },
  luma: { radius: 1.375, vars: { spacing: "0.26rem", "shadow-xs": LIFTED } },
  sera: {
    radius: 0,
    vars: { spacing: "0.275rem", "shadow-xs": SOFT, "tracking-normal": "0.03em" },
  },
  rhea: { radius: 1.125, vars: { spacing: "0.24rem", "shadow-xs": SOFT } },
};

export const styleRadius = (style: string) => `${STYLES[style]?.radius ?? 0.625}rem`;

const ACRONYMS: Record<string, string> = { jetbrains: "JetBrains", dm: "DM", eb: "EB", ibm: "IBM" };
const capitalize = (word: string) => word.charAt(0).toUpperCase() + word.slice(1);

export function fontStack(key: string) {
  const name = key
    .split("-")
    .map((word) => ACRONYMS[word] ?? capitalize(word))
    .join(" ");
  const serif = /serif|slab|lora|merriweather|playfair|garamond/.test(key);
  return `"${name}", ${key.endsWith("-mono") ? "monospace" : serif ? "serif" : "sans-serif"}`;
}

const withoutDashes = (vars: ThemeVars = {}): ThemeVars =>
  Object.fromEntries(Object.entries(vars).map(([name, value]) => [name.replace(/^--/, ""), value]));

// What a code stands for, or null when it isn't one. Almost any short word decodes to something,
// with the default in place of each part shadcn doesn't have, so a code also has to encode back to
// itself. `a` codes are shadcn's old format, which it only reads.
function decode(code: string) {
  if (!/^[ab][a-zA-Z0-9]{1,9}$/.test(code)) return null;
  const config = decodePreset(code);
  if (!config) return null;
  return code.startsWith("a") || encodePreset(config) === code ? config : null;
}

export type PresetTheme = {
  /** The style and the code, like `Vega, b1Z6B4ZQQ`. */
  title: string;
  font: string;
  heading: string;
  light: ThemeVars;
  dark: ThemeVars;
};

// Gets a preset's theme from shadcn. Null when the code isn't a preset.
export async function presetTheme(code: string): Promise<PresetTheme | null> {
  const config = decode(code);
  if (!config) return null;
  const response = await fetch(`https://ui.shadcn.com/init?preset=${code}`, {
    signal: AbortSignal.timeout(8000),
  });
  // shadcn also turns down some codes that decode, like those with the gray theme.
  if (response.status === 400) return null;
  if (!response.ok) throw new Error(`shadcn, preset ${code}: ${response.status}`);
  const { cssVars } = await response.json();
  const light = withoutDashes(cssVars.light);
  const { radius = 0.625, vars = {} } = STYLES[config.style] ?? {};
  // shadcn's styles scale the preset's radius, 0.625rem by default, by their own amount.
  const scale = Number.parseFloat(light.radius ?? "0.625") / 0.625;
  const { font } = config;
  const heading = config.fontHeading === "inherit" ? font : (config.fontHeading ?? font);
  return {
    title: `${capitalize(config.style)}, ${code}`,
    font: fontStack(font),
    heading: fontStack(heading),
    light: { ...light, ...vars, radius: `${Number((radius * scale).toFixed(3))}rem` },
    dark: { ...withoutDashes(cssVars.dark), ...(vars.edge ? { edge: vars.edge } : {}) },
  };
}
