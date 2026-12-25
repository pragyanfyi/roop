import { Field, FieldLabel, PasswordInput } from "@roop/ui";

export default function PasswordInputDemo() {
  return (
    <Field name="password" className="w-full max-w-sm">
      <FieldLabel>Password</FieldLabel>
      <PasswordInput placeholder="Your password" />
    </Field>
  );
}
