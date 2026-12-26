import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandItemIcon,
  CommandItemText,
  CommandList,
  CommandPage,
} from "@roop/ui";
import { LogOutIcon, PaletteIcon, UsersIcon } from "lucide-react";

export default function CommandPages() {
  return (
    <div className="w-full max-w-md">
      <Command>
        <CommandInput aria-label="Search actions" placeholder="Search actions…" />
        <CommandEmpty />
        <CommandList>
          <CommandPage>
            <CommandItem value="theme" page="theme">
              <CommandItemIcon>
                <PaletteIcon />
              </CommandItemIcon>
              <CommandItemText>Change theme…</CommandItemText>
            </CommandItem>
            <CommandItem value="team" page="team">
              <CommandItemIcon>
                <UsersIcon />
              </CommandItemIcon>
              <CommandItemText>Switch team…</CommandItemText>
            </CommandItem>
            <CommandItem value="log-out">
              <CommandItemIcon>
                <LogOutIcon />
              </CommandItemIcon>
              <CommandItemText>Log out</CommandItemText>
            </CommandItem>
          </CommandPage>
          <CommandPage value="theme">
            {["Light", "Dark", "System"].map((theme) => (
              <CommandItem key={theme} value={theme}>
                <CommandItemText>{theme}</CommandItemText>
              </CommandItem>
            ))}
          </CommandPage>
          <CommandPage value="team">
            {["Design", "Engineering", "Marketing"].map((team) => (
              <CommandItem key={team} value={team}>
                <CommandItemText>{team}</CommandItemText>
              </CommandItem>
            ))}
          </CommandPage>
        </CommandList>
      </Command>
    </div>
  );
}
