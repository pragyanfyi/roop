"use client";

import { Button, Checkbox, Field, FieldError, FieldLabel } from "@roop/ui";
import { useState } from "react";

export default function CheckboxRequired() {
  const [created, setCreated] = useState(false);

  return (
    <form
      className="flex w-full max-w-sm flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        setCreated(true);
      }}
    >
      <Field orientation="horizontal" name="terms">
        <Checkbox required />
        <FieldLabel>I agree to the terms</FieldLabel>
        <FieldError>Accept the terms to continue.</FieldError>
      </Field>
      <div className="flex items-center gap-3">
        <Button type="submit">Create account</Button>
        <output className="text-sm text-muted-foreground">
          {created ? "Account created" : null}
        </output>
      </div>
    </form>
  );
}
