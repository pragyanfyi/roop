import {
  Field,
  FieldLabel,
  type TriggerDefinition,
  TriggerMenu,
  TriggerMenuContent,
  TriggerMenuEmpty,
  TriggerMenuInput,
  TriggerMenuItem,
  TriggerMenuItemIcon,
  TriggerMenuList,
  TriggerMenuStatus,
} from "@roop/ui";
import { HeadingIcon, ImageIcon, ListIcon, QuoteIcon } from "lucide-react";

const triggers: TriggerDefinition[] = [{ char: "/" }];

const blocks = [
  { value: "heading", label: "Heading", icon: HeadingIcon },
  { value: "list", label: "List", icon: ListIcon },
  { value: "quote", label: "Quote", icon: QuoteIcon },
  { value: "image", label: "Image", icon: ImageIcon },
];

export default function TriggerMenuIcons() {
  return (
    <div className="w-full max-w-sm">
      <TriggerMenu triggers={triggers}>
        <Field>
          <FieldLabel>Page</FieldLabel>
          <TriggerMenuInput placeholder="Type / to add a block" />
        </Field>
        <TriggerMenuStatus />
        <TriggerMenuContent>
          <TriggerMenuEmpty>No such block.</TriggerMenuEmpty>
          <TriggerMenuList>
            {blocks.map(({ value, label, icon: Icon }) => (
              <TriggerMenuItem key={value} value={value}>
                <TriggerMenuItemIcon>
                  <Icon />
                </TriggerMenuItemIcon>
                {label}
              </TriggerMenuItem>
            ))}
          </TriggerMenuList>
        </TriggerMenuContent>
      </TriggerMenu>
    </div>
  );
}
