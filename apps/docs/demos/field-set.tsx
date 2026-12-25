import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  Input,
} from "@roop/ui";

export default function FieldSetDemo() {
  return (
    <FieldSet className="w-full max-w-sm">
      <FieldLegend>Address</FieldLegend>
      <FieldDescription>Where we'll send your order.</FieldDescription>
      <FieldGroup>
        <Field name="street">
          <FieldLabel>Street</FieldLabel>
          <Input autoComplete="street-address" />
        </Field>
        <div className="grid grid-cols-2 gap-4">
          <Field name="city">
            <FieldLabel>City</FieldLabel>
            <Input autoComplete="address-level2" />
          </Field>
          <Field name="postal-code">
            <FieldLabel>Postal code</FieldLabel>
            <Input autoComplete="postal-code" />
          </Field>
        </div>
      </FieldGroup>
    </FieldSet>
  );
}
