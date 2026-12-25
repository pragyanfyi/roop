import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
  RadioGroup,
  RadioGroupItem,
} from "@roop/ui";

export default function RadioGroupCards() {
  return (
    <FieldSet className="w-full max-w-sm">
      <FieldLegend variant="label">Plan</FieldLegend>
      <RadioGroup defaultValue="pro">
        <FieldLabel>
          <Field orientation="horizontal">
            <FieldContent>
              <FieldTitle>Hobby</FieldTitle>
              <FieldDescription>Free for personal projects.</FieldDescription>
            </FieldContent>
            <RadioGroupItem value="hobby" />
          </Field>
        </FieldLabel>
        <FieldLabel>
          <Field orientation="horizontal">
            <FieldContent>
              <FieldTitle>Pro</FieldTitle>
              <FieldDescription>$20 a month for growing teams.</FieldDescription>
            </FieldContent>
            <RadioGroupItem value="pro" />
          </Field>
        </FieldLabel>
      </RadioGroup>
    </FieldSet>
  );
}
