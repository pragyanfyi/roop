import { DatePicker, Field, FieldDescription, FieldLabel } from "@roop/ui";

export default function DatePickerDemo() {
  return (
    <Field name="due" className="w-full max-w-3xs">
      <FieldLabel>Due date</FieldLabel>
      <DatePicker />
      <FieldDescription>Type a date, or pick one.</FieldDescription>
    </Field>
  );
}
