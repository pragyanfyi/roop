"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  Button,
  createConfirm,
} from "@roop/ui";
import * as React from "react";

const files = ["roadmap.md", "budget.xlsx", "launch-notes.txt"];

const confirmDelete = createConfirm<string>();

export default function AlertDialogConfirm() {
  const [deleted, setDeleted] = React.useState<string[]>([]);

  async function remove(file: string) {
    if (await confirmDelete(file)) setDeleted((list) => [...list, file]);
  }

  return (
    <>
      <ul className="flex w-full max-w-sm flex-col divide-y rounded-lg border">
        {files.map((file) => {
          const gone = deleted.includes(file);
          return (
            <li key={file} className="flex items-center justify-between gap-3 py-2 ps-4 pe-2">
              <span className="text-sm">{file}</span>
              <Button
                variant="ghost"
                size="sm"
                aria-label={gone ? `Restore ${file}` : `Delete ${file}`}
                onClick={() =>
                  gone ? setDeleted((list) => list.filter((name) => name !== file)) : remove(file)
                }
              >
                {gone ? "Restore" : "Delete"}
              </Button>
            </li>
          );
        })}
      </ul>
      <AlertDialog controller={confirmDelete.controller}>
        <AlertDialogContent<string>>
          {({ payload }) => (
            <>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete {payload}?</AlertDialogTitle>
                <AlertDialogDescription>It moves to the trash for 30 days.</AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction variant="destructive">Delete</AlertDialogAction>
              </AlertDialogFooter>
            </>
          )}
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
