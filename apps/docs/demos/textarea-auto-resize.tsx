import { Field, FieldLabel, Textarea } from "@roop/ui";

export default function TextareaAutoResize() {
  return (
    <Field className="w-full max-w-sm">
      <FieldLabel>Notes</FieldLabel>
      <Textarea autoResize className="max-h-48" placeholder="Press Enter a few times" />
    </Field>
  );
}
