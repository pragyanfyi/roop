"use client";

import * as React from "react";
import { SearchDialog } from "@/components/search";

type SearchContextValue = { open: () => void };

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

// Mounts the search dialog once, opens it on ⌘K / Ctrl+K or "/", and shares `open()`.
function SearchProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = React.useState(false);
  const value = React.useMemo(() => ({ open: () => setIsOpen(true) }), []);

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
    </SearchContext.Provider>
  );
}

export { SearchProvider, useSearch };
