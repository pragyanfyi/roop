"use client";

import {
  Button,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  Input,
  InputClear,
  InputGroup,
} from "@roop/ui";
import { SearchIcon } from "lucide-react";
import { useRef, useState } from "react";

const projects = ["Website redesign", "Mobile app", "Brand guidelines", "Quarterly report"];

export default function EmptySearch() {
  const [query, setQuery] = useState("Annual budget");
  const input = useRef<HTMLInputElement>(null);
  const results = projects.filter((name) =>
    name.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <InputGroup>
        <SearchIcon />
        <Input
          ref={input}
          aria-label="Search projects"
          placeholder="Search projects…"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <InputClear />
      </InputGroup>
      <p role="status" className="sr-only">
        {results.length === 0 ? "No projects found" : `${results.length} projects`}
      </p>
      <div className="flex min-h-64 flex-col">
        {results.length === 0 ? (
          <Empty>
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <SearchIcon />
              </EmptyMedia>
              <EmptyTitle>No results for “{query.trim()}”</EmptyTitle>
              <EmptyDescription>Check the spelling, or search for something else.</EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setQuery("");
                  input.current?.focus();
                }}
              >
                Clear search
              </Button>
            </EmptyContent>
          </Empty>
        ) : (
          <ul className="divide-y rounded-xl border text-sm">
            {results.map((name) => (
              <li key={name} className="px-4 py-3">
                {name}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
