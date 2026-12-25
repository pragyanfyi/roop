import {
  Field,
  FieldLabel,
  Slider,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
  SliderValue,
} from "@roop/ui";

export default function SliderValueDemo() {
  return (
    <Field name="opacity" className="w-full max-w-xs">
      <Slider defaultValue={0.3} max={1} step={0.01} format={{ style: "percent" }}>
        <div className="flex items-center justify-between">
          <FieldLabel>Opacity</FieldLabel>
          <SliderValue />
        </div>
        <SliderControl>
          <SliderTrack>
            <SliderIndicator />
            <SliderThumb />
          </SliderTrack>
        </SliderControl>
      </Slider>
    </Field>
  );
}
