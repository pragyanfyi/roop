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

export default function NumberInputStep() {
  return (
    <Field name="hours" className="w-full max-w-3xs">
      <FieldLabel>Hours</FieldLabel>
      <NumberInput defaultValue={1.5} min={0} max={24} step={0.25} largeStep={1}>
        <NumberInputGroup>
          <NumberInputDecrement />
          <NumberInputControl />
          <NumberInputIncrement />
        </NumberInputGroup>
      </NumberInput>
      <FieldDescription>Hold Shift to step by a whole hour.</FieldDescription>
    </Field>
  );
}
