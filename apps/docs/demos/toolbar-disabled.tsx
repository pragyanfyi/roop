import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarSeparator } from "@roop/ui";
import { MessageSquareIcon, Redo2Icon, Undo2Icon } from "lucide-react";

export default function ToolbarDisabled() {
  return (
    <Toolbar aria-label="Review">
      <ToolbarGroup disabled aria-label="History">
        <ToolbarButton size="sm" aria-label="Undo">
          <Undo2Icon aria-hidden="true" />
        </ToolbarButton>
        <ToolbarButton size="sm" aria-label="Redo">
          <Redo2Icon aria-hidden="true" />
        </ToolbarButton>
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarButton size="sm">
        <MessageSquareIcon aria-hidden="true" />
        Comment
      </ToolbarButton>
      <ToolbarButton size="sm" disabled focusableWhenDisabled={false}>
        Resolve
      </ToolbarButton>
    </Toolbar>
  );
}
