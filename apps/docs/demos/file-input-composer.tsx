"use client";

import {
  Button,
  FileInput,
  FileInputDropzone,
  FileInputList,
  FileInputTrigger,
  Textarea,
} from "@roop/ui";
import { PaperclipIcon } from "lucide-react";
import * as React from "react";

export default function FileInputComposer() {
  const [sent, setSent] = React.useState("");

  return (
    <form
      className="flex w-full max-w-sm flex-col gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        const files = new FormData(event.currentTarget)
          .getAll("attachments")
          .filter((file) => file instanceof File && file.size > 0);
        setSent(`Sent with ${files.length} ${files.length === 1 ? "file" : "files"}.`);
        event.currentTarget.reset();
      }}
    >
      <FileInput name="attachments" multiple>
        <FileInputDropzone variant="composer">
          <FileInputList variant="inline" aria-label="Attachments" />
          <Textarea aria-label="Message" name="message" placeholder="Write a message…" />
          <div className="flex items-center justify-between">
            <FileInputTrigger variant="ghost" size="icon-sm" aria-label="Attach files">
              <PaperclipIcon aria-hidden="true" />
            </FileInputTrigger>
            <Button type="submit" size="sm">
              Send
            </Button>
          </div>
        </FileInputDropzone>
      </FileInput>
      <p role="status" className="text-sm text-muted-foreground">
        {sent || "Drop or paste a file into the message."}
      </p>
    </form>
  );
}
