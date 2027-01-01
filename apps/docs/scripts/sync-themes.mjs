// Writes the themes the /themes page offers: app/themes.css, with every theme's variables
// scoped to `[data-theme="<id>"]`, and lib/themes.json, with what each card says.
//
//   pnpm --filter docs themes:sync
//
// A roop theme is a shadcn preset, turned into one by lib/preset.ts. tweakcn themes are used as
// they are.

import { readFile, writeFile } from "node:fs/promises";
import { decodePreset, encodePreset } from "shadcn/preset";
import { fontStack, presetTheme, styleRadius } from "../lib/preset.ts";
import { themeCss, webFonts } from "../lib/theme-css.ts";

// The preset radius closest to each style's, so the code matches the card.
const PRESET_RADIUS = {
  nova: "default",
  vega: "medium",
  maia: "large",
  lyra: "none",
  mira: "small",
  luma: "large",
  sera: "none",
  rhea: "large",
};

// Name, style, color, gray, chart color, font, heading font. In the order the page shows them,
// which keeps neighbors from sharing a style.
const ROOP = [
  ["Lipstick", "sera", "rose", "neutral", "red", "playfair-display"],
  ["Tide Pool", "maia", "cyan", "mist", "teal", "manrope"],
  ["Hot Wire", "lyra", "orange", "stone", "red", "jetbrains-mono"],
  ["Ultraviolet", "nova", "violet", "neutral", "fuchsia", "figtree"],
  ["Greenhouse", "vega", "emerald", "neutral", "lime", "lora"],
  ["Velvet Rope", "luma", "rose", "mauve", "purple", "raleway"],
  ["Switchboard", "mira", "teal", "zinc", "amber", "roboto"],
  ["Clementine", "rhea", "orange", "neutral", "amber", "outfit"],
  ["First Edition", "sera", "stone", "stone", "orange", "eb-garamond"],
  ["Joystick", "lyra", "indigo", "zinc", "yellow", "oxanium"],
  ["Bubble Tea", "maia", "pink", "mauve", "purple", "nunito-sans"],
  ["Deep End", "nova", "blue", "mist", "cyan", "geist"],
  ["Brick Lane", "vega", "red", "stone", "amber", "roboto-slab"],
  ["Moonstone", "luma", "mist", "mist", "indigo", "public-sans"],
  ["Ticker", "mira", "green", "neutral", "green", "ibm-plex-sans"],
  ["Gallery Wall", "sera", "neutral", "neutral", "red", "inter", "instrument-serif"],
  ["Pool Party", "rhea", "sky", "zinc", "yellow", "dm-sans"],
  ["Key Lime", "lyra", "lime", "zinc", "green", "geist-mono"],
  ["Snapdragon", "nova", "fuchsia", "mauve", "yellow", "space-grotesk"],
  ["Lemonade", "maia", "yellow", "stone", "lime", "montserrat"],
  ["Field Notes", "vega", "olive", "olive", "green", "noto-serif"],
  ["Soft Serve", "luma", "mauve", "mauve", "pink", "outfit"],
  ["Night Shift", "mira", "indigo", "zinc", "cyan", "inter"],
  ["Billiard Room", "sera", "green", "olive", "amber", "lora", "playfair-display"],
  ["Grape Soda", "rhea", "purple", "mauve", "fuchsia", "montserrat"],
  ["Blackout", "lyra", "neutral", "neutral", "neutral", "space-grotesk"],
  ["Paper Trail", "nova", "taupe", "taupe", "amber", "source-sans-3", "merriweather"],
  ["Marigold", "vega", "amber", "stone", "orange", "dm-sans"],
  ["Glasshouse", "luma", "teal", "mist", "sky", "instrument-sans"],
  ["Foundry", "mira", "zinc", "zinc", "orange", "instrument-sans"],
  ["Jellyfish", "maia", "purple", "zinc", "pink", "figtree"],
  ["Merlot", "sera", "red", "mauve", "rose", "merriweather"],
  ["Matcha", "rhea", "lime", "olive", "emerald", "nunito-sans"],
  ["Trailhead", "nova", "green", "olive", "lime", "public-sans"],
  ["Harbor", "vega", "sky", "mist", "blue", "noto-sans"],
];

// Themes people shared on tweakcn, by the id in their link: tweakcn.com/themes/<id>.
const COMMUNITY = [
  "cmlk6zefr000004lbe9jygsqc",
  "cmie97f2b000704l27r9g1p11",
  "cmcup07dt000104l4hj4eferh",
  "cmmbmmxsb000104l5fqg5b4x3",
  "cmlh0x713000104jrgmds6vcd",
  "cmhxosuz5000804l7gqzefqxg",
  "cmm2769u2000004jobride6q4",
  "cmmab9sq4000004l58w1r3vak",
  "cmle6znd6000004l4d01e3e18",
  "cmmghpcmz000304ldgxplajpo",
  "cmlf2jr3m000204k31tapa3fa",
  "cmninq0c3000604l25wvb3xgh",
  "cmlh0vbnd000004l112kx8a0l",
  "cmm3ngaig000004jl71bt739e",
  "cmleckfgs000104js16vy8rxy",
  "cmm4y9w3o000004l79sky7cqm",
  "cmgcc1d39000204ky3qhj3qt3",
  "cmqyan6eh000004ju7lqg4x46",
  "cmta2ef4d000004jpd7fed7le",
  "cmndbe3za000704jshieegjki",
  "cmoxgeosi000204l4cw315fk3",
  "cmlf6yp47000104ld4ijt51m7",
  "cmmhql9yf000404jshrdebgfj",
  "cmmlejolt000504la8idj507e",
];

