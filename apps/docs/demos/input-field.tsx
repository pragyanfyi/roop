import { Field, FieldDescription, FieldLabel, Input } from "@roop/ui";

export default function InputField() {
  return (
    <Field className="w-full max-w-sm">
      <FieldLabel>Username</FieldLabel>
      <Input name="username" defaultValue="ada" autoComplete="username" />
      <FieldDescription>Letters, numbers and dashes.</FieldDescription>
    </Field>
  );
}
