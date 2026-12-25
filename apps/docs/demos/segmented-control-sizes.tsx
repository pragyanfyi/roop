import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from "@roop/ui";

const sizes = ["sm", "md", "lg"] as const;

export default function SegmentedControlSizes() {
  return (
    <div className="flex flex-col items-center gap-4">
      {sizes.map((size) => (
        <SegmentedControl key={size} size={size} aria-label={`View, ${size}`} defaultValue="list">
          <SegmentedControlIndicator />
          <SegmentedControlItem value="list">List</SegmentedControlItem>
          <SegmentedControlItem value="grid">Grid</SegmentedControlItem>
        </SegmentedControl>
      ))}
    </div>
  );
}
