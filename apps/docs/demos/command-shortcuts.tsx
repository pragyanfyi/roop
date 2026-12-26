"use client";

import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandItemText,
  CommandList,
  CommandShortcut,
} from "@roop/ui";
import * as React from "react";

export default function CommandShortcuts() {
  const [ran, setRan] = React.useState("Nothing");

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <Command onAction={setRan}>
        <CommandInput aria-label="Search file actions" placeholder="Search file actions…" />
        <CommandEmpty />
        <CommandList>
          <CommandItem value="Duplicate" shortcut="mod+shift+d" keywords={["copy", "clone"]}>
            <CommandItemText>Duplicate</CommandItemText>
            <CommandShortcut />
          </CommandItem>
          <CommandItem value="Export" shortcut="mod+shift+e" keywords={["download", "save"]}>
            <CommandItemText>Export</CommandItemText>
            <CommandShortcut />
          </CommandItem>
          <CommandItem value="Move" disabled>
            <CommandItemText>Move</CommandItemText>
          </CommandItem>
        </CommandList>
      </Command>
      <p role="status" className="text-sm text-muted-foreground">
        {ran} ran last
      </p>
    </div>
  );
}
