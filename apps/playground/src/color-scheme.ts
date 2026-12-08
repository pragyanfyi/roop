import { useEffect, useState } from "react";

// The playground's light, dark or system choice. It's saved in localStorage, so it survives
// reloads, and the inline script in index.html applies it before first paint. Keep the key and the
// logic here in sync with that script.
export type ColorScheme = "light" | "dark" | "system";

const STORAGE_KEY = "roop-color-scheme";
const query = "(prefers-color-scheme: dark)";

function readColorScheme(): ColorScheme {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch {}
  return "system";
}

function saveColorScheme(scheme: ColorScheme) {
  try {
    if (scheme === "system") localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, scheme);
  } catch {}
}

function applyDark(dark: boolean) {
  document.documentElement.classList.toggle("dark", dark);
  document.documentElement.style.colorScheme = dark ? "dark" : "light";
}

// Returns the choice and a setter. On "system" it follows the OS setting, including changes made
// while the page is open.
export function useColorScheme() {
  const [scheme, setScheme] = useState(readColorScheme);

  useEffect(() => {
    saveColorScheme(scheme);
    if (scheme !== "system") {
      applyDark(scheme === "dark");
      return;
    }
    const media = matchMedia(query);
    const update = () => applyDark(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [scheme]);

  return [scheme, setScheme] as const;
}
