import { Toggle, ToggleGroup, ToggleIcon } from "@roop/ui";
import { TextAlignCenterIcon, TextAlignEndIcon, TextAlignStartIcon } from "lucide-react";

export default function ToggleGroupSingle() {
  return (
    <ToggleGroup deselectable={false} defaultValue={["start"]} aria-label="Text alignment">
      <Toggle value="start" aria-label="Align start">
        <ToggleIcon mirror>
          <TextAlignStartIcon />
        </ToggleIcon>
      </Toggle>
      <Toggle value="center" aria-label="Align center">
        <ToggleIcon>
          <TextAlignCenterIcon />
        </ToggleIcon>
      </Toggle>
      <Toggle value="end" aria-label="Align end">
        <ToggleIcon mirror>
          <TextAlignEndIcon />
        </ToggleIcon>
      </Toggle>
    </ToggleGroup>
  );
}
