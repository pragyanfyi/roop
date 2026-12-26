"use client";

import { type ChartConfig, ChartContainer, ChartLegend, ChartTooltip } from "@roop/ui";
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";

const data = [
  { quarter: "Q1", free: 420, pro: 310, team: 120 },
  { quarter: "Q2", free: 460, pro: 340, team: 160 },
  { quarter: "Q3", free: 510, pro: 360, team: 210 },
  { quarter: "Q4", free: 540, pro: 410, team: 260 },
];

// Three series take the palest, middle and darkest chart colors, so neighbours stay apart. A 2px
// gap in the page color separates the segments, and the legend names them.
const config = {
  free: { label: "Free", color: "var(--chart-1)" },
  pro: { label: "Pro", color: "var(--chart-3)" },
  team: { label: "Team", color: "var(--chart-5)" },
} satisfies ChartConfig;

export default function ChartStacked() {
  return (
    <ChartContainer config={config} className="h-64 max-w-xl">
      <BarChart data={data} aria-label="Accounts by plan and quarter, stacked">
        <CartesianGrid vertical={false} />
        <XAxis dataKey="quarter" tickLine={false} axisLine={false} tickMargin={8} />
        <ChartTooltip />
        <ChartLegend />
        <Bar
          dataKey="free"
          stackId="plan"
          fill="var(--color-free)"
          stroke="var(--background)"
          strokeWidth={2}
          maxBarSize={48}
        />
        <Bar
          dataKey="pro"
          stackId="plan"
          fill="var(--color-pro)"
          stroke="var(--background)"
          strokeWidth={2}
          maxBarSize={48}
        />
        <Bar
          dataKey="team"
          stackId="plan"
          fill="var(--color-team)"
          stroke="var(--background)"
          strokeWidth={2}
          radius={[4, 4, 0, 0]}
          maxBarSize={48}
        />
      </BarChart>
    </ChartContainer>
  );
}
