import { themes } from "@/lib/themes.json";

// The roop themes come from presets too, so pasting one's code finds its card.
const byCode = new Map(
  themes
    .filter((theme) => theme.source === "roop")
    .map((theme) => [theme.line.split(", ")[1], theme.id]),
);

// Finds the theme a pasted text points to, and gives its id: a tweakcn link, or a shadcn preset as
// a code, a link or an `init --preset` command. Undefined when it's none of them. Whether there is
// such a theme is for `loadTheme` to find out.
export function parseTheme(text: string): string | undefined {
  const tweakcn =
    text.match(/\btweakcn\.com\/(?:(?:r\/)?themes|editor\/theme)\/([a-z0-9-]+)/i) ??
    text.match(/\btweakcn\.com\/\S*[?&]theme=([a-z0-9-]+)/i);
  if (tweakcn) return `tweakcn-${tweakcn[1]}`;
  const code =
    text.match(/(?:[?&]preset=|--preset[=\s]+["']?)([a-z0-9]+)/i)?.[1] ??
    // By itself, only with a digit or a capital in it, or a search for "amber" would look like one.
    text.trim().match(/^(?=.*[A-Z0-9])[ab][a-zA-Z0-9]{3,9}$/)?.[0];
  return code && (byCode.get(code) ?? `shadcn-${code}`);
}
