import { Combobox, Field, FieldDescription, FieldLabel } from "@roop/ui";

const people = ["Ada", "Barbara", "Grace", "Ken", "Linus", "Margaret"];

export default function ComboboxMultiple() {
  return (
    <Field name="reviewers" className="w-full max-w-xs">
      <FieldLabel>Reviewers</FieldLabel>
      <Combobox
        multiple
        maxSelected={3}
        items={people}
        defaultValue={["Ada", "Grace"]}
        placeholder="Add people"
      />
      <FieldDescription>Up to three.</FieldDescription>
    </Field>
  );
}
