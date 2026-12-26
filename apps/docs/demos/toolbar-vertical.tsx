import {
  Toggle,
  ToggleGroup,
  ToggleIcon,
  Toolbar,
  ToolbarButton,
  ToolbarSeparator,
} from "@roop/ui";
import { MousePointerIcon, PencilIcon, SquareIcon, Trash2Icon, TypeIcon } from "lucide-react";

const tools = [
  { value: "select", label: "Select", icon: MousePointerIcon },
  { value: "draw", label: "Draw", icon: PencilIcon },
  { value: "shape", label: "Shape", icon: SquareIcon },
  { value: "text", label: "Text", icon: TypeIcon },
];

export default function ToolbarVertical() {
  return (
    <Toolbar orientation="vertical" aria-label="Canvas">
      <ToggleGroup
        orientation="vertical"
        defaultValue={["select"]}
        deselectable={false}
        aria-label="Tool"
      >
        {tools.map(({ value, label, icon: Icon }) => (
          <Toggle key={value} value={value} aria-label={label}>
            <ToggleIcon>
              <Icon />
            </ToggleIcon>
          </Toggle>
        ))}
      </ToggleGroup>
      <ToolbarSeparator />
      <ToolbarButton aria-label="Delete">
        <Trash2Icon aria-hidden="true" />
      </ToolbarButton>
    </Toolbar>
  );
}
