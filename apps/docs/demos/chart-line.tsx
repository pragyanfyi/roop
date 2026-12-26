"use client";

import { type ChartConfig, ChartContainer, ChartTooltip } from "@roop/ui";
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";

const data = [
  { day: "Mon", latency: 182 },
  { day: "Tue", latency: 205 },
  { day: "Wed", latency: 168 },
  { day: "Thu", latency: 240 },
  { day: "Fri", latency: 196 },
  { day: "Sat", latency: 151 },
  { day: "Sun", latency: 144 },
];

const config = {
  latency: { label: "p95 latency", color: "var(--chart-2)" },
} satisfies ChartConfig;

export default function ChartLine() {
  return (
    <ChartContainer config={config} className="h-64 max-w-xl">
      <LineChart data={data} margin={{ top: 8, right: 12 }} aria-label="p95 latency by day">
        <CartesianGrid vertical={false} />
        <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={8} />
        <YAxis
          tickLine={false}
          axisLine={false}
          width={48}
          tickFormatter={(value: number) => `${value} ms`}
        />
        <ChartTooltip cursor={{ strokeDasharray: "4 4" }} />
        <Line
          dataKey="latency"
          type="monotone"
          stroke="var(--color-latency)"
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 4, strokeWidth: 2 }}
        />
      </LineChart>
    </ChartContainer>
  );
}
