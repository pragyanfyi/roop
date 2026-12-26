"use client";

import {
  Button,
  Field,
  FieldLabel,
  Input,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@roop/ui";
import * as React from "react";

export default function TooltipDisabled() {
  const [title, setTitle] = React.useState("");
  const [published, setPublished] = React.useState("");
  const blocked = title.trim() === "";

  return (
    <div className="flex w-full max-w-xs flex-col items-start gap-4">
      <Field className="w-full">
        <FieldLabel>Post title</FieldLabel>
        <Input value={title} onChange={(event) => setTitle(event.target.value)} />
      </Field>
      <Tooltip disabled={!blocked}>
        <TooltipTrigger
          render={<Button />}
          aria-disabled={blocked || undefined}
          onClick={() => {
            if (!blocked) setPublished(title.trim());
          }}
        >
          Publish
        </TooltipTrigger>
        <TooltipContent side="right">Add a title to publish</TooltipContent>
      </Tooltip>
      <p role="status" className="text-sm text-muted-foreground">
        {published ? `Published “${published}”.` : "Not published yet."}
      </p>
    </div>
  );
}
