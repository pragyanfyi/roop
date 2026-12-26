import { Toggle, ToggleIcon } from "@roop/ui";
import { BoldIcon } from "lucide-react";

export default function ToggleDemo() {
  return (
    <Toggle aria-label="Bold">
      <ToggleIcon>
        <BoldIcon />
      </ToggleIcon>
    </Toggle>
  );
}
