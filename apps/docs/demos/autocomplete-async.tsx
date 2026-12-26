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
import { useAsyncOptions } from "@ui-sdk/react/async-options";

const cities = ["Lagos", "Lima", "Lisbon", "London", "Los Angeles", "Madrid", "Mumbai", "Munich"];

// Stands in for a search on your server. Pass `signal` to `fetch` to drop outdated requests.
async function searchCities(query: string, { signal }: { signal: AbortSignal }) {
  await new Promise((resolve) => setTimeout(resolve, 400));
  signal.throwIfAborted();
  const text = query.trim().toLowerCase();
  return cities.filter((city) => city.toLowerCase().startsWith(text));
}

export default function AutocompleteAsync() {
  const search = useAsyncOptions(searchCities, { minLength: 1 });

  return (
    <Field className="w-full max-w-xs">
      <FieldLabel>City</FieldLabel>
      <Autocomplete
        items={search.items}
        filter={false}
        status={search.status}
        onValueChange={search.setQuery}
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
