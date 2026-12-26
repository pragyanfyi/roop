import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandItemIcon,
  CommandItemText,
  CommandList,
  CommandSeparator,
} from "@roop/ui";
import {
  CalculatorIcon,
  CalendarIcon,
  CreditCardIcon,
  SettingsIcon,
  SmileIcon,
  UserIcon,
} from "lucide-react";

const suggestions = [
  { value: "calendar", label: "Calendar", icon: CalendarIcon },
  { value: "emoji", label: "Search emoji", icon: SmileIcon },
  { value: "calculator", label: "Calculator", icon: CalculatorIcon },
];

const settings = [
  { value: "profile", label: "Profile", icon: UserIcon },
  { value: "billing", label: "Billing", icon: CreditCardIcon },
  { value: "settings", label: "Settings", icon: SettingsIcon },
];

export default function CommandDemo() {
  return (
    <div className="w-full max-w-md">
      <Command>
        <CommandInput aria-label="Search commands" placeholder="Type a command or search…" />
        <CommandEmpty />
        <CommandList>
          <CommandGroup>
            <CommandGroupLabel>Suggestions</CommandGroupLabel>
            {suggestions.map(({ value, label, icon: Icon }) => (
              <CommandItem key={value} value={value}>
                <CommandItemIcon>
                  <Icon />
                </CommandItemIcon>
                <CommandItemText>{label}</CommandItemText>
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup>
            <CommandGroupLabel>Settings</CommandGroupLabel>
            {settings.map(({ value, label, icon: Icon }) => (
              <CommandItem key={value} value={value}>
                <CommandItemIcon>
                  <Icon />
                </CommandItemIcon>
                <CommandItemText>{label}</CommandItemText>
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </Command>
    </div>
  );
}
