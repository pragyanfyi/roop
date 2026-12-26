import {
  Menu,
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuItemIcon,
  MenuSeparator,
  MenuTrigger,
} from "@roop/ui";
import { CreditCardIcon, LogOutIcon, SettingsIcon, UserIcon, UsersIcon } from "lucide-react";

export default function MenuDemo() {
  return (
    <Menu>
      <MenuTrigger>My account</MenuTrigger>
      <MenuContent className="w-56">
        <MenuGroup>
          <MenuGroupLabel>ada@example.com</MenuGroupLabel>
          <MenuItem value="profile" shortcut="mod+shift+p">
            <MenuItemIcon>
              <UserIcon />
            </MenuItemIcon>
            Profile
          </MenuItem>
          <MenuItem value="billing">
            <MenuItemIcon>
              <CreditCardIcon />
            </MenuItemIcon>
            Billing
          </MenuItem>
          <MenuItem value="settings" shortcut="mod+,">
            <MenuItemIcon>
              <SettingsIcon />
            </MenuItemIcon>
            Settings
          </MenuItem>
        </MenuGroup>
        <MenuSeparator />
        <MenuItem value="team" disabled>
          <MenuItemIcon>
            <UsersIcon />
          </MenuItemIcon>
          Invite people
        </MenuItem>
        <MenuSeparator />
        <MenuItem value="sign-out">
          <MenuItemIcon>
            <LogOutIcon />
          </MenuItemIcon>
          Sign out
        </MenuItem>
      </MenuContent>
    </Menu>
  );
}
