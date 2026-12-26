import { Menu, MenuContent, MenuContextTrigger, MenuItem, MenuSeparator } from "@roop/ui";

export default function MenuContext() {
  return (
    <div className="flex h-36 w-full max-w-sm rounded-xl border border-dashed text-center text-sm text-muted-foreground">
      <Menu>
        <MenuContextTrigger tabIndex={0} className="flex flex-1 items-center justify-center">
          Right-click or long-press here
        </MenuContextTrigger>
        <MenuContent className="w-52">
          <MenuItem value="back" shortcut="alt+arrowleft">
            Back
          </MenuItem>
          <MenuItem value="forward" shortcut="alt+arrowright" disabled>
            Forward
          </MenuItem>
          <MenuItem value="reload" shortcut="mod+r">
            Reload
          </MenuItem>
          <MenuSeparator />
          <MenuItem value="save">Save page as…</MenuItem>
          <MenuItem value="print">Print…</MenuItem>
        </MenuContent>
      </Menu>
    </div>
  );
}
