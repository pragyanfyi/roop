"use client";

import { Field, FieldDescription, FieldLabel, PasswordInput } from "@roop/ui";
import { useState } from "react";

export default function PasswordInputNew() {
  const [password, setPassword] = useState("");
  const missing = Math.max(0, 12 - password.length);

  return (
    <Field name="new-password" className="w-full max-w-sm">
      <FieldLabel>New password</FieldLabel>
      <PasswordInput
        autoComplete="new-password"
        minLength={12}
        value={password}
        onValueChange={setPassword}
      />
      <FieldDescription>
        {missing > 0 ? `At least 12 characters, ${missing} to go.` : "Long enough."}
      </FieldDescription>
    </Field>
  );
}
