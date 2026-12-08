import { Field, FieldDescription, FieldError, FieldLabel, PasswordInput } from "@roop/ui";

export function PasswordInputDemo() {
  return (
    <>
      <section className="flex max-w-sm flex-col gap-10">
        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">default</h2>
          <PasswordInput aria-label="Password" placeholder="Your password" />
          <PasswordInput aria-label="Shown password" defaultValue="hunter2" defaultVisible />
          <PasswordInput aria-label="Wrong password" defaultValue="hunter2" aria-invalid />
          <PasswordInput aria-label="Locked password" defaultValue="hunter2" disabled />
          <PasswordInput aria-label="Saved password" defaultValue="hunter2" readOnly />
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">in a field</h2>
          <Field>
            <FieldLabel>New password</FieldLabel>
            <PasswordInput autoComplete="new-password" placeholder="At least 12 characters" />
            <FieldDescription>Use a passphrase you don't use anywhere else.</FieldDescription>
          </Field>
          <Field invalid>
            <FieldLabel>Current password</FieldLabel>
            <PasswordInput defaultValue="hunter2" />
            <FieldError>That password is incorrect.</FieldError>
          </Field>
          <Field disabled>
            <FieldLabel>Recovery key</FieldLabel>
            <PasswordInput defaultValue="roop-recovery-key" />
            <FieldDescription>Ask your admin to reset it.</FieldDescription>
          </Field>
        </div>
      </section>
    </>
  );
}
