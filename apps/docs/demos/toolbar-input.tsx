import { Toolbar, ToolbarButton, ToolbarInput, ToolbarSeparator } from "@roop/ui";
import { ChevronDownIcon, ChevronUpIcon } from "lucide-react";

export default function ToolbarInputDemo() {
  return (
    <Toolbar aria-label="Find in document">
      <ToolbarInput aria-label="Find" placeholder="Find…" className="h-8" />
      <ToolbarSeparator />
      <ToolbarButton size="sm" aria-label="Previous match">
        <ChevronUpIcon aria-hidden="true" />
      </ToolbarButton>
      <ToolbarButton size="sm" aria-label="Next match">
        <ChevronDownIcon aria-hidden="true" />
      </ToolbarButton>
    </Toolbar>
  );
}
