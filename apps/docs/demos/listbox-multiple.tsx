"use client";

import { Field, FieldDescription, FieldLabel, Listbox } from "@roop/ui";
import { useState } from "react";

const toppings = ["Mushrooms", "Olives", "Peppers", "Onions", "Basil", "Pineapple"];

export default function ListboxMultiple() {
  const [value, setValue] = useState<string[]>(["Basil"]);
  return (
    <Field className="w-full max-w-3xs">
      <FieldLabel>Toppings</FieldLabel>
      <Listbox multiple items={toppings} value={value} onValueChange={setValue} />
      <FieldDescription>
        {value.length === 0 ? "No toppings." : `${value.length} picked.`}
      </FieldDescription>
    </Field>
  );
}
