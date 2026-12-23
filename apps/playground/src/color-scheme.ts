import { createColorScheme, createLocalStorage } from "@roop/ui";

// The playground's light, dark or system choice, applied to the whole page by the Preferences in
// app.tsx and shared by the Mode switcher and the Preferences demo. It's saved in localStorage, and
// the inline script in index.html applies it before first paint. Keep the key in sync with it.
export const colorScheme = createColorScheme({
  global: true,
  storage: createLocalStorage("roop-color-scheme"),
});
