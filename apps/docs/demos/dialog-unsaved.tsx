"use client";

import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Field,
  FieldLabel,
  Textarea,
} from "@roop/ui";
import { useState } from "react";

export default function DialogUnsaved() {
  const [dirty, setDirty] = useState(false);
  const [asking, setAsking] = useState(false);

  return (
    <Dialog
      dismissible={!dirty}
      onDismissAttempt={() => setAsking(true)}
      onOpenChange={(open) => {
        if (open) return;
        setDirty(false);
        setAsking(false);
      }}
    >
      <DialogTrigger>Write a note</DialogTrigger>
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>New note</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <Field>
            <FieldLabel>Note</FieldLabel>
            <Textarea onChange={(event) => setDirty(event.target.value !== "")} />
          </Field>
          {asking && (
            <p role="status" className="mt-3 text-destructive">
              You have unsaved changes. Choose Discard to close without saving.
            </p>
          )}
        </DialogBody>
        <DialogFooter>
          <DialogClose variant={asking ? "destructive" : "outline"}>Discard</DialogClose>
          <DialogClose variant="default">Save note</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
