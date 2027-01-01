"use client";

import { useSyncExternalStore } from "react";
import type { PresetTheme } from "@/lib/preset";
import { themeCss, webFonts } from "@/lib/theme-css";
import { FONT_LINK_ID, styleId, THEME_KEY } from "@/lib/theme-script";
import { allFontsUrl, darkTokens, themes } from "@/lib/themes.json";

// The theme the whole site wears. It's put on <html> as `data-theme`, saved in localStorage and
// kept in the address bar as `?theme=`, so any page's link carries it. `themeScript` applies it
// before first paint.
//
// An id is a roop theme's name (`velvet-rope`), or `tweakcn-` and what tweakcn calls the theme:
// a name for its own (`tweakcn-bubblegum`), an id for one from its community. `shadcn-` and a code
// is a shadcn preset.
export type Theme = {
  id: string;
  name: string;
  /** Where it comes from, for its card. */
  line: string;
  fontUrl?: string;
  /** Only for a theme app/themes.css doesn't have. */
  css?: string;
};

const builtIn = new Map<string, Theme>(themes.map((theme) => [theme.id, theme]));
const roop = builtIn.get("roop") as Theme;

const ADDED_KEY = "roop-added-themes";
const CHANGE_EVENT = "roop-theme-change";

// Kept here as well as in localStorage, which can be blocked.
let current: Theme | undefined;
let added: Theme[] | undefined;

function readSaved(): Theme {
  try {
    const saved = JSON.parse(localStorage.getItem(THEME_KEY) ?? "null");
    if (saved?.css) return saved;
    return builtIn.get(saved?.id) ?? roop;
  } catch {
    return roop;
  }
}

export function getTheme(): Theme {
  current ??= readSaved();
  return current;
}

function readAdded(): Theme[] {
  try {
    const saved = JSON.parse(localStorage.getItem(ADDED_KEY) ?? "[]");
    return saved.filter((theme: Partial<Theme> | null) => theme?.id && theme.css);
  } catch {
    return [];
  }
}

function getAdded(): Theme[] {
  added ??= readAdded();
  return added;
}

function saveAdded(next: Theme[]) {
  added = next;
  try {
    localStorage.setItem(ADDED_KEY, JSON.stringify(next));
  } catch {}
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

// A theme that's already here, built in or added.
export const findTheme = (id: string) =>
  builtIn.get(id) ?? getAdded().find((theme) => theme.id === id);

function subscribe(onChange: () => void) {
  // `storage` fires when another tab changes it.
  function onStorage(event: StorageEvent) {
    if (event.key !== null && event.key !== THEME_KEY && event.key !== ADDED_KEY) return;
    current = undefined;
    added = undefined;
    onChange();
  }
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onStorage);
  };
}

// roop's default on the server and during hydration, when the saved theme isn't known yet. The
// page already looks right by then, from the head script.
export function useTheme() {
  return useSyncExternalStore(subscribe, getTheme, () => roop);
}

const noThemes: Theme[] = [];

// The themes added on this browser, newest first.
export function useAddedThemes() {
  return useSyncExternalStore(subscribe, getAdded, () => noThemes);
}

function headElement<K extends "style" | "link">(tag: K, id: string) {
  const found = document.getElementById(id);
  if (found) return found as HTMLElementTagNameMap[K];
  const made = document.createElement(tag);
  made.id = id;
  document.head.append(made);
  return made;
}

// Puts the variables of a theme that isn't built in on the page, for anything with its `data-theme`.
export function addCss({ id, css }: Theme) {
  if (css) headElement("style", styleId(id)).textContent = css;
}

// Shows a theme without keeping it. `showTheme(getTheme())` goes back.
export function showTheme(theme: Theme) {
  const root = document.documentElement;
  addCss(theme);
  if (theme.fontUrl) loadFont(FONT_LINK_ID, theme.fontUrl);
  if (theme.id === roop.id) delete root.dataset.theme;
  else root.dataset.theme = theme.id;
}

// Wears a theme and saves it. One that isn't built in also joins the added themes.
export function setTheme(theme: Theme) {
  current = theme;
  try {
    if (theme.id === roop.id) localStorage.removeItem(THEME_KEY);
    else localStorage.setItem(THEME_KEY, JSON.stringify(theme));
  } catch {}
  if (theme.css && !findTheme(theme.id)) saveAdded([theme, ...getAdded()]);
  else window.dispatchEvent(new Event(CHANGE_EVENT));
}

