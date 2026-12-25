import { Slider } from "@roop/ui";

export default function SliderVertical() {
  return (
    <div className="flex h-40 gap-8">
      <Slider orientation="vertical" defaultValue={70} thumbLabels={["Bass"]} />
      <Slider orientation="vertical" defaultValue={45} thumbLabels={["Mid"]} />
      <Slider orientation="vertical" defaultValue={60} thumbLabels={["Treble"]} />
    </div>
  );
}
