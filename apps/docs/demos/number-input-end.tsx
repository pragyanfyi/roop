import {
  Field,
  FieldLabel,
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
} from "@roop/ui";

export default function NumberInputEnd() {
  return (
    <Field name="font-size" className="w-full max-w-3xs">
      <FieldLabel>Font size (px)</FieldLabel>
      <NumberInput defaultValue={16} min={8} max={72}>
        <NumberInputGroup>
          <NumberInputControl />
          <NumberInputDecrement />
          <NumberInputIncrement />
        </NumberInputGroup>
      </NumberInput>
    </Field>
  );
}
