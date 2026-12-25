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

export default function SliderRange() {
  return (
    <Field name="price" className="w-full max-w-xs">
      <Slider
        defaultValue={[200, 800]}
        max={1000}
        step={10}
        minStepsBetweenThumbs={5}
        format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }}
      >
        <div className="flex items-center justify-between">
          <FieldLabel>Price</FieldLabel>
          <SliderValue />
        </div>
        <SliderControl>
          <SliderTrack>
            <SliderIndicator />
            <SliderThumb index={0} aria-label="Minimum price" />
            <SliderThumb index={1} aria-label="Maximum price" />
          </SliderTrack>
        </SliderControl>
      </Slider>
    </Field>
  );
}
