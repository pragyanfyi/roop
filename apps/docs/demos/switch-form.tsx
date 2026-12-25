"use client";

import { Button, Field, FieldGroup, FieldLabel, Switch } from "@roop/ui";
import { useState } from "react";

export default function SwitchForm() {
  const [saved, setSaved] = useState<string>();

  return (
    <form
      className="flex w-full max-w-sm flex-col gap-6"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        setSaved([...data.keys()].join(", ") || "nothing");
      }}
    >
      <FieldGroup>
        <Field orientation="horizontal" name="sounds">
          <FieldLabel>Sounds</FieldLabel>
          <Switch defaultChecked />
        </Field>
        <Field orientation="horizontal" name="badges">
          <FieldLabel>Badges</FieldLabel>
          <Switch />
        </Field>
      </FieldGroup>
      <div className="flex items-center gap-3">
        <Button type="submit">Save</Button>
        <output className="text-sm text-muted-foreground">
          {saved ? `Submitted: ${saved}` : null}
        </output>
      </div>
    </form>
  );
}
