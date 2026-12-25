import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from "@roop/ui";
import { MonitorIcon, MoonIcon, SunIcon } from "lucide-react";

export default function SegmentedControlIcons() {
  return (
    <SegmentedControl aria-label="Theme" defaultValue="system">
      <SegmentedControlIndicator />
      <SegmentedControlItem value="light" aria-label="Light">
        <SunIcon aria-hidden="true" />
      </SegmentedControlItem>
      <SegmentedControlItem value="dark" aria-label="Dark">
        <MoonIcon aria-hidden="true" />
      </SegmentedControlItem>
      <SegmentedControlItem value="system" aria-label="System">
        <MonitorIcon aria-hidden="true" />
      </SegmentedControlItem>
    </SegmentedControl>
  );
}
