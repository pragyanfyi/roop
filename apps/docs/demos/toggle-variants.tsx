import { Toggle, ToggleIcon } from "@roop/ui";
import { BookmarkIcon } from "lucide-react";

export default function ToggleVariants() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      <Toggle defaultPressed>
        <ToggleIcon>
          <BookmarkIcon />
        </ToggleIcon>
        Default
      </Toggle>
      <Toggle variant="outline" defaultPressed>
        <ToggleIcon>
          <BookmarkIcon />
        </ToggleIcon>
        Outline
      </Toggle>
    </div>
  );
}
