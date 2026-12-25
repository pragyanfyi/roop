import { Checkbox, Field, FieldDescription, FieldLabel } from "@roop/ui";

export default function CheckboxField() {
  return (
    <Field orientation="horizontal" className="w-full max-w-sm">
      <Checkbox defaultChecked />
      <FieldLabel>Share usage data</FieldLabel>
      <FieldDescription>
        Helps us find and fix problems. Never includes your files.
      </FieldDescription>
    </Field>
  );
}
