"use client";

import {
  Button,
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  FileInput,
  FileInputTrigger,
  FileInputValue,
} from "@roop/ui";
import * as React from "react";

export default function FileInputRequired() {
  const [sent, setSent] = React.useState(false);

  return (
    <form
      className="flex w-full max-w-xs flex-col items-start gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
      }}
    >
      <Field>
        <FieldLabel>Proof of address</FieldLabel>
        <FileInput name="proof" required>
          <div className="flex max-w-full items-center gap-3">
            <FileInputTrigger>Choose file</FileInputTrigger>
            <FileInputValue />
          </div>
        </FileInput>
        <FieldDescription>A bill from the last 3 months.</FieldDescription>
        <FieldError match="valueMissing">Add a file to continue.</FieldError>
      </Field>
      <Button type="submit">Continue</Button>
      <p role="status" className="text-sm text-muted-foreground">
        {sent && "Thanks, we got it."}
      </p>
    </form>
  );
}