export const resetTheme = () => setTheme(roop);

// Takes a theme out of the added ones. If the site is wearing it, roop's comes back.
export function removeTheme(id: string) {
  saveAdded(getAdded().filter((theme) => theme.id !== id));
  if (getTheme().id === id) resetTheme();
}

// Puts the current theme in the address bar, leaving the rest of the URL alone.
export function writeThemeToUrl() {
  const url = new URL(window.location.href);
  const { id } = getTheme();
  if (id === roop.id) url.searchParams.delete("theme");
  else url.searchParams.set("theme", id);
  if (url.href === window.location.href) return;
  try {
    window.history.replaceState(null, "", url);
  } catch {
    // Safari refuses after too many in a short time. The theme is saved either way.
  }
}

function loadFont(id: string, url: string) {
  const link = headElement("link", id);
  link.rel = "stylesheet";
  if (link.href !== url) link.href = url;
}

// Every font the theme cards use. Added from an effect, so a slow Google Fonts never holds up the page.
export function loadCardFonts(addedThemes: Theme[]) {
  loadFont("theme-card-fonts", allFontsUrl);
  for (const { id, fontUrl } of addedThemes) if (fontUrl) loadFont(`theme-font-${id}`, fontUrl);
}

// The Google Fonts query for the first font in the stack it has, in the most weights it offers.
async function findFont(stack: string) {
  for (const family of webFonts(stack)) {
    for (const weights of [":wght@400;500;600;700", ":wght@400;700", ""]) {
      const query = `family=${encodeURIComponent(family)}${weights}`;
      const found = await fetch(`https://fonts.googleapis.com/css2?${query}`).then(
        (response) => response.ok,
        () => false,
      );
      if (found) return query;
    }
  }
  return undefined;
}

async function findFontUrl(stacks: string[]) {
  const queries = await Promise.all([...new Set(stacks)].map(findFont));
  const found = queries.filter(Boolean);
  if (found.length === 0) return undefined;
  return `https://fonts.googleapis.com/css2?${found.join("&")}&display=swap`;
}

async function getJson(url: string) {
  const response = await fetch(url, { signal: AbortSignal.timeout(10_000) });
  if (!response.ok) throw new Error(`${url}: ${response.status}`);
  return response.json();
}

async function fetchFromTweakcn(id: string, tweakcnId: string): Promise<Theme> {
  const { name, title, cssVars } = await getJson(`https://tweakcn.com/r/themes/${tweakcnId}`);
  if (!cssVars?.light) throw new Error(`tweakcn's ${tweakcnId} has no colors`);
  const font = String(cssVars.theme?.["font-sans"] ?? "sans-serif");
  return {
    id,
    name: String(title ?? name ?? "Community theme"),
    line: "tweakcn community",
    fontUrl: await findFontUrl([font]),
    css: themeCss({
      id,
      font,
      light: { ...cssVars.theme, ...cssVars.light },
      // A theme can leave dark colors out, and its light ones would show in the dark.
      dark: { ...darkTokens, ...cssVars.dark },
    }),
  };
}

async function fetchPreset(id: string, code: string): Promise<Theme> {
  const { title, ...theme }: PresetTheme = await getJson(`/api/preset/${code}`);
  return {
    id,
    name: title,
    line: "shadcn preset",
    fontUrl: await findFontUrl([theme.font, theme.heading]),
    css: themeCss({ id, ...theme }),
  };
}

// Themes fetched since the page opened, so trying one on and then keeping it asks once.
const fetched = new Map<string, Theme>();

// Finds a theme by its id, asking tweakcn or shadcn for one that isn't here yet. Rejects when
// there isn't one.
export async function loadTheme(id: string): Promise<Theme> {
  const known = findTheme(id) ?? fetched.get(id);
  if (known) return known;
  const [, source, key] = id.match(/^(tweakcn|shadcn)-([a-z0-9-]+)$/i) ?? [];
  if (!key) throw new Error(`No theme called ${id}`);
  const theme = await (source === "shadcn" ? fetchPreset(id, key) : fetchFromTweakcn(id, key));
  fetched.set(id, theme);
  return theme;
}
