// Saves the themes the playground's theme switcher offers into src/themes.json, so the playground
// works offline and every contributor checks components against the same themes.
//
//   pnpm --filter playground themes:sync
//
// Each theme is stored as the light and dark variables a shadcn project ends up with, plus its page
// font as a Google Fonts family the playground can load. Pick themes that push hard (big or no
// radius, heavy shadows, serif or mono fonts, strong colors) so they shake out components that
// ignore a token.

import { writeFile } from "node:fs/promises";

const SHADCN = "https://ui.shadcn.com";
const TWEAKCN = "https://tweakcn.com/r/themes";

// shadcn preset codes, from ui.shadcn.com/create or `shadcn preset decode <code>`.
const PRESETS = [
  { code: "bdvw9Hmc", label: "Zinc, Outfit" },
  { code: "b5OOKu", label: "Violet, Figtree, large radius" },
  { code: "bJMVsI76", label: "Orange on stone, JetBrains Mono, no radius" },
  { code: "b1zF8i", label: "Emerald, Lora, small radius" },
];

// tweakcn theme names, from tweakcn.com/r/registry.json.
const TWEAKCN_THEMES = [
  "catppuccin",
  "neo-brutalism",
  "vintage-paper",
  "cyberpunk",
  "doom-64",
  "northern-lights",
  "bubblegum",
  "claymorphism",
  "mono",
];

async function get(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url}: ${response.status}`);
  return response.json();
}

const titleCase = (name) =>
  name
    .split("-")
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ");

async function preset({ code, label }) {
  const base = await get(`${SHADCN}/init?preset=${code}`);
  const { light = {}, dark = {} } = base.cssVars ?? {};

  // The preset's font is a `font-*` registry item that installs a Fontsource package and becomes the
  // page font. The playground loads the same family from Google Fonts, which names it without
  // Fontsource's " Variable" (`JetBrains_Mono` in the item is "JetBrains Mono" there).
  const fontItem = base.registryDependencies?.find((dep) => dep.startsWith("font-"));
  let font;
  if (fontItem) {
    const item = await get(`${SHADCN}/r/styles/${base.name}/${fontItem}.json`);
    const generic = item.font.family.split(",").at(-1).trim();
    font = `"${item.font.import.replaceAll("_", " ")}", ${generic}`;
  }
  return { id: `preset-${code}`, label: `${label} (${code})`, source: "preset", font, light, dark };
}

async function tweakcn(name) {
  const { cssVars } = await get(`${TWEAKCN}/${name}.json`);
  return {
    id: `tweakcn-${name}`,
    label: titleCase(name),
    source: "tweakcn",
    font: cssVars.theme?.["font-sans"],
    light: cssVars.light ?? {},
    dark: cssVars.dark ?? {},
  };
}

const themes = [
  ...(await Promise.all(PRESETS.map(preset))),
  ...(await Promise.all(TWEAKCN_THEMES.map(tweakcn))),
];
const out = new URL("../src/themes.json", import.meta.url);
await writeFile(out, `${JSON.stringify(themes, null, 2)}\n`);
console.log(`Saved ${themes.length} themes to ${out.pathname}`);
