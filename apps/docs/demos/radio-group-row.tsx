import { Field, FieldLabel, Label, RadioGroup, RadioGroupItem } from "@roop/ui";

export default function RadioGroupRow() {
  return (
    <Field className="w-fit">
      <FieldLabel>Size</FieldLabel>
      <RadioGroup defaultValue="m" className="flex-row">
        <Label>
          <RadioGroupItem value="s" />
          Small
        </Label>
        <Label>
          <RadioGroupItem value="m" />
          Medium
        </Label>
        <Label>
          <RadioGroupItem value="l" disabled />
          Large
        </Label>
      </RadioGroup>
    </Field>
  );
}
