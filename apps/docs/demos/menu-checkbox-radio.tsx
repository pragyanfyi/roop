"use client";

import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroupLabel,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuTrigger,
} from "@roop/ui";
import { useState } from "react";

export default function MenuCheckboxRadio() {
  const [statusBar, setStatusBar] = useState(true);
  const [minimap, setMinimap] = useState(false);
  const [panel, setPanel] = useState("bottom");
  return (
    <div className="flex flex-col items-center gap-3">
      <Menu>
        <MenuTrigger>View</MenuTrigger>
        <MenuContent className="w-48">
          <MenuCheckboxItem value="status-bar" checked={statusBar} onCheckedChange={setStatusBar}>
            Status bar
          </MenuCheckboxItem>
          <MenuCheckboxItem value="minimap" checked={minimap} onCheckedChange={setMinimap}>
            Minimap
          </MenuCheckboxItem>
          <MenuSeparator />
          <MenuRadioGroup name="panel" value={panel} onValueChange={setPanel}>
            <MenuGroupLabel>Panel position</MenuGroupLabel>
            <MenuRadioItem value="bottom">Bottom</MenuRadioItem>
            <MenuRadioItem value="left">Left</MenuRadioItem>
            <MenuRadioItem value="right">Right</MenuRadioItem>
          </MenuRadioGroup>
        </MenuContent>
      </Menu>
      <p className="text-sm text-muted-foreground">
        Status bar {statusBar ? "on" : "off"}, minimap {minimap ? "on" : "off"}, panel at the{" "}
        {panel}.
      </p>
    </div>
  );
}
