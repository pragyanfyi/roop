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
import * as React from "react";

const issues = [
  "Login fails on Safari",
  "Logout keeps the session",
  "Dark mode flashes on load",
  "Export to CSV",
  "Search is slow",
];

export default function CommandLoading() {
  const [query, setQuery] = React.useState("");
  const [results, setResults] = React.useState(issues);
  const [loading, setLoading] = React.useState(false);

  // Stands in for a search on your server.
  React.useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      const text = query.trim().toLowerCase();
      setResults(issues.filter((issue) => issue.toLowerCase().includes(text)));
      setLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div className="w-full max-w-md">
      <Command
        filter={false}
        status={loading ? "loading" : "idle"}
        query={query}
        onQueryChange={setQuery}
      >
        <CommandInput aria-label="Search issues" placeholder="Search issues…" />
        <CommandStatus>{(state) => (state.loading ? "Searching…" : null)}</CommandStatus>
        <CommandEmpty>
          {(state) => (state.empty && !state.loading ? `No issues match “${state.query}”.` : null)}
        </CommandEmpty>
        <CommandList>
          {results.map((issue) => (
            <CommandItem key={issue} value={issue}>
              <CommandItemText>{issue}</CommandItemText>
            </CommandItem>
          ))}
        </CommandList>
      </Command>
    </div>
  );
}
