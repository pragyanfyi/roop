"use client";

import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerGrip,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  Textarea,
} from "@roop/ui";
import * as React from "react";

export default function DrawerUnsaved() {
  const [note, setNote] = React.useState("");
  const [warned, setWarned] = React.useState(false);

  return (
    <Drawer
      dismissible={note === ""}
      onDismissAttempt={() => setWarned(true)}
      onOpenChange={(open) => {
        if (open) {
          setNote("");
          setWarned(false);
        }
      }}
    >
      <DrawerTrigger>Write a note</DrawerTrigger>
      <DrawerContent>
        <DrawerGrip />
        <div className="mx-auto flex min-h-0 w-full max-w-md flex-1 flex-col">
          <DrawerHeader>
            <DrawerTitle>New note</DrawerTitle>
            <DrawerDescription role="status">
              {warned ? "Save or discard your note first." : "Only you can see it."}
            </DrawerDescription>
          </DrawerHeader>
          <DrawerBody>
            <Textarea
              aria-label="Note"
              value={note}
              onChange={(event) => setNote(event.target.value)}
            />
          </DrawerBody>
          <DrawerFooter>
            <DrawerClose variant="default">Save</DrawerClose>
            <DrawerClose>Discard</DrawerClose>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
