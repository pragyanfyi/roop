"use client";

import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteList,
  AutocompleteStatus,
  Field,
  FieldLabel,
} from "@roop/ui";
import * as React from "react";

const cities = ["Lagos", "Lima", "Lisbon", "London", "Los Angeles", "Madrid", "Mumbai", "Munich"];

export default function AutocompleteAsync() {
  const [query, setQuery] = React.useState("");
  const [results, setResults] = React.useState<string[]>([]);
  const [loading, setLoading] = React.useState(false);

  // Stands in for a search on your server.
  React.useEffect(() => {
    const text = query.trim().toLowerCase();
    setLoading(text !== "");
    const timer = setTimeout(() => {
      setResults(text ? cities.filter((city) => city.toLowerCase().startsWith(text)) : []);
      setLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, [query]);

  return (
    <Field className="w-full max-w-xs">
      <FieldLabel>City</FieldLabel>
      <Autocomplete
        items={results}
        filter={false}
        status={loading ? "loading" : "idle"}
        value={query}
        onValueChange={setQuery}
      >
        <AutocompleteInput placeholder="Type “lo”" />
        <AutocompleteContent>
          <AutocompleteStatus>
            {(state) => (state.loading ? "Searching…" : null)}
          </AutocompleteStatus>
          <AutocompleteEmpty>
            {(state) => (state.empty && !state.loading && state.query ? "No cities found." : null)}
          </AutocompleteEmpty>
          <AutocompleteList />
        </AutocompleteContent>
      </Autocomplete>
    </Field>
  );
}
