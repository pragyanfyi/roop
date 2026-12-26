"use client";

import {
  Button,
  Field,
  FieldError,
  FieldLabel,
  Input,
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@roop/ui";
import * as React from "react";

export default function PopoverForm() {
  const [open, setOpen] = React.useState(false);
  const [name, setName] = React.useState("Q3 roadmap");

  return (
    <div className="flex items-center gap-4">
      <span className="text-sm font-medium">{name}</span>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger size="sm">Rename</PopoverTrigger>
        <PopoverContent>
          <PopoverTitle>Rename document</PopoverTitle>
          <form
            className="flex flex-col gap-4"
            onSubmit={(event) => {
              event.preventDefault();
              setName(String(new FormData(event.currentTarget).get("name")));
              setOpen(false);
            }}
          >
            <Field>
              <FieldLabel>Name</FieldLabel>
              <Input name="name" required defaultValue={name} />
              <FieldError />
            </Field>
            <div className="flex justify-end gap-2">
              <PopoverClose>Cancel</PopoverClose>
              <Button type="submit" size="sm">
                Save
              </Button>
            </div>
          </form>
        </PopoverContent>
      </Popover>
    </div>
  );
}
