import { Field, FieldDescription, FieldLabel, Slider } from "@roop/ui";

export default function SliderStep() {
  return (
    <Field name="temperature" className="w-full max-w-xs">
      <FieldLabel>Temperature</FieldLabel>
      <Slider defaultValue={20} min={16} max={28} step={0.5} largeStep={2} />
      <FieldDescription>16 to 28 °C, in half degrees.</FieldDescription>
    </Field>
  );
}
