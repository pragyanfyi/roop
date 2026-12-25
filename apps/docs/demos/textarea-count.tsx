"use client";

import { Field, FieldDescription, FieldLabel, Textarea } from "@roop/ui";
import { useState } from "react";

const limit = 160;

export default function TextareaCount() {
  const [bio, setBio] = useState("I build things for the web.");

  return (
    <Field className="w-full max-w-sm">
      <FieldLabel>Bio</FieldLabel>
      <Textarea value={bio} onValueChange={setBio} maxLength={limit} />
      <FieldDescription>
        {bio.length} of {limit} characters
      </FieldDescription>
    </Field>
  );
}
