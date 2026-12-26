"use client";

import { Menu, MenuContent, type MenuData, MenuTrigger } from "@roop/ui";
import { useState } from "react";

const items: MenuData = [
  { value: "new", label: "New file", shortcut: "mod+alt+n" },
  { value: "open", label: "Open…", shortcut: "mod+alt+o" },
  { type: "separator" },
  { type: "checkbox", value: "autosave", label: "Autosave", defaultChecked: true },
  { type: "separator" },
  { type: "submenu", label: "Share", items: ["Copy link", "Email"] },
  { value: "delete", label: "Delete", destructive: true },
];

export default function MenuFromData() {
  const [last, setLast] = useState<string | null>(null);
  return (
    <div className="flex flex-col items-center gap-3">
      <Menu items={items} onAction={setLast}>
        <MenuTrigger>File</MenuTrigger>
        <MenuContent className="w-56" />
      </Menu>
      <p className="text-sm text-muted-foreground">
        {last ? `Ran ${last}.` : "Open the menu, or press a shortcut."}
      </p>
    </div>
  );
}
