"use client";

import { Meter, MeterIndicator, MeterLabel, MeterTrack, MeterValue } from "@roop/ui";

export default function MeterValueLabel() {
  return (
    <Meter
      value={18}
      max={25}
      format={(seats) => `${seats} of 25`}
      getValueLabel={(seats) => `${seats} of 25 seats taken`}
      className="max-w-xs"
    >
      <MeterLabel>Seats</MeterLabel>
      <MeterValue />
      <MeterTrack>
        <MeterIndicator />
      </MeterTrack>
    </Meter>
  );
}
