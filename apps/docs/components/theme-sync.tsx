"use client";

import { toast } from "@roop/ui";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";
import {
  addCss,
  findTheme,
  getTheme,
  loadTheme,
  setTheme,
  showTheme,
  useAddedThemes,
  useTheme,
  writeThemeToUrl,
} from "@/lib/theme";

// Keeps <html>, the saved theme and the address bar on the same theme. A link's `?theme=` wins
// when the site opens. After that the theme picked here does, so going back to a page visited in
// another theme doesn't change it. Needs a Suspense boundary, for `useSearchParams`.
export function ThemeSync() {
  const theme = useTheme();
  const added = useAddedThemes();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  // The page and theme from when a link's theme had to be fetched. While both are the same the URL
  // is left alone, so if the fetch fails a reload can try again.
  const waiting = useRef<{ pathname: string; themeId: string }>(null);

  useEffect(() => {
    const asked = new URLSearchParams(window.location.search).get("theme");
    const before = getTheme().id;
    if (!asked || asked === before) return;
    const known = findTheme(asked);
    if (known) {
      setTheme(known);
      return;
    }
    let cancelled = false;
    waiting.current = { pathname: window.location.pathname, themeId: before };
    loadTheme(asked).then(
      (found) => {
        // A theme picked meanwhile is the newer choice.
        if (!cancelled && getTheme().id === before) setTheme(found);
      },
      () => {
        if (!cancelled) toast.error("Couldn’t load this link’s theme. Reload to try again.");
      },
    );
    return () => {
      cancelled = true;
    };
  }, []);

  // `theme` is roop's while hydrating, so this reads the store.
  useEffect(() => showTheme(getTheme()), [theme]);

  // For their cards, and their rows in the picker.
  useEffect(() => added.forEach(addCss), [added]);

  // A new page arrives without the theme in its URL, so this runs on those too. It waits for a
  // pause, because holding an arrow key in the gallery changes the theme many times a second.
  // It reads the store too, so its dependencies only say when to run.
  useEffect(() => {
    const timer = setTimeout(() => {
      const { current } = waiting;
      if (current?.pathname === pathname && current.themeId === getTheme().id) return;
      waiting.current = null;
      writeThemeToUrl();
    }, 200);
    return () => clearTimeout(timer);
  }, [theme, pathname, searchParams]);

  return null;
}
