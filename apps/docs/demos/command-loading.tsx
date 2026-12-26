"use client";

import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandItemText,
  CommandList,
  CommandStatus,
} from "@roop/ui";
import { useAsyncOptions } from "@ui-sdk/react/async-options";

const issues = [
  "Login fails on Safari",
  "Logout keeps the session",
  "Dark mode flashes on load",
  "Export to CSV",
  "Search is slow",
];

// Stands in for a search on your server. Pass `signal` to `fetch` to drop outdated requests.
async function searchIssues(query: string, { signal }: { signal: AbortSignal }) {
  await new Promise((resolve) => setTimeout(resolve, 400));
  signal.throwIfAborted();
  const text = query.trim().toLowerCase();
  return issues.filter((issue) => issue.toLowerCase().includes(text));
}

export default function CommandLoading() {
  const search = useAsyncOptions(searchIssues, { immediate: true });

  return (
    <div className="w-full max-w-md">
      <Command filter={false} status={search.status} onQueryChange={search.setQuery}>
        <CommandInput aria-label="Search issues" placeholder="Search issues…" />
        <CommandStatus>{(state) => (state.loading ? "Searching…" : null)}</CommandStatus>
        <CommandEmpty>
          {(state) => (state.empty && !state.loading ? `No issues match “${state.query}”.` : null)}
        </CommandEmpty>
        <CommandList>
          {search.items.map((issue) => (
            <CommandItem key={issue} value={issue}>
              <CommandItemText>{issue}</CommandItemText>
            </CommandItem>
          ))}
        </CommandList>
      </Command>
    </div>
  );
}
