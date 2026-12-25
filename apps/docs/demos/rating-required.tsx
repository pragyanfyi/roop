"use client";

import { Button, Field, FieldError, FieldLabel, Rating } from "@roop/ui";
import { useState } from "react";

export default function RatingRequired() {
  const [sent, setSent] = useState<string>();

  return (
    <form
      className="flex w-full max-w-3xs flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        setSent(String(new FormData(event.currentTarget).get("service")));
      }}
    >
      <Field name="service">
        <FieldLabel>Service</FieldLabel>
        <Rating required deselectable />
        <FieldError match="valueMissing">Pick a score.</FieldError>
      </Field>
      <div className="flex items-center gap-3">
        <Button type="submit">Send</Button>
        <output className="text-sm text-muted-foreground">{sent ? `Sent ${sent}` : null}</output>
      </div>
    </form>
  );
}
