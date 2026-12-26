import {
  Menu,
  MenuContent,
  MenuItem,
  MenuSeparator,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
} from "@roop/ui";

export default function MenuSubmenu() {
  return (
    <Menu>
      <MenuTrigger>Actions</MenuTrigger>
      <MenuContent className="w-48">
        <MenuItem value="rename">Rename</MenuItem>
        <MenuItem value="duplicate" shortcut="mod+d">
          Duplicate
        </MenuItem>
        <MenuSub>
          <MenuSubTrigger>Share</MenuSubTrigger>
          <MenuSubContent className="w-44">
            <MenuItem value="copy-link">Copy link</MenuItem>
            <MenuItem value="email">Email</MenuItem>
            <MenuItem value="embed">Embed</MenuItem>
          </MenuSubContent>
        </MenuSub>
        <MenuSeparator />
        <MenuItem value="delete" destructive shortcut="mod+backspace">
          Delete
        </MenuItem>
      </MenuContent>
    </Menu>
  );
}
