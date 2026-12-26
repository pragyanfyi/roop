"use client";

import {
  Autocomplete,
  AutocompleteClear,
  AutocompleteContent,
  AutocompleteInput,
  AutocompleteInputGroup,
} from "@roop/ui";
import { SearchIcon } from "lucide-react";
import * as React from "react";

const recent = ["dark mode", "keyboard shortcuts"];
const topics = [...recent, "installation", "theming", "server components"];

export default function AutocompleteSearch() {
  const [searched, setSearched] = React.useState("");

  return (
    <search className="flex w-full max-w-xs flex-col gap-3">
      <Autocomplete
        items={topics}
        emptyItems={recent}
        openOnFocus
        submitOnSelect
        onSubmit={(value) => setSearched(value)}
      >
        <AutocompleteInputGroup>
          <SearchIcon aria-hidden="true" />
          <AutocompleteInput type="search" aria-label="Search the docs" placeholder="Search…" />
          <AutocompleteClear />
        </AutocompleteInputGroup>
        <AutocompleteContent />
      </Autocomplete>
      <p role="status" className="text-sm text-muted-foreground">
        {searched ? `Searched for “${searched}”.` : "Press Enter or pick a suggestion."}
      </p>
    </search>
  );
}
