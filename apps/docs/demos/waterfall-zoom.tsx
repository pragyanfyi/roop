"use client";

import { Button, Waterfall, type WaterfallData } from "@roop/ui";
import { useState } from "react";

const trace: WaterfallData = [
  {
    value: "checkout",
    label: "POST /checkout",
    start: 0,
    duration: 920,
    children: [
      { value: "auth", label: "auth.verify", start: 12, duration: 64 },
      { value: "cart", label: "cart.load", start: 80, duration: 310 },
      { value: "fraud", label: "fraud.score", start: 410, duration: 120 },
      { value: "gateway", label: "gateway.capture", start: 540, duration: 310 },
    ],
  },
];

const ranges: { label: string; range: [number, number] }[] = [
  { label: "Whole trace", range: [0, 920] },
  { label: "First half", range: [0, 460] },
  { label: "Payment", range: [400, 870] },
];

export default function WaterfallZoom() {
  const [range, setRange] = useState(ranges[0]?.range);
  return (
    <div className="flex w-full flex-col gap-3">
      <div className="flex flex-wrap gap-2">
        {ranges.map((item) => (
          <Button
            key={item.label}
            variant={item.range === range ? "secondary" : "outline"}
            size="sm"
            onClick={() => setRange(item.range)}
          >
            {item.label}
          </Button>
        ))}
      </div>
      <Waterfall
        aria-label="Zoomable checkout trace"
        items={trace}
        range={range}
        defaultExpanded={["checkout"]}
      />
    </div>
  );
}
