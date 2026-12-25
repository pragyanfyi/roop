"use client";

import { Field, FieldError, FieldLabel, Input } from "@roop/ui";
import { useState } from "react";

export default function InputInvalid() {
  const [username, setUsername] = useState("ada lovelace");
  const invalid = username.includes(" ");

  return (
    <Field className="w-full max-w-sm" invalid={invalid}>
      <FieldLabel>Username</FieldLabel>
      <Input value={username} onValueChange={setUsername} />
      <FieldError>Usernames can't have spaces.</FieldError>
    </Field>
  );
}
