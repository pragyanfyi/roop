"use client";

import {
  Command,
  CommandDialog,
  CommandDialogContent,
  CommandDialogTrigger,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandItemText,
  CommandList,
} from "@roop/ui";
import * as React from "react";

const pages = ["Introduction", "Installation", "Theming", "Components"];

export default function CommandDialogDemo() {
  const [chosen, setChosen] = React.useState("Nothing");

  return (
    <div className="flex flex-col items-center gap-3">
      <CommandDialog>
        <CommandDialogTrigger shortcut="mod+j" className="w-64">
          Search the docs…
        </CommandDialogTrigger>
        <CommandDialogContent title="Search the docs">
          <Command onAction={setChosen}>
            <CommandInput aria-label="Search the docs" placeholder="Search the docs…" />
            <CommandEmpty />
            <CommandList>
              {pages.map((page) => (
                <CommandItem key={page} value={page}>
                  <CommandItemText>{page}</CommandItemText>
                </CommandItem>
              ))}
            </CommandList>
          </Command>
        </CommandDialogContent>
      </CommandDialog>
      <p role="status" className="text-sm text-muted-foreground">
        {chosen} chosen
      </p>
    </div>
  );
}
