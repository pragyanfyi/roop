import {
  Field,
  FieldLabel,
  Listbox,
  ListboxItem,
  ListboxItemContent,
  ListboxItemDescription,
  ListboxItemIcon,
} from "@roop/ui";
import { GlobeIcon, LinkIcon, LockIcon } from "lucide-react";

const options = [
  { value: "private", label: "Private", description: "Only people you invite.", icon: LockIcon },
  {
    value: "link",
    label: "Anyone with the link",
    description: "No sign-in needed.",
    icon: LinkIcon,
  },
  { value: "public", label: "Public", description: "Listed and searchable.", icon: GlobeIcon },
];

export default function ListboxDescriptions() {
  return (
    <Field className="w-full max-w-xs">
      <FieldLabel>Who can view</FieldLabel>
      <Listbox defaultValue="private">
        {options.map(({ value, label, description, icon: Icon }) => (
          <ListboxItem key={value} value={value} label={label}>
            <ListboxItemIcon>
              <Icon />
            </ListboxItemIcon>
            <ListboxItemContent>
              {label}
              <ListboxItemDescription>{description}</ListboxItemDescription>
            </ListboxItemContent>
          </ListboxItem>
        ))}
      </Listbox>
    </Field>
  );
}
