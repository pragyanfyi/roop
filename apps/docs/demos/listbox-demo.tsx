import { Field, FieldDescription, FieldLabel, Listbox } from "@roop/ui";

export default function ListboxDemo() {
  return (
    <Field className="w-full max-w-3xs">
      <FieldLabel>Theme</FieldLabel>
      <Listbox defaultValue="System" items={["Light", "Dark", "System"]} />
      <FieldDescription>The arrow keys pick as they move.</FieldDescription>
    </Field>
  );
}
