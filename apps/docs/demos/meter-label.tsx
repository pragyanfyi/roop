import { Meter, MeterIndicator, MeterLabel, MeterTrack, MeterValue } from "@roop/ui";

export default function MeterLabelDemo() {
  return (
    <Meter value={120} max={250} format={{ style: "unit", unit: "gigabyte" }} className="max-w-xs">
      <MeterLabel>Storage</MeterLabel>
      <MeterValue />
      <MeterTrack>
        <MeterIndicator />
      </MeterTrack>
    </Meter>
  );
}
