import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@roop/ui";
import type { ReactNode } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  LabelList,
  Line,
  LineChart,
  XAxis,
  YAxis,
} from "recharts";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col gap-3">
      <h2 className="text-sm font-medium text-muted-foreground">{title}</h2>
      {children}
    </div>
  );
}

function Note({ children }: { children: ReactNode }) {
  return <p className="text-sm text-muted-foreground">{children}</p>;
}

const months = [
  { month: "January", visitors: 1860, desktop: 186, mobile: 80 },
  { month: "February", visitors: 3050, desktop: 305, mobile: 200 },
  { month: "March", visitors: 2370, desktop: 237, mobile: 120 },
  { month: "April", visitors: 1730, desktop: 173, mobile: 190 },
  { month: "May", visitors: 2090, desktop: 209, mobile: 130 },
  { month: "June", visitors: 2140, desktop: 214, mobile: 140 },
];

const short = (month: string) => month.slice(0, 3);

const visitorsConfig = {
  visitors: { label: "Visitors", color: "var(--chart-2)" },
} satisfies ChartConfig;

const deviceConfig = {
  desktop: { label: "Desktop", color: "var(--chart-1)" },
  mobile: { label: "Mobile", color: "var(--chart-3)" },
} satisfies ChartConfig;

const plans = [
  { quarter: "Q1", free: 420, pro: 310, team: 120 },
  { quarter: "Q2", free: 460, pro: 340, team: 160 },
  { quarter: "Q3", free: 510, pro: 360, team: 210 },
  { quarter: "Q4", free: 540, pro: 410, team: 260 },
];

const planConfig = {
  free: { label: "Free", color: "var(--chart-1)" },
  pro: { label: "Pro", color: "var(--chart-3)" },
  team: { label: "Team", color: "var(--chart-5)" },
} satisfies ChartConfig;

const regions = [
  { region: "Europe", latency: 84 },
  { region: "North America", latency: 112 },
  { region: "South America", latency: 168 },
  { region: "Asia Pacific", latency: 201 },
];

