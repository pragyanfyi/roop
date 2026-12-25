import { Field, FieldError, FieldLabel, PasswordInput } from "@roop/ui";

export default function PasswordInputInvalid() {
  return (
    <Field invalid className="w-full max-w-sm">
      <FieldLabel>Current password</FieldLabel>
      <PasswordInput defaultValue="hunter2" />
      <FieldError>That password is incorrect.</FieldError>
    </Field>
  );
}
