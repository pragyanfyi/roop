import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from "@roop/ui";

export default function SegmentedControlVertical() {
  return (
    <SegmentedControl aria-label="Position" orientation="vertical" defaultValue="top">
      <SegmentedControlIndicator />
      <SegmentedControlItem value="top">Top</SegmentedControlItem>
      <SegmentedControlItem value="middle">Middle</SegmentedControlItem>
      <SegmentedControlItem value="bottom">Bottom</SegmentedControlItem>
    </SegmentedControl>
  );
}
