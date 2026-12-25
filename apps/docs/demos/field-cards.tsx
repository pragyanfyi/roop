import {
  Checkbox,
  CheckboxGroup,
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from "@roop/ui";

export default function FieldCards() {
  return (
    <FieldSet className="w-full max-w-sm">
      <FieldLegend variant="label">Notify me about</FieldLegend>
      <CheckboxGroup defaultValue={["mentions"]}>
        <FieldLabel>
          <Field orientation="horizontal">
            <Checkbox value="mentions" />
            <FieldContent>
              <FieldTitle>Mentions</FieldTitle>
              <FieldDescription>When someone mentions you in a comment.</FieldDescription>
            </FieldContent>
          </Field>
        </FieldLabel>
        <FieldLabel>
          <Field orientation="horizontal">
            <Checkbox value="follows" />
            <FieldContent>
              <FieldTitle>New followers</FieldTitle>
              <FieldDescription>When someone follows you.</FieldDescription>
            </FieldContent>
          </Field>
        </FieldLabel>
      </CheckboxGroup>
    </FieldSet>
  );
}
