import { themes } from "./themes.json";

// Kept apart from lib/theme.ts, a client module, so the server layout can import it.

export const THEME_KEY = "roop-theme";
/** The id of the <style> with the variables of a theme app/themes.css doesn't have. */
export const styleId = (id: string) => `theme-css-${id}`;
export const FONT_LINK_ID = "theme-font";

// Puts the theme from `?theme=`, or else the saved one, on <html> before first paint. A tweakcn
// community theme nobody has opened here before isn't known yet: ThemeSync fetches it.
export const themeScript = `(() => {
  try {
    const builtIn = new Set(${JSON.stringify(themes.map((theme) => theme.id))});
    const saved = JSON.parse(localStorage.getItem("${THEME_KEY}") ?? "null");
    const asked = new URLSearchParams(location.search).get("theme");
    const id = builtIn.has(asked) ? asked : saved?.id;
    if (!id || id === "roop") return;
    if (!builtIn.has(id)) {
      const style = document.createElement("style");
      style.id = "${styleId("")}" + id;
      style.textContent = saved.css;
      document.head.append(style);
    }
    if (saved?.id === id && saved.fontUrl) {
      const link = document.createElement("link");
      link.id = "${FONT_LINK_ID}";
      link.rel = "stylesheet";
      link.href = saved.fontUrl;
      document.head.append(link);
    }
    document.documentElement.dataset.theme = id;
  } catch {}
})();`;
