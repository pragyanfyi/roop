import { Button, type ColorSchemeValue, Input, Label, usePreference } from "@roop/ui";
import { type FormEvent, useEffect, useState } from "react";
import { colorScheme } from "./color-scheme";
import saved from "./themes.json";

// A theme as a shadcn project ends up with it: the variables `shadcn apply --preset` or a tweakcn
// `shadcn add` write into :root and .dark, and the font the page uses. Tokens a theme leaves out
// keep roop's values, just as they do once roop components are installed into that project.
type Theme = {
  id: string;
  label: string;
  source: "preset" | "tweakcn" | "url";
  font?: string;
  light: Record<string, string>;
  dark: Record<string, string>;
};

const themes = saved as Theme[];
const DEFAULT_ID = "roop";
const groups = [
  { label: "shadcn presets", source: "preset" },
  { label: "tweakcn", source: "tweakcn" },
] as const;

// Accepts a tweakcn theme name (`catppuccin`), a tweakcn share link, or any registry item URL whose
// JSON has `cssVars`, as long as its server allows cross-origin requests.
async function loadTheme(input: string): Promise<Theme> {
  const url = /^https?:\/\//.test(input)
    ? input
    : `https://tweakcn.com/r/themes/${encodeURIComponent(input)}.json`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${response.status} from ${url}`);
  const item = await response.json();
  if (!item.cssVars) throw new Error(`${url} has no cssVars`);
  return {
    id: "url",
    label: item.title ?? item.name ?? input,
    source: "url",
    font: item.cssVars.theme?.["font-sans"],
    light: item.cssVars.light ?? {},
    dark: item.cssVars.dark ?? {},
  };
}

const declarations = (vars: Record<string, string>) =>
  Object.entries(vars)
    .map(([name, value]) => `--${name.replace(/^--/, "")}: ${value};`)
    .join(" ");

// Loads a font's first family from Google Fonts. Static families reject weights they don't have,
// so fall back to the regular weight and let the browser synthesize bold.
function loadFont(font: string) {
  const family = font
    .split(",")[0]
    ?.trim()
    .replace(/^["']|["']$/g, "");
  if (!family || /^(ui-|system-ui|-apple-system)|^(serif|sans-serif|monospace)$/.test(family))
    return;
  const id = `playground-font-${family.replaceAll(" ", "-")}`;
  if (document.getElementById(id)) return;
  const name = family.replaceAll(" ", "+");
  const link = document.createElement("link");
  link.id = id;
  link.rel = "stylesheet";
  link.href = `https://fonts.googleapis.com/css2?family=${name}:wght@400;500;600;700&display=swap`;
  link.onerror = () => {
    link.onerror = null;
    link.href = `https://fonts.googleapis.com/css2?family=${name}&display=swap`;
  };
  document.head.append(link);
}

function applyTheme(theme: Theme | undefined) {
  let style = document.getElementById("playground-theme-style");
  if (!style) {
    style = document.createElement("style");
    style.id = "playground-theme-style";
    document.head.append(style);
  }
  // Doubled selectors outrank roop's own :root and .dark wherever Vite puts its stylesheet.
  style.textContent = theme
    ? `:root:root { ${declarations(theme.light)} }\n.dark.dark { ${declarations(theme.dark)} }`
    : "";
  document.documentElement.style.fontFamily = theme?.font ?? "";
  if (theme?.font) loadFont(theme.font);
}

// The theme lives in the URL (`?theme=tweakcn-catppuccin`, or `?url=<name or URL>`), so a link
// reproduces it. Light or dark is the viewer's own choice, saved by `colorScheme`.
function readUrl() {
  const params = new URLSearchParams(window.location.search);
  return {
    id: params.get("theme") ?? DEFAULT_ID,
    url: params.get("url") ?? "",
  };
}

function writeUrl(id: string, url: string) {
  const params = new URLSearchParams();
  if (id === "url") params.set("url", url);
  else if (id !== DEFAULT_ID) params.set("theme", id);
  const search = params.toString();
  // Keep the hash, which says what page is open, so a reload stays on it.
  const path = search ? `?${search}` : window.location.pathname;
  window.history.replaceState(null, "", path + window.location.hash);
}

export function ThemeSwitcher() {
  const [initial] = useState(readUrl);
  const [id, setId] = useState(initial.url ? "url" : initial.id);
  const { value: scheme } = usePreference(colorScheme);
  const [url, setUrl] = useState(initial.url);
  const [loaded, setLoaded] = useState<Theme>();
  const [error, setError] = useState<string>();

  const theme = id === "url" ? loaded : themes.find((saved) => saved.id === id);

  useEffect(() => applyTheme(theme), [theme]);
  useEffect(() => writeUrl(id, url), [id, url]);

  async function load(source: string) {
    setError(undefined);
    try {
      setLoaded(await loadTheme(source));
      setId("url");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : String(cause));
    }
  }

  // Load a theme named in the URL once, on the first render.
  useEffect(() => {
    if (initial.url) load(initial.url);
  }, []);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (url.trim()) load(url.trim());
  }

  return (
    <div className="sticky top-0 z-10 -mx-8 flex flex-wrap items-end gap-4 border-b bg-background px-8 py-4">
      <div className="flex max-w-full flex-col gap-2">
        <Label htmlFor="playground-theme">Theme</Label>
        <select
          id="playground-theme"
          value={id}
          onChange={(event) => setId(event.target.value)}
          className="h-9 rounded-md border border-input bg-background px-2 text-sm"
        >
          <option value={DEFAULT_ID}>roop default (b1a0R3VlC)</option>
          {groups.map((group) => (
            <optgroup key={group.source} label={group.label}>
              {themes
                .filter((saved) => saved.source === group.source)
                .map((saved) => (
                  <option key={saved.id} value={saved.id}>
                    {saved.label}
                  </option>
                ))}
            </optgroup>
          ))}
          {loaded && <option value="url">{loaded.label} (loaded)</option>}
        </select>
      </div>

      <form onSubmit={onSubmit} className="flex flex-col gap-2">
        <Label htmlFor="playground-theme-url">tweakcn theme name or registry URL</Label>
        <div className="flex gap-2">
          <Input
            id="playground-theme-url"
            value={url}
            onChange={(event) => setUrl(event.target.value)}
            placeholder="sunset-horizon"
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? "playground-theme-error" : undefined}
          />
          <Button type="submit" variant="outline">
            Load
          </Button>
        </div>
      </form>

      <div className="flex flex-col gap-2">
        <Label htmlFor="playground-color-scheme">Mode</Label>
        <select
          id="playground-color-scheme"
          value={scheme}
          onChange={(event) => colorScheme.set(event.target.value as ColorSchemeValue)}
          className="h-9 rounded-md border border-input bg-background px-2 text-sm"
        >
          <option value="system">System</option>
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>
      </div>

      {error && (
        <p id="playground-theme-error" role="alert" className="w-full text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
