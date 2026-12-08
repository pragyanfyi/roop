import { useSyncExternalStore } from "react";

// The playground routes on the URL hash, so it needs no router and any static host serves it:
// `#/button` is the Button page, and an empty hash is the home page.
function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

function getSlug() {
  return window.location.hash.replace(/^#\/?/, "");
}

export function useSlug() {
  return useSyncExternalStore(subscribe, getSlug);
}

export function href(slug: string) {
  return `#/${slug}`;
}
