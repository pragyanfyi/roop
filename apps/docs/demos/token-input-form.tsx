"use client";

import { Button, Field, FieldError, FieldLabel, TokenInput, TokenInputEditor } from "@roop/ui";
import * as React from "react";

export default function TokenInputForm() {
  const [submitted, setSubmitted] = React.useState("");

  return (
    <form
      className="flex w-full max-w-sm flex-col items-start gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(String(new FormData(event.currentTarget).get("task")));
      }}
    >
      <Field>
        <FieldLabel>Task</FieldLabel>
        <TokenInput
          name="task"
          required
          defaultValue={["Fix ", { type: "issue", value: "142", label: "#142" }]}
        >
          <TokenInputEditor />
        </TokenInput>
        <FieldError match="valueMissing">Describe the task.</FieldError>
      </Field>
      <Button type="submit">Save</Button>
      <p role="status" className="text-sm wrap-anywhere text-muted-foreground">
        {submitted ? `Submitted: ${submitted}` : "Nothing submitted yet."}
      </p>
    </form>
  );
}
