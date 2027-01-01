import { type Theme, useAddedThemes } from "@/lib/theme";
import { themes } from "@/lib/themes.json";

type ThemeGroup = { source: string; title: string; themes: Theme[] };

// The built-in themes under the headings they're shown with.
const builtInGroups: ThemeGroup[] = [
  { source: "roop", title: "roop themes" },
  { source: "tweakcn", title: "tweakcn" },
  { source: "community", title: "tweakcn community" },
].map((group) => ({ ...group, themes: themes.filter((theme) => theme.source === group.source) }));

// Every theme, the added ones first.
export function useThemeGroups(): ThemeGroup[] {
  const added = useAddedThemes();
  if (added.length === 0) return builtInGroups;
  return [{ source: "added", title: "Your themes", themes: added }, ...builtInGroups];
}
