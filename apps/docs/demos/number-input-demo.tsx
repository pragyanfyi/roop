import {
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
} from "@roop/ui";

export default function NumberInputDemo() {
  return (
    <NumberInput defaultValue={1} min={0} className="w-32">
      <NumberInputGroup>
        <NumberInputDecrement />
        <NumberInputControl aria-label="Quantity" />
        <NumberInputIncrement />
      </NumberInputGroup>
    </NumberInput>
  );
}