const latencyConfig = {
  latency: { label: "Median latency", color: "var(--chart-2)" },
} satisfies ChartConfig;

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export function ChartDemo() {
  return (
    <section className="flex max-w-2xl flex-col gap-10">
      <Section title="bar, one series">
        <ChartContainer config={visitorsConfig} className="h-64">
          <BarChart data={months} aria-label="Visitors by month">
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={short}
            />
            <YAxis tickLine={false} axisLine={false} width={36} />
            <ChartTooltip />
            <Bar
              dataKey="visitors"
              fill="var(--color-visitors)"
              radius={[4, 4, 0, 0]}
              maxBarSize={24}
            />
          </BarChart>
        </ChartContainer>
        <Note>Tab to the chart, then use the arrow keys. Enter hides and shows the tooltip.</Note>
      </Section>

      <Section title="line, with the tooltip open">
        <ChartContainer config={visitorsConfig} className="h-56">
          <LineChart
            data={months}
            margin={{ top: 8, left: 12, right: 12 }}
            aria-label="Visitors by month"
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={short}
            />
            <ChartTooltip defaultIndex={2} />
            <Line
              dataKey="visitors"
              type="monotone"
              stroke="var(--color-visitors)"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, strokeWidth: 2 }}
            />
          </LineChart>
        </ChartContainer>
      </Section>

      <Section title="two series, labelled at the ends">
        <ChartContainer config={deviceConfig} className="h-56">
          <LineChart
            data={months}
            margin={{ top: 8, right: 64, left: 12 }}
            aria-label="Visitors by device"
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={short}
            />
            <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
            {(["desktop", "mobile"] as const).map((key) => (
              <Line
                key={key}
                dataKey={key}
                type="monotone"
                stroke={`var(--color-${key})`}
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, strokeWidth: 2 }}
              >
                <LabelList
                  dataKey={key}
                  position="right"
                  offset={8}
                  content={({ index, x, y }) =>
                    index === months.length - 1 ? (
                      <text x={Number(x) + 8} y={Number(y)} dy={4}>
                        {deviceConfig[key].label}
                      </text>
                    ) : null
                  }
                />
              </Line>
            ))}
          </LineChart>
        </ChartContainer>
      </Section>

      <Section title="stacked area, with a legend">
        <ChartContainer config={deviceConfig} className="h-64">
          <AreaChart
            data={months}
            margin={{ left: 12, right: 12 }}
            aria-label="Visitors by device, stacked"
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={short}
            />
            <ChartTooltip />
            <ChartLegend />
            {(["mobile", "desktop"] as const).map((key) => (
              <Area
                key={key}
                dataKey={key}
                type="natural"
                stackId="devices"
                fill={`var(--color-${key})`}
                fillOpacity={0.4}
                stroke={`var(--color-${key})`}
                strokeWidth={2}
              />
            ))}
          </AreaChart>
        </ChartContainer>
      </Section>

      <Section title="stacked bars, three series">
        <ChartContainer config={planConfig} className="h-64">
          <BarChart data={plans} aria-label="Accounts by plan and quarter">
            <CartesianGrid vertical={false} />
            <XAxis dataKey="quarter" tickLine={false} axisLine={false} tickMargin={8} />
            <ChartTooltip />
            <ChartLegend content={<ChartLegendContent />} verticalAlign="top" />
            {(["free", "pro", "team"] as const).map((key, index) => (
              <Bar
                key={key}
                dataKey={key}
                stackId="plan"
                fill={`var(--color-${key})`}
                stroke="var(--background)"
                strokeWidth={2}
                radius={index === 2 ? [4, 4, 0, 0] : 0}
                maxBarSize={48}
              />
            ))}
          </BarChart>
        </ChartContainer>
      </Section>

      <Section title="grouped bars, currency in the tooltip">
        <ChartContainer config={deviceConfig} className="h-64">
          <BarChart data={months} barGap={2} aria-label="Revenue by device">
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={short}
            />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  indicator="dashed"
                  valueFormatter={(value) => currency.format(Number(value) * 100)}
                />
              }
            />
            <ChartLegend />
            <Bar
              dataKey="desktop"
              fill="var(--color-desktop)"
              radius={[4, 4, 0, 0]}
              maxBarSize={24}
            />
            <Bar
              dataKey="mobile"
              fill="var(--color-mobile)"
              radius={[4, 4, 0, 0]}
              maxBarSize={24}
            />
          </BarChart>
        </ChartContainer>
      </Section>

      <Section title="horizontal bars, values at the ends">
        <ChartContainer config={latencyConfig} className="h-48">
          <BarChart
            data={regions}
            layout="vertical"
            margin={{ right: 56 }}
            aria-label="Median latency by region"
          >
            <XAxis type="number" hide />
            <YAxis type="category" dataKey="region" tickLine={false} axisLine={false} width={112} />
            <ChartTooltip
              content={<ChartTooltipContent hideLabel nameKey="region" />}
              cursor={false}
            />
            <Bar
              dataKey="latency"
              fill="var(--color-latency)"
              radius={[0, 4, 4, 0]}
              maxBarSize={24}
            >
              <LabelList
                dataKey="latency"
                position="right"
                offset={8}
                formatter={(value) => `${value} ms`}
              />
            </Bar>
          </BarChart>
        </ChartContainer>
      </Section>

      <Section title="in a card">
        <Card role="region" aria-labelledby="chart-card-title" className="max-w-md">
          <CardHeader>
            <CardTitle id="chart-card-title">Visitors</CardTitle>
            <CardDescription>January to June</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={visitorsConfig} className="h-40">
              <AreaChart
                data={months}
                margin={{ left: 12, right: 12 }}
                aria-labelledby="chart-card-title"
              >
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  tickFormatter={short}
                />
                <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
                <Area
                  dataKey="visitors"
                  type="monotone"
                  fill="var(--color-visitors)"
                  fillOpacity={0.1}
                  stroke="var(--color-visitors)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ChartContainer>
          </CardContent>
          <CardFooter>
            <CardDescription>Busiest in February, with 3,050.</CardDescription>
          </CardFooter>
        </Card>
      </Section>

      <Section title="no data">
        <ChartContainer config={visitorsConfig} className="h-40">
          <BarChart data={[]} aria-label="Visitors by month, no data yet">
            <CartesianGrid vertical={false} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} />
            <ChartTooltip />
            <Bar dataKey="visitors" fill="var(--color-visitors)" />
          </BarChart>
        </ChartContainer>
        <Note>
          The box keeps its size, so a chart that loads its data later doesn't move the page.
        </Note>
      </Section>
    </section>
  );
}
