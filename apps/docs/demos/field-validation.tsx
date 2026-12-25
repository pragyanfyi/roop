"use client";

import { Button, Field, FieldError, FieldGroup, FieldLabel, Input } from "@roop/ui";
import { useState } from "react";

export default function FieldValidation() {
  const [sent, setSent] = useState(false);

  return (
    <form
      className="flex w-full max-w-sm flex-col gap-6"
      onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
      }}
    >
      <FieldGroup>
        <Field name="email">
          <FieldLabel>Email</FieldLabel>
          <Input type="email" required />
          <FieldError match="valueMissing">Enter your email address.</FieldError>
          <FieldError match="typeMismatch">Enter an address like ada@example.com.</FieldError>
        </Field>
        <Field name="website">
          <FieldLabel>Website</FieldLabel>
          <Input type="url" required />
          <FieldError />
        </Field>
      </FieldGroup>
      <div className="flex items-center gap-3">
        <Button type="submit">Send</Button>
        <output className="text-sm text-muted-foreground">{sent ? "Sent" : null}</output>
      </div>
    </form>
  );
}
