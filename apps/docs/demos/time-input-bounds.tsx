import { Field, FieldDescription, FieldLabel, TimeInput } from "@roop/ui";

export default function TimeInputBounds() {
  return (
    <Field name="delivery" className="w-fit">
      <FieldLabel>Delivery time</FieldLabel>
      <TimeInput min="09:00" max="17:00" defaultValue="18:30" />
      <FieldDescription>Between 9 AM and 5 PM.</FieldDescription>
    </Field>
  );
}
