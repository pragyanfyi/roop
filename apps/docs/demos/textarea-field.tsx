import { Field, FieldDescription, FieldLabel, Textarea } from "@roop/ui";

export default function TextareaField() {
  return (
    <Field className="w-full max-w-sm">
      <FieldLabel>Feedback</FieldLabel>
      <Textarea />
      <FieldDescription>Tell us what worked and what didn't.</FieldDescription>
    </Field>
  );
}
