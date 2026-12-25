import { Field, FieldLabel, Select, SelectContent, SelectTrigger, SelectValue } from "@roop/ui";

const toppings = ["Cheese", "Basil", "Mushrooms", "Olives", "Peppers"];

export default function SelectMultiple() {
  return (
    <Field className="w-full max-w-3xs">
      <FieldLabel>Toppings</FieldLabel>
      <Select
        multiple
        items={toppings}
        defaultValue={["Cheese", "Basil"]}
        placeholder="Pick toppings"
      >
        <SelectTrigger>
          <SelectValue maxLabels={2} />
        </SelectTrigger>
        <SelectContent />
      </Select>
    </Field>
  );
}
