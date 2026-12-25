"use client";

import { Button, Field, FieldError, FieldLabel, Input } from "@roop/ui";
import { useState } from "react";

export default function FieldServerError() {
  const [error, setError] = useState<string>();

  return (
    <form
      className="flex w-full max-w-sm flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        const name = new FormData(event.currentTarget).get("username");
        setError(`${name} is taken. Try another one.`);
      }}
    >
      <Field name="username" invalid={error ? true : undefined}>
        <FieldLabel>Username</FieldLabel>
        <Input defaultValue="ada" required onValueChange={() => setError(undefined)} />
        <FieldError match="valueMissing">Enter a username.</FieldError>
        {error && <FieldError match>{error}</FieldError>}
      </Field>
      <Button type="submit" className="self-start">
        Create account
      </Button>
    </form>
  );
}
