// Kept apart from lib/color-scheme.ts, a client module, so the server layout can import it.

export const STORAGE_KEY = "roop-color-scheme";

// Applies the saved choice, and on "system" keeps following the OS setting while the page is open.
// It also follows a change made in another tab. It only reads localStorage, so the toggle just
// saves and calls `window.__applyColorScheme`.
export const colorSchemeScript = `(() => {
  const media = matchMedia("(prefers-color-scheme: dark)");
  const apply = () => {
    let scheme = "system";
    try {
      scheme = localStorage.getItem("${STORAGE_KEY}") ?? "system";
    } catch {}
    const dark = scheme === "dark" || (scheme !== "light" && media.matches);
    document.documentElement.classList.toggle("dark", dark);
    document.documentElement.style.colorScheme = dark ? "dark" : "light";
  };
  apply();
  media.addEventListener("change", apply);
  addEventListener("storage", (event) => {
    if (event.key === "${STORAGE_KEY}") apply();
  });
  window.__applyColorScheme = apply;
})();`;
