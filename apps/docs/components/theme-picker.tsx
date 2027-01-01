"use client";

import {
  Button,
  Command,
  CommandDialog,
  CommandDialogContent,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandItemText,
  CommandList,
} from "@roop/ui";
import { CheckIcon, PaletteIcon } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useSearch } from "@/components/search-provider";
import { ThemeSwatches } from "@/components/theme-swatches";
import { parseTheme } from "@/lib/parse-theme";
import {
  findTheme,
  getTheme,
  loadTheme,
  resetTheme,
  setTheme,
  showTheme,
  type Theme,
  useTheme,
} from "@/lib/theme";
import { useThemeGroups } from "@/lib/theme-groups";

type ThemePickerProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

// Every theme in a searchable list. The site tries on each one as the arrow keys or typing reach
// it; Enter or a click keeps it, and closing any other way puts the old one back.
export function ThemePicker({ open, onOpenChange }: ThemePickerProps) {
  const theme = useTheme();

  function changeOpen(next: boolean) {
    if (!next) showTheme(getTheme());
    onOpenChange(next);
  }

  return (
    <CommandDialog open={open} onOpenChange={changeOpen}>
      {/* No backdrop, so the page shows the theme being tried. */}
      <CommandDialogContent
        backdrop={false}
        title="Change theme"
        description="Pick a theme for the whole site."
      >
        <ThemeCommand />
        <div className="flex items-center justify-between gap-2 border-t p-2">
          <Button
            variant="ghost"
            size="sm"
            render={<Link href="/themes" />}
            onClick={() => changeOpen(false)}
          >
            Browse all themes
          </Button>
          {theme.id === "roop" ? null : (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                resetTheme();
                changeOpen(false);
              }}
            >
              Reset to roop
            </Button>
          )}
        </div>
      </CommandDialogContent>
    </CommandDialog>
  );
}

// The list, apart from the dialog so each visit starts with an empty field. A tweakcn link or
// shadcn preset in the field is looked up and offered as a theme.
function ThemeCommand() {
  const theme = useTheme();
  const groups = useThemeGroups();
  const [query, setQuery] = useState("");
  const [highlighted, setHighlighted] = useState<string | null>(theme.id);
  const pasted = parseTheme(query);
  const lookup = pasted && !findTheme(pasted) ? pasted : undefined;
  const [answer, setAnswer] = useState<{ id: string; found?: Theme }>();
  const found = answer && answer.id === lookup ? answer.found : undefined;

  useEffect(() => {
    if (!pasted) return;
    let cancelled = false;
    // Waits for a pause, in case the link is being typed.
    const timer = setTimeout(async () => {
      const found = await loadTheme(pasted).catch(() => undefined);
      if (cancelled) return;
      setAnswer({ id: pasted, found });
      if (!found) return;
      setHighlighted(pasted);
      showTheme(found);
    }, 250);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [pasted]);

  return (
    <Command
      value={highlighted}
      query={query}
      onQueryChange={setQuery}
      onValueChange={async (id, { reason }) => {
        setHighlighted(id);
        // Not on hover, or crossing the list with the pointer would flash through themes.
        if (id && (reason === "list-navigation" || reason === "input-change")) {
          showTheme(await loadTheme(id));
        }
      }}
      onAction={async (id) => setTheme(await loadTheme(id))}
    >
      <CommandInput aria-label="Search themes" placeholder="Search, or paste a theme link…" />
      <CommandEmpty>
        {!lookup
          ? "No theme by that name."
          : answer?.id === lookup
            ? "Couldn’t find a theme there."
            : "Getting the theme…"}
      </CommandEmpty>
      <CommandList>
        {found ? <ThemeItem theme={found} keywords={[query]} /> : null}
        {groups.map((group) => (
          <CommandGroup key={group.source}>
            <CommandGroupLabel>{group.title}</CommandGroupLabel>
            {group.themes.map((item) => (
              <ThemeItem
                key={item.id}
                theme={item}
                current={item.id === theme.id}
                // The link to a theme that's already here finds it too.
                keywords={item.id === pasted ? [item.line, query] : [item.line]}
              />
            ))}
          </CommandGroup>
        ))}
      </CommandList>
    </Command>
  );
}

function ThemeItem({
  theme,
  current = false,
  keywords,
}: {
  theme: Theme;
  current?: boolean;
  keywords: string[];
}) {
  return (
    <CommandItem value={theme.id} label={theme.name} keywords={keywords}>
      <CommandItemText>{theme.name}</CommandItemText>
      <span className="ms-auto flex items-center gap-3">
        {current ? <CheckIcon aria-label="Current theme" /> : null}
        <span data-theme={theme.id}>
          <span className="theme-gallery flex">
            <ThemeSwatches size="sm" />
          </span>
        </span>
      </span>
    </CommandItem>
  );
}

// Shows the current theme's name and opens the picker.
export function ThemeTrigger({ className, onClick }: { className?: string; onClick?: () => void }) {
  const { name } = useTheme();
  const { openThemes } = useSearch();
  return (
    <Button
      variant="outline"
      size="sm"
      aria-label={`${name}, change theme`}
      className={className}
      onClick={() => {
        onClick?.();
        openThemes();
      }}
    >
      <PaletteIcon aria-hidden="true" />
      <span className="max-w-32 truncate">{name}</span>
    </Button>
  );
}