const here = (path) => new URL(path, import.meta.url);

async function get(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url}: ${response.status}`);
  return response.json();
}

// roop's own values, which fill in for any token a theme leaves out.
const styles = await readFile(here("../../../packages/ui/src/styles.css"), "utf8");
const block = (selector) =>
  Object.fromEntries(
    [
      ...styles
        .split(`\n${selector} {`)[1]
        .split("\n}")[0]
        .matchAll(/--([\w-]+):\s*([^;]+);/g),
    ].map(([, name, value]) => [name, value]),
  );
const base = { light: block(":root"), dark: block(".dark") };

const slug = (name) => name.toLowerCase().replaceAll(" ", "-");

async function roop([name, style, theme, baseColor, chartColor, font, fontHeading = "inherit"]) {
  const code = encodePreset({
    ...decodePreset("b1a0R3VlC"),
    style,
    theme,
    baseColor,
    chartColor,
    font,
    fontHeading,
    radius: PRESET_RADIUS[style],
  });
  const { title, ...preset } = await presetTheme(code);
  return {
    ...preset,
    id: slug(name),
    name,
    source: "roop",
    line: title,
    // The style's own radius: the code already has the nearest one shadcn offers.
    light: { ...preset.light, radius: styleRadius(style) },
  };
}

const defaultTheme = {
  id: "roop",
  name: "roop",
  source: "roop",
  line: "Vega, b1Z6B4ZQQ",
  font: fontStack("geist"),
  heading: fontStack("geist"),
  light: {},
  dark: {},
};

function fromTweakcn(id, source, { name, title, cssVars }) {
  const font = cssVars.theme["font-sans"];
  return {
    id: `tweakcn-${id}`,
    name: title ?? name,
    source,
    line: source === "community" ? "tweakcn community" : "tweakcn",
    font,
    heading: font,
    light: { ...cssVars.theme, ...cssVars.light },
    dark: cssVars.dark,
  };
}

async function tweakcn() {
  const { items } = await get("https://tweakcn.com/r/registry.json");
  return items.map((item) => fromTweakcn(item.name, "tweakcn", item));
}

const community = async (id) =>
  fromTweakcn(id, "community", await get(`https://tweakcn.com/r/themes/${id}`));

const themes = [
  defaultTheme,
  ...(await Promise.all(ROOP.map(roop))),
  ...(await tweakcn()),
  ...(await Promise.all(COMMUNITY.map(community))),
];

// A font's Google Fonts query, in the most weights it offers, or undefined when Google lacks it.
async function googleFont(name) {
  const query = `family=${name.replaceAll(" ", "+")}`;
  for (const weights of [":wght@400;500;600;700", ":wght@400;700", ""]) {
    const response = await fetch(`https://fonts.googleapis.com/css2?${query}${weights}`);
    if (response.ok) return query + weights;
    if (response.status !== 400) throw new Error(`Google Fonts, ${name}: ${response.status}`);
  }
}
const named = [
  ...new Set(themes.flatMap(({ font, heading }) => [font, heading].flatMap(webFonts))),
];
const queries = new Map(
  await Promise.all(named.map(async (name) => [name, await googleFont(name)])),
);
// The first font Google has in each stack, which is the one the browser ends up with.
const familiesOf = ({ font, heading }) => [
  ...new Set(
    [font, heading]
      .map((stack) => webFonts(stack).find((name) => queries.get(name)))
      .filter(Boolean),
  ),
];
const families = [...new Set(themes.flatMap(familiesOf))].sort();
const fontUrl = (names) =>
  `https://fonts.googleapis.com/css2?${names.map((name) => queries.get(name)).join("&")}&display=swap`;

const css = themes.map(({ light, dark, ...theme }) =>
  themeCss({ ...theme, light: { ...base.light, ...light }, dark: { ...base.dark, ...dark } }),
);

await writeFile(
  here("../app/themes.css"),
  `/* Written by scripts/sync-themes.mjs. Don't edit by hand. */\n${css.join("\n")}\n`,
);
await writeFile(
  here("../lib/themes.json"),
  `${JSON.stringify(
    {
      allFontsUrl: fontUrl(families),
      darkTokens: base.dark,
      themes: themes.map(({ id, name, source, line, ...theme }) => {
        const names = familiesOf(theme);
        return { id, name, source, line, ...(names.length > 0 && { fontUrl: fontUrl(names) }) };
      }),
    },
    null,
    2,
  )}\n`,
);
console.log(`Saved ${themes.length} themes and ${families.length} fonts`);
