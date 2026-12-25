import { Field, FieldLabel, PasswordInput } from "@roop/ui";

export default function PasswordInputVisible() {
  return (
    <Field className="w-full max-w-sm">
      <FieldLabel>Wi-Fi password</FieldLabel>
      <PasswordInput defaultValue="maple-river-42" defaultVisible readOnly autoComplete="off" />
    </Field>
  );
}
