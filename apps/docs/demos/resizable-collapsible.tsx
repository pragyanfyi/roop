"use client";

import { Resizable, ResizableHandle, ResizablePanel } from "@roop/ui";
import { HomeIcon, SearchIcon, SettingsIcon } from "lucide-react";

const links = [
  { label: "Home", icon: HomeIcon },
  { label: "Search", icon: SearchIcon },
  { label: "Settings", icon: SettingsIcon },
];

export default function ResizableCollapsible() {
  return (
    <div className="h-48 w-full max-w-md overflow-hidden rounded-lg border">
      <Resizable>
        <ResizablePanel
          defaultSize="160px"
          minSize="120px"
          maxSize="240px"
          collapsible
          collapsedSize="48px"
        >
          {({ collapsed }) => (
            <ul className="flex flex-col py-1">
              {links.map(({ label, icon: Icon }) => (
                <li key={label} className="flex h-10 items-center gap-3 px-4 text-sm">
                  <Icon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
                  <span className={collapsed ? "sr-only" : "truncate"}>{label}</span>
                </li>
              ))}
            </ul>
          )}
        </ResizablePanel>
        <ResizableHandle grip aria-label="Resize sidebar" />
        <ResizablePanel>
          <div className="p-4 text-sm font-medium">Home</div>
        </ResizablePanel>
      </Resizable>
    </div>
  );
}
