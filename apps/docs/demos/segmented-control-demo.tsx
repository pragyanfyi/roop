import { SegmentedControl, SegmentedControlItem } from "@roop/ui";

export default function SegmentedControlDemo() {
  return (
    <SegmentedControl aria-label="Range" defaultValue="week">
      <SegmentedControlItem value="day">Day</SegmentedControlItem>
      <SegmentedControlItem value="week">Week</SegmentedControlItem>
      <SegmentedControlItem value="month">Month</SegmentedControlItem>
    </SegmentedControl>
  );
}
