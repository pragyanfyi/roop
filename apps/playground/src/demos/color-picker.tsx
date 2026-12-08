import {
  Button,
  ColorPicker,
  ColorPickerArea,
  ColorPickerAreaThumb,
  ColorPickerChannelInput,
  ColorPickerEyeDropper,
  ColorPickerInput,
  ColorPickerSlider,
  ColorPickerSliderThumb,
  ColorPickerSwatch,
  ColorPickerSwatches,
  ColorPickerSwatchItem,
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@roop/ui";
import { useState } from "react";

const presets = [
  "#ef4444",
  "#f97316",
  "#eab308",
  "#22c55e",
  "#0ea5e9",
  "#6366f1",
  "#a855f7",
  "#ec4899",
];

export function ColorPickerDemo() {
  return (
    <section className="flex max-w-sm flex-col gap-10">
      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">default</h2>
        <ColorPicker aria-label="Brand color" defaultValue="#0ea5e9" />
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">spaces: HSL and OKLCH</h2>
        <div className="flex flex-wrap gap-6">
          <ColorPicker aria-label="Background" space="hsl" defaultValue="hsl(220 60% 50%)" />
          <ColorPicker aria-label="Accent" space="oklch" defaultValue="oklch(0.62 0.19 259)" />
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">alpha and vertical sliders</h2>
        <ColorPicker aria-label="Overlay" space="hsl" defaultValue="hsl(260 70% 55% / 0.6)">
          <div className="flex h-56 gap-3">
            <ColorPickerArea className="h-full w-auto">
              <ColorPickerAreaThumb />
            </ColorPickerArea>
            <ColorPickerSlider channel="hue" orientation="vertical">
              <ColorPickerSliderThumb />
            </ColorPickerSlider>
            <ColorPickerSlider channel="alpha" orientation="vertical">
              <ColorPickerSliderThumb />
            </ColorPickerSlider>
          </div>
          <div className="flex items-center gap-2">
            <ColorPickerSwatch />
            <ColorPickerInput aria-label="HSL" />
          </div>
        </ColorPicker>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">
          presets, channel inputs and eye dropper
        </h2>
        <ColorPicker aria-label="Label color" space="srgb" format="hex" defaultValue="#0ea5e9">
          <ColorPickerSwatches aria-label="Presets">
            {presets.map((preset) => (
              <ColorPickerSwatchItem key={preset} value={preset} />
            ))}
          </ColorPickerSwatches>
          <div className="flex items-center gap-2">
            <ColorPickerChannelInput channel="red" />
            <ColorPickerChannelInput channel="green" />
            <ColorPickerChannelInput channel="blue" />
            <ColorPickerEyeDropper />
          </div>
        </ColorPicker>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">controlled</h2>
        <ControlledColorPicker />
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">invalid, disabled, read-only</h2>
        <Field invalid>
          <FieldLabel>Text color</FieldLabel>
          <ColorPicker defaultValue="#fde047" />
          <FieldError>Too light to read on a white background.</FieldError>
        </Field>
        <Field disabled>
          <FieldLabel>Theme color</FieldLabel>
          <ColorPicker defaultValue="#6366f1" />
          <FieldDescription>Set by your organization.</FieldDescription>
        </Field>
        <Field>
          <FieldLabel>Plan color</FieldLabel>
          <ColorPicker defaultValue="#22c55e" readOnly>
            <div className="flex items-center gap-2">
              <ColorPickerSwatch />
              <ColorPickerInput aria-label="Hex" />
            </div>
          </ColorPicker>
          <FieldDescription>Set by your plan.</FieldDescription>
        </Field>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">in a form</h2>
        <ColorPickerForm />
      </div>
    </section>
  );
}

function ControlledColorPicker() {
  const [value, setValue] = useState("#0ea5e9");
  const [committed, setCommitted] = useState<string>();
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" onClick={() => setValue("#663399")}>
          Use purple
        </Button>
        <Button variant="outline" size="sm" onClick={() => setValue("#0ea5e9")}>
          Use blue
        </Button>
      </div>
      <ColorPicker
        aria-label="Theme color"
        value={value}
        onValueChange={setValue}
        onValueCommit={(next, details) => setCommitted(`${next} (${details.reason})`)}
      >
        <ColorPickerArea>
          <ColorPickerAreaThumb />
        </ColorPickerArea>
        <ColorPickerSlider channel="hue">
          <ColorPickerSliderThumb />
        </ColorPickerSlider>
      </ColorPicker>
      <output className="text-sm text-muted-foreground tabular-nums">
        {value}
        {committed && `, last committed ${committed}`}
      </output>
    </div>
  );
}

function ColorPickerForm() {
  const [submitted, setSubmitted] = useState<string>();
  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(`brand=${new FormData(event.currentTarget).get("brand")}`);
      }}
    >
      <Field name="brand">
        <FieldLabel>Brand color</FieldLabel>
        <ColorPicker defaultValue="#f97316" />
        <FieldDescription>Used for buttons and links.</FieldDescription>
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
