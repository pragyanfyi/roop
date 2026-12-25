import { Combobox, Field, FieldLabel } from "@roop/ui";

const cities = [
  {
    type: "group" as const,
    label: "Americas",
    items: [
      { value: "America/New_York", label: "New York" },
      { value: "America/Chicago", label: "Chicago" },
      { value: "America/Sao_Paulo", label: "São Paulo" },
    ],
  },
  {
    type: "group" as const,
    label: "Europe",
    items: [
      { value: "Europe/London", label: "London" },
      { value: "Europe/Paris", label: "Paris" },
    ],
  },
  {
    type: "group" as const,
    label: "Asia",
    items: [
      { value: "Asia/Tokyo", label: "Tokyo" },
      { value: "Asia/Kolkata", label: "Kolkata" },
    ],
  },
];

export default function ComboboxGroups() {
  return (
    <Field name="timezone" className="w-full max-w-xs">
      <FieldLabel>Time zone</FieldLabel>
      <Combobox items={cities} placeholder="Search cities" />
    </Field>
  );
}
