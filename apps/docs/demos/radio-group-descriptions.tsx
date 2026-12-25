import {
  Field,
  FieldDescription,
  FieldLabel,
  FieldLegend,
  FieldSet,
  RadioGroup,
  RadioGroupItem,
} from "@roop/ui";

export default function RadioGroupDescriptions() {
  return (
    <FieldSet className="w-full max-w-sm">
      <FieldLegend variant="label">Email me</FieldLegend>
      <RadioGroup defaultValue="weekly">
        <Field orientation="horizontal">
          <RadioGroupItem value="instant" />
          <FieldLabel>Right away</FieldLabel>
          <FieldDescription>One email for each comment.</FieldDescription>
        </Field>
        <Field orientation="horizontal">
          <RadioGroupItem value="weekly" />
          <FieldLabel>Weekly</FieldLabel>
          <FieldDescription>A summary every Monday.</FieldDescription>
        </Field>
      </RadioGroup>
    </FieldSet>
  );
}
