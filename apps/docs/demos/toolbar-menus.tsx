"use client";

import {
  Menu,
  MenuContent,
  MenuItem,
  MenuTrigger,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  Toolbar,
  ToolbarButton,
  ToolbarSeparator,
} from "@roop/ui";
import { ChevronDownIcon, PlusIcon } from "lucide-react";

const blocks = [
  { value: "paragraph", label: "Paragraph" },
  { value: "heading-1", label: "Heading 1" },
  { value: "heading-2", label: "Heading 2" },
  { value: "quote", label: "Quote" },
];

export default function ToolbarMenus() {
  return (
    <Toolbar aria-label="Editor">
      <Select defaultValue="paragraph">
        <ToolbarButton
          render={<SelectTrigger />}
          size="sm"
          aria-label="Block type"
          className="w-32 justify-start"
        />
        <SelectContent>
          {blocks.map((block) => (
            <SelectItem key={block.value} value={block.value}>
              {block.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <ToolbarSeparator />
      <Menu>
        <ToolbarButton render={<MenuTrigger variant="ghost" />} size="sm">
          <PlusIcon aria-hidden="true" />
          Insert
          <ChevronDownIcon aria-hidden="true" />
        </ToolbarButton>
        <MenuContent>
          <MenuItem value="image">Image</MenuItem>
          <MenuItem value="table">Table</MenuItem>
          <MenuItem value="code">Code block</MenuItem>
        </MenuContent>
      </Menu>
    </Toolbar>
  );
}
