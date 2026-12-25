"use client";

import { Button, Field, FieldError, FieldLabel, Select } from "@roop/ui";
import { useState } from "react";

export default function SelectRequired() {
  const [saved, setSaved] = useState<string>();

  return (
    <form
      className="flex w-full max-w-3xs flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        setSaved(String(new FormData(event.currentTarget).get("role")));
      }}
    >
      <Field name="role">
        <FieldLabel>Role</FieldLabel>
        <Select items={["Viewer", "Editor", "Admin"]} placeholder="Pick a role" required />
        <FieldError>Pick a role to continue.</FieldError>
      </Field>
      <div className="flex items-center gap-3">
        <Button type="submit">Invite</Button>
        <output className="text-sm text-muted-foreground">
          {saved ? `Submitted: ${saved}` : null}
        </output>
      </div>
    </form>
  );
}
