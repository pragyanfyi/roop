"use client";

import {
  Menu,
  Menubar,
  MenubarTrigger,
  MenuCheckboxItem,
  MenuContent,
  MenuGroupLabel,
  MenuItem,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
} from "@roop/ui";
import { useState } from "react";

export default function MenubarDemo() {
  const [wordCount, setWordCount] = useState(true);
  const [zoom, setZoom] = useState("100");
  return (
    <Menubar aria-label="Notes">
      <Menu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenuContent className="w-56">
          <MenuItem value="new" shortcut="mod+alt+n">
            New note
          </MenuItem>
          <MenuItem value="open" shortcut="mod+o">
            Open…
          </MenuItem>
          <MenuSub>
            <MenuSubTrigger>Export as</MenuSubTrigger>
            <MenuSubContent className="w-40">
              <MenuItem value="pdf">PDF</MenuItem>
              <MenuItem value="markdown">Markdown</MenuItem>
              <MenuItem value="html">HTML</MenuItem>
            </MenuSubContent>
          </MenuSub>
          <MenuSeparator />
          <MenuItem value="print" shortcut="mod+p">
            Print…
          </MenuItem>
        </MenuContent>
      </Menu>
      <Menu>
        <MenubarTrigger>Edit</MenubarTrigger>
        <MenuContent className="w-48">
          <MenuItem value="undo" shortcut="mod+z">
            Undo
          </MenuItem>
          <MenuItem value="redo" shortcut="mod+shift+z" disabled>
            Redo
          </MenuItem>
          <MenuSeparator />
          <MenuItem value="cut" shortcut="mod+x">
            Cut
          </MenuItem>
          <MenuItem value="copy" shortcut="mod+c">
            Copy
          </MenuItem>
          <MenuItem value="paste" shortcut="mod+v">
            Paste
          </MenuItem>
        </MenuContent>
      </Menu>
      <Menu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenuContent className="w-48">
          <MenuCheckboxItem value="word-count" checked={wordCount} onCheckedChange={setWordCount}>
            Word count
          </MenuCheckboxItem>
          <MenuSeparator />
          <MenuRadioGroup name="zoom" value={zoom} onValueChange={setZoom}>
            <MenuGroupLabel>Zoom</MenuGroupLabel>
            <MenuRadioItem value="75">75%</MenuRadioItem>
            <MenuRadioItem value="100">100%</MenuRadioItem>
            <MenuRadioItem value="150">150%</MenuRadioItem>
          </MenuRadioGroup>
        </MenuContent>
      </Menu>
      <Menu>
        <MenubarTrigger disabled>Share</MenubarTrigger>
        <MenuContent>
          <MenuItem value="invite">Invite people</MenuItem>
        </MenuContent>
      </Menu>
    </Menubar>
  );
}
