import {
  Field,
  FieldGroup,
  FieldLabel,
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
} from "@roop/ui";

export default function NumberInputFormat() {
  return (
    <FieldGroup className="w-full max-w-3xs">
      <Field name="price">
        <FieldLabel>Price</FieldLabel>
        <NumberInput defaultValue={1250} min={0} format={{ style: "currency", currency: "USD" }}>
          <NumberInputGroup>
            <NumberInputDecrement />
            <NumberInputControl />
            <NumberInputIncrement />
          </NumberInputGroup>
        </NumberInput>
      </Field>
      <Field name="discount">
        <FieldLabel>Discount</FieldLabel>
        <NumberInput defaultValue={0.15} min={0} max={1} format={{ style: "percent" }}>
          <NumberInputGroup>
            <NumberInputDecrement />
            <NumberInputControl />
            <NumberInputIncrement />
          </NumberInputGroup>
        </NumberInput>
      </Field>
    </FieldGroup>
  );
}
