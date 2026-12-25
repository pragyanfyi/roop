"use client";

import { Button, Field, FieldError, FieldLabel, TimeInput } from "@roop/ui";
import { useState } from "react";

export default function TimeInputRequired() {
  const [sent, setSent] = useState<string>();

  return (
    <form
      className="flex w-full max-w-3xs flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        setSent(String(new FormData(event.currentTarget).get("pickup")));
      }}
    >
      <Field name="pickup">
        <FieldLabel>Pickup time</FieldLabel>
        <TimeInput required />
        <FieldError />
      </Field>
      <div className="flex items-center gap-3">
        <Button type="submit">Book</Button>
        <output className="text-sm text-muted-foreground">{sent ? `Sent ${sent}` : null}</output>
      </div>
    </form>
  );
}
