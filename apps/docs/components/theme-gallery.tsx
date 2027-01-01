"use client";

import { Button, Card, CardContent, RadioGroup, RadioGroupItem } from "@roop/ui";
import { XIcon } from "lucide-react";
import { useEffect } from "react";
import { ThemeSwatches } from "@/components/theme-swatches";
import {
  loadCardFonts,
  loadTheme,
  removeTheme,
  setTheme,
  type Theme,
  useAddedThemes,
  useTheme,
} from "@/lib/theme";
import { useThemeGroups } from "@/lib/theme-groups";

// Every theme as a card, in one radio group, so the arrow keys try them one after another. The
// whole site changes to the chosen one.
export function ThemeGallery() {
  const theme = useTheme();
  const groups = useThemeGroups();
  const added = useAddedThemes();
  useEffect(() => loadCardFonts(added), [added]);

  return (
    <RadioGroup
      aria-label="Theme"
      value={theme.id}
      onValueChange={async (id) => {
        if (id) setTheme(await loadTheme(id));
      }}
    >
      <div className="flex flex-col gap-16">
        {groups.map((group) => (
          <section key={group.source} aria-labelledby={`${group.source}-themes`}>
            <h2
              id={`${group.source}-themes`}
              className="mb-5 flex items-baseline gap-2 text-lg font-medium"
            >
              {group.title}
              <span className="text-sm font-normal text-muted-foreground tabular-nums">
                {group.themes.length}
              </span>
            </h2>
            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4 min-[100rem]:grid-cols-6">
              {group.themes.map((theme) => (
                // Sized out here, where spacing is the page's, so every card is the same height.
                <div key={theme.id} className="relative flex h-40 sm:h-44">
                  <ThemeCard theme={theme} />
                  {group.source === "added" ? <RemoveTheme theme={theme} /> : null}
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </RadioGroup>
  );
}

// The theme's name set in its own font, over its palette. `data-theme` gives everything inside,
// the Card included, that theme's variables.
function ThemeCard({ theme }: { theme: Theme }) {
  return (
    <label
      data-theme={theme.id}
      className="theme-card group relative flex w-full cursor-pointer rounded-xl text-foreground outline-offset-3 outline-foreground has-data-checked:outline-2 has-focus-visible:ring-3 has-focus-visible:ring-ring/50"
    >
      <Card size="sm" className="w-full">
        <CardContent className="flex-1">
          <div className="flex h-full flex-col justify-between gap-3">
            <span className="theme-heading pe-5 text-lg leading-tight font-semibold wrap-break-word sm:text-2xl xl:text-3xl">
              {theme.name}
            </span>
            <span className="flex flex-col gap-2.5">
              <ThemeSwatches />
              <span className="truncate text-xs text-muted-foreground">{theme.line}</span>
            </span>
          </div>
        </CardContent>
      </Card>
      <span className="absolute end-4 top-4 flex opacity-0 group-has-data-checked:opacity-100">
        <RadioGroupItem value={theme.id} />
      </span>
    </label>
  );
}

// Sits over the card, not in its label, which would make it part of the radio's name.
function RemoveTheme({ theme }: { theme: Theme }) {
  return (
    <span data-theme={theme.id} className="absolute end-2 bottom-2">
      <span className="theme-gallery flex">
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label={`Remove ${theme.name}`}
          onClick={() => {
            removeTheme(theme.id);
            // The button is gone, so focus goes to the chosen card.
            requestAnimationFrame(() => {
              const chosen = document.querySelector<HTMLElement>(
                'main [role="radio"][aria-checked="true"]',
              );
              chosen?.focus({ preventScroll: true });
            });
          }}
        >
          <XIcon aria-hidden="true" />
        </Button>
      </span>
    </span>
  );
}
