import { Field, FieldDescription, FieldLabel, Select } from "@roop/ui";

const themes = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
];

export default function SelectItems() {
  return (
    <Field className="w-full max-w-3xs">
      <FieldLabel>Theme</FieldLabel>
      <Select items={themes} defaultValue="system" />
      <FieldDescription>System follows your device.</FieldDescription>
    </Field>
  );
}
