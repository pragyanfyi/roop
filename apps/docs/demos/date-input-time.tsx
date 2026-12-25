import { DateInput, Field, FieldLabel } from "@roop/ui";

export default function DateInputTime() {
  return (
    <Field name="departure" className="w-full max-w-3xs">
      <FieldLabel>Departure</FieldLabel>
      <DateInput granularity="minute" defaultValue="2026-11-02T14:30" />
    </Field>
  );
}
