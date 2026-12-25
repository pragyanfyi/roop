import { Field, FieldLabel, Slider } from "@roop/ui";

export default function SliderDemo() {
  return (
    <Field name="volume" className="w-full max-w-xs">
      <FieldLabel>Volume</FieldLabel>
      <Slider defaultValue={50} />
    </Field>
  );
}
