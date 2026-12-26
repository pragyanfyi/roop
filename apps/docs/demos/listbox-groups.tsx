import { Field, FieldLabel, Listbox, type ListboxData } from "@roop/ui";

const regions: ListboxData = [
  {
    type: "group",
    label: "Europe",
    items: [
      { value: "fra", label: "Frankfurt" },
      { value: "lon", label: "London" },
      { value: "par", label: "Paris", disabled: true },
    ],
  },
  { type: "separator" },
  {
    type: "group",
    label: "North America",
    items: [
      { value: "iad", label: "Virginia" },
      { value: "sfo", label: "San Francisco" },
    ],
  },
];

export default function ListboxGroups() {
  return (
    <Field className="w-full max-w-3xs">
      <FieldLabel>Region</FieldLabel>
      <Listbox defaultValue="fra" items={regions} />
    </Field>
  );
}
