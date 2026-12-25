import {
  Field,
  FieldDescription,
  FieldLabel,
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
} from "@roop/ui";

export default function NumberInputBounds() {
  return (
    <Field name="guests" className="w-full max-w-3xs">
      <FieldLabel>Guests</FieldLabel>
      <NumberInput defaultValue={2} min={1} max={8}>
        <NumberInputGroup>
          <NumberInputDecrement />
          <NumberInputControl />
          <NumberInputIncrement />
        </NumberInputGroup>
      </NumberInput>
      <FieldDescription>Tables seat 1 to 8.</FieldDescription>
    </Field>
  );
}
