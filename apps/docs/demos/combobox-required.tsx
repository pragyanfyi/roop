"use client";

import { Button, Combobox, Field, FieldError, FieldLabel } from "@roop/ui";
import { useState } from "react";

const regions = [
  { value: "iad", label: "Washington, D.C." },
  { value: "fra", label: "Frankfurt" },
  { value: "bom", label: "Mumbai" },
];

export default function ComboboxRequired() {
  const [sent, setSent] = useState<string>();

  return (
    <form
      className="flex w-full max-w-xs flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        setSent(String(new FormData(event.currentTarget).get("region")));
      }}
    >
      <Field name="region">
        <FieldLabel>Region</FieldLabel>
        <Combobox required items={regions} placeholder="Search regions" />
        <FieldError match="valueMissing">Pick a region.</FieldError>
      </Field>
      <div className="flex items-center gap-3">
        <Button type="submit">Deploy</Button>
        <output className="text-sm text-muted-foreground">{sent ? `Sent ${sent}` : null}</output>
      </div>
    </form>
  );
}
