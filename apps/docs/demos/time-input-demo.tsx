import { Field, FieldLabel, TimeInput } from "@roop/ui";

export default function TimeInputDemo() {
  return (
    <Field name="start" className="w-fit">
      <FieldLabel>Start time</FieldLabel>
      <TimeInput defaultValue="14:30" />
    </Field>
  );
}
