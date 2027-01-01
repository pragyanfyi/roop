"use client";

import * as React from "react";
import { SearchDialog } from "@/components/search";
import { ThemePicker } from "@/components/theme-picker";

type SearchContextValue = { open: () => void; openThemes: () => void };

const SearchContext = React.createContext<SearchContextValue | null>(null);

function useSearch() {
  const context = React.useContext(SearchContext);
  if (!context) throw new Error("useSearch must be used inside SearchProvider");
  return context;
}

// Typing "/" into a field types a slash, so the shortcut only fires outside of one.
function isTyping(target: EventTarget | null) {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
  );
}

// Mounts the search dialog and the theme picker once, and shares what opens them. ⌘K / Ctrl+K or
// "/" opens the search.
function SearchProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [themesOpen, setThemesOpen] = React.useState(false);
  const value = React.useMemo(
    () => ({ open: () => setIsOpen(true), openThemes: () => setThemesOpen(true) }),
    [],
  );

  React.useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented || event.isComposing) return;
      const modK =
        event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey) && !event.altKey;
      const slash =
        event.key === "/" &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey &&
        !isTyping(event.target);
      if (!modK && !slash) return;
      event.preventDefault();
      setIsOpen((current) => (modK ? !current : true));
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <SearchContext.Provider value={value}>
      {children}
      <SearchDialog open={isOpen} onOpenChange={setIsOpen} />
      <ThemePicker open={themesOpen} onOpenChange={setThemesOpen} />
    </SearchContext.Provider>
  );
}

export { SearchProvider, useSearch };
