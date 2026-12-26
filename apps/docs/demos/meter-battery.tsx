"use client";

import { Meter, MeterIndicator, MeterLabel, MeterTrack, MeterValue, Slider } from "@roop/ui";
import { useState } from "react";

export default function MeterBattery() {
  const [level, setLevel] = useState(65);

  return (
    <div className="flex w-full max-w-xs flex-col gap-6">
      <Meter value={level} low={20} high={50} optimum={100}>
        <MeterLabel>Battery</MeterLabel>
        <MeterValue />
        <MeterTrack>
          <MeterIndicator />
        </MeterTrack>
      </Meter>
      <Slider value={level} onValueChange={setLevel} thumbLabels={["Battery level"]} />
    </div>
  );
}
