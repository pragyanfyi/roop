import {
  Button,
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  Rating,
  Slider,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
  SliderValue,
} from "@roop/ui";
import { useState } from "react";

export function SliderDemo() {
  return (
    <>
      <section className="flex max-w-sm flex-col gap-10">
        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">single value and range</h2>
          <Slider defaultValue={50} thumbLabels={["Volume"]} />
          <Slider defaultValue={[25, 75]} thumbLabels={["Minimum", "Maximum"]} />
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">with a value</h2>
          <Field>
            <Slider defaultValue={0.3} min={0} max={1} step={0.01} format={{ style: "percent" }}>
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
          <Field>
            <Slider
              defaultValue={[200, 800]}
              max={1000}
              step={10}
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
            <FieldDescription>Per night, in steps of $10.</FieldDescription>
          </Field>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">min, max and step</h2>
          <Field>
            <FieldLabel>Rating</FieldLabel>
            <Slider defaultValue={3} min={1} max={5} />
            <FieldDescription>From 1 to 5.</FieldDescription>
          </Field>
          <Field>
            <FieldLabel>Temperature</FieldLabel>
            <Slider defaultValue={20} min={16} max={28} step={0.5} largeStep={2} />
            <FieldDescription>Half degrees. Page Up and Down move 2 degrees.</FieldDescription>
          </Field>
          <Field>
            <FieldLabel>Group size</FieldLabel>
            <Slider
              defaultValue={[4, 12]}
              min={2}
              max={20}
              minStepsBetweenThumbs={2}
              thumbLabels={["Smallest group", "Largest group"]}
            />
            <FieldDescription>At least 2 apart.</FieldDescription>
          </Field>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">vertical</h2>
          <div className="flex h-40 gap-6">
            <Slider orientation="vertical" defaultValue={70} thumbLabels={["Bass"]} />
            <Slider orientation="vertical" defaultValue={45} thumbLabels={["Mid"]} />
            <Slider orientation="vertical" defaultValue={60} thumbLabels={["Treble"]} />
            <Slider
              orientation="vertical"
              defaultValue={[30, 80]}
              thumbLabels={["Low cut", "High cut"]}
            />
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">
            invalid, disabled, read-only
          </h2>
          <Field invalid>
            <FieldLabel>Volume</FieldLabel>
            <Slider defaultValue={95} />
            <FieldError>That's too loud for night mode.</FieldError>
          </Field>
          <Field invalid>
            <FieldLabel>Budget</FieldLabel>
            <Slider defaultValue={[10, 90]} thumbLabels={["Minimum budget", "Maximum budget"]} />
            <FieldError>Pick a narrower range.</FieldError>
          </Field>
          <Field disabled>
            <FieldLabel>Brightness</FieldLabel>
            <Slider defaultValue={40} />
            <FieldDescription>Set automatically.</FieldDescription>
          </Field>
          <Field>
            <FieldLabel>Storage</FieldLabel>
            <Slider defaultValue={64} readOnly />
            <FieldDescription>Set by your plan.</FieldDescription>
          </Field>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">in a form</h2>
          <SliderForm />
        </div>
      </section>
    </>
  );
}

function SliderForm() {
  const [volume, setVolume] = useState(40);
  const [submitted, setSubmitted] = useState<string>();
  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        setSubmitted(`volume=${data.get("volume")}, price=${data.get("price")}`);
      }}
    >
      <Field name="volume">
        <FieldLabel>Volume</FieldLabel>
        {/* A controlled slider keeps its value on reset unless it has a defaultValue too. */}
        <Slider value={volume} defaultValue={40} onValueChange={setVolume} />
        <FieldDescription>{volume}%</FieldDescription>
      </Field>
      <Field name="price">
        <FieldLabel>Price</FieldLabel>
        <Slider
          defaultValue={[200, 800]}
          max={1000}
          step={10}
          thumbLabels={["Minimum price", "Maximum price"]}
        />
      </Field>
      <div className="flex items-center gap-3">
        <Button type="submit">Save</Button>
        <Button type="reset" variant="outline">
          Reset
        </Button>
        <output className="text-sm text-muted-foreground">
          {submitted && `Submitted: ${submitted}`}
        </output>
      </div>
    </form>
  );
}
