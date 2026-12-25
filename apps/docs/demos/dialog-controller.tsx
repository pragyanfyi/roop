"use client";

import {
  Button,
  createDialogController,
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
  Input,
} from "@roop/ui";

const files = ["roadmap.md", "budget.xlsx", "launch-notes.txt"];

const rename = createDialogController<string>();

export default function DialogControllerDemo() {
  return (
    <>
      <ul className="flex w-full max-w-sm flex-col divide-y rounded-lg border">
        {files.map((file) => (
          <li key={file} className="flex items-center justify-between gap-3 py-2 ps-4 pe-2">
            <span className="text-sm">{file}</span>
            <DialogTrigger
              controller={rename}
              payload={file}
              variant="ghost"
              size="sm"
              aria-label={`Rename ${file}`}
            >
              Rename
            </DialogTrigger>
          </li>
        ))}
      </ul>
      <Dialog controller={rename}>
        <DialogContent<string> size="sm">
          {({ payload }) => (
            <form method="dialog" className="contents">
              <DialogHeader>
                <DialogTitle>Rename {payload}</DialogTitle>
              </DialogHeader>
              <DialogBody>
                <Field>
                  <FieldLabel>New name</FieldLabel>
                  <Input key={payload} defaultValue={payload} required />
                </Field>
              </DialogBody>
              <DialogFooter>
                <DialogClose>Cancel</DialogClose>
                <Button type="submit">Rename</Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
