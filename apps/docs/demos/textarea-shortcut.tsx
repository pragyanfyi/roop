"use client";

import { Button, Field, FieldDescription, FieldLabel, Textarea } from "@roop/ui";
import { useState } from "react";

export default function TextareaShortcut() {
  const [sent, setSent] = useState<string>();

  return (
    <form
      className="flex w-full max-w-sm flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        setSent(String(new FormData(event.currentTarget).get("reply")));
      }}
    >
      <Field name="reply">
        <FieldLabel>Reply</FieldLabel>
        <Textarea submitShortcut="mod+enter" required />
        <FieldDescription>Press ⌘ Enter or Ctrl Enter to send.</FieldDescription>
      </Field>
      <div className="flex items-center gap-3">
        <Button type="submit">Send</Button>
        <output className="min-w-0 truncate text-sm text-muted-foreground">
          {sent ? `Sent: ${sent}` : null}
        </output>
      </div>
    </form>
  );
}
