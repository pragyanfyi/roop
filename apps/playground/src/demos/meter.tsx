import { Meter, MeterIndicator, MeterLabel, MeterTrack, MeterValue, Slider } from "@roop/ui";
import { useState } from "react";

const sizes = ["sm", "md", "lg"] as const;

export function MeterDemo() {
  return (
    <section className="flex max-w-sm flex-col gap-10">
      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">default</h2>
        <Meter value={68} aria-label="Storage used" />
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">with a label and value</h2>
        <Meter value={120} max={250} format={{ style: "unit", unit: "gigabyte" }}>
          <MeterLabel>Storage</MeterLabel>
          <MeterValue />
          <MeterTrack>
            <MeterIndicator />
          </MeterTrack>
        </Meter>
        <Meter value={720} min={300} max={850} format={{ style: "decimal" }}>
          <MeterLabel>Credit score</MeterLabel>
          <MeterValue />
          <MeterTrack>
            <MeterIndicator />
          </MeterTrack>
        </Meter>
        <Meter
          value={18}
          max={25}
          format={(seats) => `${seats} of 25 seats`}
          getValueLabel={(seats) => `${seats} of 25 seats taken`}
        >
          <MeterLabel>Seats</MeterLabel>
          <MeterValue />
          <MeterTrack>
            <MeterIndicator />
          </MeterTrack>
        </Meter>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">sizes</h2>
        {sizes.map((size) => (
          <Meter key={size} size={size} value={55} aria-label={`Meter, ${size}`} />
        ))}
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">
          low, high and optimum: lower is better
        </h2>
        {[40, 70, 92].map((value) => (
          <Meter key={value} value={value} low={60} high={80} optimum={0}>
            <MeterLabel>Disk usage</MeterLabel>
            <MeterValue />
            <MeterTrack>
              <MeterIndicator />
            </MeterTrack>
          </Meter>
        ))}
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">
          low, high and optimum: higher is better
        </h2>
        <Battery />
      </div>
    </section>
  );
}

function Battery() {
  const [level, setLevel] = useState(65);
  return (
    <div className="flex flex-col gap-4">
      <Meter value={level} low={20} high={50} optimum={100}>
        <MeterLabel>Battery</MeterLabel>
        <MeterValue />
        <MeterTrack>
          <MeterIndicator />
        </MeterTrack>
      </Meter>
      <Slider
        value={level}
        onValueChange={setLevel}
        thumbLabels={["Battery level"]}
        className="max-w-48"
      />
    </div>
  );
}
