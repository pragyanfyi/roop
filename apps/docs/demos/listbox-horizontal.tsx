import { Field, FieldLabel, Listbox } from "@roop/ui";

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export default function ListboxHorizontal() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-6">
      <Field>
        <FieldLabel>Size</FieldLabel>
        <Listbox
          orientation="horizontal"
          defaultValue="M"
          items={["XS", "S", "M", "L", { value: "XL", label: "XL", disabled: true }]}
        />
      </Field>
      <Field>
        <FieldLabel>Months</FieldLabel>
        <Listbox
          multiple
          orientation="horizontal"
          defaultValue={["Jun", "Jul", "Aug"]}
          items={months}
          className="grid grid-cols-4"
        />
      </Field>
    </div>
  );
}
