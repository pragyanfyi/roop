import {
  Field,
  FieldDescription,
  FieldLabel,
  SegmentedControl,
  SegmentedControlIndicator,
  SegmentedControlItem,
} from "@roop/ui";

export default function SegmentedControlField() {
  return (
    <Field name="billing" className="w-fit">
      <FieldLabel>Billing period</FieldLabel>
      <SegmentedControl defaultValue="monthly">
        <SegmentedControlIndicator />
        <SegmentedControlItem value="monthly">Monthly</SegmentedControlItem>
        <SegmentedControlItem value="yearly">Yearly</SegmentedControlItem>
        <SegmentedControlItem value="lifetime" disabled>
          Lifetime
        </SegmentedControlItem>
      </SegmentedControl>
      <FieldDescription>Lifetime plans are sold out.</FieldDescription>
    </Field>
  );
}
