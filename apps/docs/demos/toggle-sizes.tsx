import { Toggle, ToggleIcon } from "@roop/ui";
import { ItalicIcon } from "lucide-react";

const sizes = [
  { size: "sm", label: "Italic, small" },
  { size: "md", label: "Italic, medium" },
  { size: "lg", label: "Italic, large" },
] as const;

export default function ToggleSizes() {
  return (
    <div className="flex items-center gap-3">
      {sizes.map(({ size, label }) => (
        <Toggle key={size} size={size} variant="outline" aria-label={label}>
          <ToggleIcon>
            <ItalicIcon />
          </ToggleIcon>
        </Toggle>
      ))}
    </div>
  );
}
