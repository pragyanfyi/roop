"use client";

import { Button, Field, FieldError, FieldLabel, Label, RadioGroup, RadioGroupItem } from "@roop/ui";
import { useState } from "react";

export default function RadioGroupRequired() {
  const [saved, setSaved] = useState<string>();

  return (
    <form
      className="flex w-full max-w-sm flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        setSaved(String(new FormData(event.currentTarget).get("contact")));
      }}
    >
      <Field name="contact">
        <FieldLabel>How should we reach you?</FieldLabel>
        <RadioGroup required>
          <Label>
            <RadioGroupItem value="email" />
            Email
          </Label>
          <Label>
            <RadioGroupItem value="phone" />
            Phone
          </Label>
        </RadioGroup>
        <FieldError>Choose one to continue.</FieldError>
      </Field>
      <div className="flex items-center gap-3">
        <Button type="submit">Save</Button>
        <output className="text-sm text-muted-foreground">
          {saved ? `Submitted: ${saved}` : null}
        </output>
      </div>
    </form>
  );
}
