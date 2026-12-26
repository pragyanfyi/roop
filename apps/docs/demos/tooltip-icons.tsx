import { Button, Tooltip, TooltipContent, TooltipShortcut, TooltipTrigger } from "@roop/ui";
import { BoldIcon, ItalicIcon, UnderlineIcon } from "lucide-react";

const formats = [
  { label: "Bold", shortcut: "mod+b", icon: BoldIcon },
  { label: "Italic", shortcut: "mod+i", icon: ItalicIcon },
  { label: "Underline", shortcut: "mod+u", icon: UnderlineIcon },
];

export default function TooltipIcons() {
  return (
    <div className="flex gap-1">
      {formats.map(({ label, shortcut, icon: Icon }) => (
        <Tooltip key={label} shortcut={shortcut}>
          <TooltipTrigger render={<Button variant="ghost" size="icon" />}>
            <Icon aria-hidden="true" />
          </TooltipTrigger>
          <TooltipContent>
            {label}
            <TooltipShortcut />
          </TooltipContent>
        </Tooltip>
      ))}
    </div>
  );
}
