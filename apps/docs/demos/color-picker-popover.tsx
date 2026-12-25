import {
  ColorPicker,
  ColorPickerArea,
  ColorPickerAreaThumb,
  ColorPickerInput,
  ColorPickerSlider,
  ColorPickerSliderThumb,
  ColorPickerSwatch,
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@roop/ui";

export default function ColorPickerPopover() {
  return (
    <ColorPicker aria-label="Background" defaultValue="#f97316" className="w-fit">
      <Popover>
        <PopoverTrigger>
          <ColorPickerSwatch className="size-4" />
          Background
        </PopoverTrigger>
        <PopoverContent aria-label="Background" className="w-64">
          <div className="flex flex-col gap-3">
            <ColorPickerArea>
              <ColorPickerAreaThumb />
            </ColorPickerArea>
            <ColorPickerSlider channel="hue">
              <ColorPickerSliderThumb />
            </ColorPickerSlider>
            <ColorPickerInput aria-label="Hex" />
          </div>
        </PopoverContent>
      </Popover>
    </ColorPicker>
  );
}
