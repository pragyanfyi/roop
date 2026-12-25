import { DatePicker, Field, FieldDescription, FieldLabel } from "@roop/ui";

export default function DatePickerBounds() {
  return (
    <Field name="delivery" className="w-full max-w-3xs">
      <FieldLabel>Delivery date</FieldLabel>
      <DatePicker
        min="2026-10-19"
        max="2026-11-13"
        defaultMonth="2026-10"
        unavailable={[{ weekday: [0, 6] }, "2026-10-26"]}
      />
      <FieldDescription>Weekdays from Oct 19 to Nov 13, except Oct 26.</FieldDescription>
    </Field>
  );
}
