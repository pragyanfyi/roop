import { DateInput, Field, FieldDescription, FieldLabel } from "@roop/ui";

export default function DateInputBounds() {
  return (
    <Field name="delivery" className="w-full max-w-3xs">
      <FieldLabel>Delivery date</FieldLabel>
      <DateInput
        min="2026-01-01"
        max="2026-12-31"
        unavailable={{ weekday: [0, 6] }}
        defaultValue="2026-11-01"
      />
      <FieldDescription>A weekday in 2026. November 1 is a Sunday.</FieldDescription>
    </Field>
  );
}
