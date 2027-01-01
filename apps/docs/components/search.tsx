"use client";

import {
  Button,
  Command,
  CommandDialog,
  CommandDialogContent,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandItemIcon,
  CommandItemText,
  CommandList,
  Kbd,
} from "@roop/ui";
import { useDocsSearch } from "fumadocs-core/search/client";
import { PaletteIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import * as React from "react";
import { useSearch } from "@/components/search-provider";
import { groupResults, plainText } from "@/lib/search";

const CHANGE_THEME = "change-theme";
const changeThemeSearches = ["change theme", "switch theme", "themes", "appearance"];

type SearchDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

// The docs search palette: results come from /api/search, grouped under the page they're on,
// with the page's matching headings and text below it. Enter or a click goes to the result.
// Searching for "theme" also offers to change it.
function SearchDialog({ open, onOpenChange }: SearchDialogProps) {
  const router = useRouter();
  const { openThemes } = useSearch();
  const { search, setSearch, query } = useDocsSearch({ type: "fetch", api: "/api/search" });

  // Start each visit with an empty field.
  React.useEffect(() => {
    if (!open) setSearch("");
  }, [open, setSearch]);

  const results = query.data === "empty" ? [] : query.data;
  const groups = React.useMemo(() => groupResults(results ?? []), [results]);
  const urls = React.useMemo(
    () =>
      new Map(groups.flatMap((group) => [group.page, ...group.entries]).map((r) => [r.id, r.url])),
    [groups],
  );
  const typed = search.trim().toLowerCase();
  const offersThemes =
    typed.length > 2 && changeThemeSearches.some((words) => words.startsWith(typed));
  const loading = search !== "" && (query.isLoading || results === undefined);

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandDialogContent title="Search docs" description="Search the roop documentation.">
        <Command
          filter={false}
          query={search}
          onQueryChange={setSearch}
          status={query.error ? "error" : loading ? "loading" : "idle"}
          onAction={(id) => {
            if (id === CHANGE_THEME) openThemes();
            const url = urls.get(id);
            if (url) router.push(url);
          }}
        >
          <CommandInput aria-label="Search docs" placeholder="Search docs…" />
          <CommandEmpty>
            {search === ""
              ? "Type to search the docs."
              : query.error
                ? "Search isn’t available right now."
                : loading
                  ? "Searching…"
                  : `Nothing found for “${search}”.`}
          </CommandEmpty>
          <CommandList aria-busy={loading || undefined}>
            {groups.map((group) => (
              <CommandGroup key={group.page.id}>
                <CommandItem value={group.page.id} label={plainText(group.page.content)}>
                  <CommandItemText>{plainText(group.page.content)}</CommandItemText>
                </CommandItem>
                {group.entries.map((entry) => (
                  <CommandItem key={entry.id} value={entry.id} label={plainText(entry.content)}>
                    {/* Headings and text sit indented under their page. */}
                    <span className="min-w-0 ps-4 text-muted-foreground in-data-highlighted:text-accent-foreground">
                      <CommandItemText>{plainText(entry.content)}</CommandItemText>
                    </span>
                  </CommandItem>
                ))}
              </CommandGroup>
            ))}
            {offersThemes ? (
              <CommandItem value={CHANGE_THEME}>
                <CommandItemIcon>
                  <PaletteIcon />
                </CommandItemIcon>
                <CommandItemText>Change theme</CommandItemText>
              </CommandItem>
            ) : null}
          </CommandList>
        </Command>
      </CommandDialogContent>
    </CommandDialog>
  );
}

// Opens the search palette. Shows ⌘K on Apple platforms and Ctrl+K elsewhere.
function SearchTrigger() {
  const { open } = useSearch();
  return (
    <Button variant="outline" size="sm" onClick={open}>
      <span>Search docs…</span>
      <Kbd aria-hidden="true" keys="mod+k" />
    </Button>
  );
}

export { SearchDialog, SearchTrigger };
