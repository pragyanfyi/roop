import {
  Toggle,
  ToggleGroup,
  ToggleIcon,
  Toolbar,
  ToolbarButton,
  ToolbarSeparator,
} from "@roop/ui";
import {
  AlignCenterIcon,
  AlignLeftIcon,
  AlignRightIcon,
  BoldIcon,
  ItalicIcon,
  UnderlineIcon,
} from "lucide-react";

const styles = [
  { value: "bold", label: "Bold", icon: BoldIcon },
  { value: "italic", label: "Italic", icon: ItalicIcon },
  { value: "underline", label: "Underline", icon: UnderlineIcon },
];

const alignments = [
  { value: "start", label: "Align start", icon: AlignLeftIcon, mirror: true },
  { value: "center", label: "Align center", icon: AlignCenterIcon, mirror: false },
  { value: "end", label: "Align end", icon: AlignRightIcon, mirror: true },
];

export default function ToolbarDemo() {
  return (
    <Toolbar aria-label="Formatting">
      <ToggleGroup multiple size="sm" defaultValue={["bold"]} aria-label="Text style">
        {styles.map(({ value, label, icon: Icon }) => (
          <Toggle key={value} value={value} aria-label={label}>
            <ToggleIcon>
              <Icon />
            </ToggleIcon>
          </Toggle>
        ))}
      </ToggleGroup>
      <ToolbarSeparator />
      <ToggleGroup size="sm" defaultValue={["start"]} deselectable={false} aria-label="Alignment">
        {alignments.map(({ value, label, icon: Icon, mirror }) => (
          <Toggle key={value} value={value} aria-label={label}>
            <ToggleIcon mirror={mirror}>
              <Icon />
            </ToggleIcon>
          </Toggle>
        ))}
      </ToggleGroup>
    </Toolbar>
  );
}
