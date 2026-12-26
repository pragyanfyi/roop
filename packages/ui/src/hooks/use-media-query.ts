"use client";

import * as React from "react";

/**
 * Whether a CSS media query matches, like `"(min-width: 48rem)"`, kept up to date as it changes.
 * It's `false` on the server and while hydrating, so the page hydrates without a mismatch.
 */
function useMediaQuery(query: string): boolean {
  const subscribe = React.useCallback(
    (onChange: () => void) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    [query],
  );
  return React.useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}

export { useMediaQuery };
