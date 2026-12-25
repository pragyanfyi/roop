import { Field, FieldDescription, FieldLabel, Input } from "@roop/ui";

export default function FieldDemo() {
  return (
    <Field className="w-full max-w-sm">
      <FieldLabel>Username</FieldLabel>
      <Input autoComplete="username" />
      <FieldDescription>This is your public name.</FieldDescription>
    </Field>
  );
}
