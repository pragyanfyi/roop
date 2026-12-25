"use client";

import {
  Combobox,
  ComboboxChips,
  ComboboxContent,
  ComboboxCreate,
  ComboboxInput,
  ComboboxInputGroup,
  ComboboxItem,
  ComboboxList,
  ComboboxValueChips,
  Field,
  FieldDescription,
  FieldLabel,
} from "@roop/ui";
import { useState } from "react";

export default function ComboboxCreateDemo() {
  const [labels, setLabels] = useState(["Bug", "Design", "Docs", "Feature"]);
  const [value, setValue] = useState(["Bug"]);

  return (
    <Field name="labels" className="w-full max-w-xs">
      <FieldLabel>Labels</FieldLabel>
      <Combobox multiple value={value} onValueChange={setValue}>
        <ComboboxInputGroup>
          <ComboboxChips>
            <ComboboxValueChips />
            <ComboboxInput placeholder="Add a label" />
          </ComboboxChips>
        </ComboboxInputGroup>
        <ComboboxContent>
          <ComboboxList>
            {labels.map((label) => (
              <ComboboxItem key={label} value={label}>
                {label}
              </ComboboxItem>
            ))}
            <ComboboxCreate
              onCreate={(label) => {
                setLabels([...labels, label]);
                setValue([...value, label]);
              }}
            />
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      <FieldDescription>Type a label that isn't in the list.</FieldDescription>
    </Field>
  );
}
