import {
  Button,
  createWaterfallController,
  visibleWaterfallRows,
  Waterfall,
  WaterfallAxis,
  WaterfallBar,
  type WaterfallBarVariant,
  WaterfallCell,
  WaterfallColumnHeader,
  type WaterfallData,
  type WaterfallDataItem,
  WaterfallHeaderRow,
  WaterfallIndicator,
  WaterfallMark,
  WaterfallRow,
  WaterfallRowHeader,
  WaterfallTick,
} from "@roop/ui";
import { type ReactNode, useState } from "react";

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

type Request = WaterfallDataItem & {
  status: number;
  size: string;
  kind: WaterfallBarVariant;
};

const requests: Request[] = [
  {
    value: "document",
    label: "/",
    start: 0,
    duration: 182,
    status: 200,
    size: "14 kB",
    kind: "chart-1",
  },
  {
    value: "styles",
    label: "app.css",
    start: 190,
    duration: 96,
    status: 200,
    size: "8 kB",
    kind: "chart-2",
  },
  {
    value: "script",
    label: "app.js",
    start: 192,
    duration: 410,
    status: 200,
    size: "212 kB",
    kind: "chart-3",
  },
  {
    value: "icon",
    label: "favicon.svg",
    start: 240,
    duration: 1,
    status: 304,
    size: "0 kB",
    kind: "chart-4",
  },
  {
    value: "font",
    label: "inter-variable-latin.woff2",
    start: 300,
    duration: 220,
    status: 200,
    size: "48 kB",
    kind: "chart-5",
  },
  {
    value: "user",
    label: "api/user",
    start: 610,
    duration: 240,
    status: 500,
    size: "1 kB",
    kind: "chart-1",
  },
  {
    value: "avatar",
    label: "avatar.png",
    start: 860,
    duration: 150,
    status: 200,
    size: "36 kB",
    kind: "chart-4",
  },
  {
    value: "beacon",
    label: "beacon",
    start: 1009,
    duration: 1,
    status: 204,
    size: "0 kB",
    kind: "chart-2",
  },
];

const trace: WaterfallData = [
  {
    value: "checkout",
    label: "POST /checkout",
    start: 0,
    duration: 920,
    children: [
      { value: "auth", label: "auth.verify", start: 12, duration: 64 },
      {
        value: "cart",
        label: "cart.load",
        start: 80,
        duration: 310,
        children: [
          { value: "cart-db", label: "db.query carts", start: 96, duration: 140 },
          { value: "prices", label: "pricing.quote", start: 240, duration: 136 },
        ],
      },
      {
        value: "payment",
        label: "payments.charge",
        start: 400,
        duration: 470,
        children: [
          { value: "fraud", label: "fraud.score", start: 410, duration: 120 },
          {
            value: "gateway",
            label: "gateway.capture",
            start: 540,
            duration: 310,
            children: [{ value: "tls", label: "tls.handshake", start: 545, duration: 60 }],
          },
        ],
      },
      { value: "email", label: "email.enqueue", start: 880, duration: 30 },
    ],
  },
];

function flatten(items: WaterfallData): WaterfallDataItem[] {
  return items.flatMap((item) => [item, ...flatten(item.children ?? [])]);
}

// Every span's row. The waterfall hides the ones inside a collapsed span.
function Rows({ items }: { items: WaterfallDataItem[] }) {
  return items.map((span) => (
    <WaterfallRow key={span.value} value={span.value}>
      <WaterfallRowHeader>
        {span.children && <WaterfallIndicator />}
        {span.label}
      </WaterfallRowHeader>
      <WaterfallBar />
    </WaterfallRow>
  ));
}

const narrowMs = { style: "unit", unit: "millisecond", unitDisplay: "narrow" } as const;

// Buttons outside the waterfall drive it through this controller.
const controller = createWaterfallController();

function Trace() {
  const [expanded, setExpanded] = useState(["checkout"]);
  const [value, setValue] = useState<string | null>(null);
  const [log, setLog] = useState("Nothing expanded or collapsed yet.");
  return (
    <>
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" size="sm" onClick={() => controller.expandAll()}>
          Expand all
        </Button>
        <Button variant="outline" size="sm" onClick={() => controller.collapseAll()}>
          Collapse all
        </Button>
        <Button variant="outline" size="sm" onClick={() => controller.reveal("tls")}>
          Reveal tls.handshake
        </Button>
        <Button variant="outline" size="sm" onClick={() => controller.setValue(null)}>
          Clear selection
        </Button>
      </div>
      <Waterfall
        aria-label="Checkout trace"
        items={trace}
        controller={controller}
        expanded={expanded}
        onExpandedChange={(next, details) => {
          setExpanded(next);
          setLog(`Expanded: ${next.join(", ") || "none"} (${details.reason})`);
        }}
        value={value}
        onValueChange={setValue}
        format={narrowMs}
      >
        <WaterfallHeaderRow>
          <WaterfallColumnHeader>Span</WaterfallColumnHeader>
          <WaterfallColumnHeader aria-label="Timeline">
            <WaterfallAxis />
          </WaterfallColumnHeader>
        </WaterfallHeaderRow>
        <Rows items={visibleWaterfallRows(trace, expanded).map(({ item }) => item)} />
      </Waterfall>
      <Note>
        Selected: {value ?? "none"}. {log}
      </Note>
    </>
  );
}

const full: [number, number] = [0, 920];

function zoomed([start, end]: [number, number], factor: number): [number, number] {
  const size = Math.min((end - start) * factor, full[1]);
  const from = Math.min(Math.max((start + end - size) / 2, full[0]), full[1] - size);
  return [from, from + size];
}

function panned([start, end]: [number, number], share: number): [number, number] {
  const size = end - start;
  const from = Math.min(Math.max(start + size * share, full[0]), full[1] - size);
  return [from, from + size];
}

function Zoom() {
  const [range, setRange] = useState(full);
  return (
    <>
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" size="sm" onClick={() => setRange(zoomed(range, 0.5))}>
          Zoom in
        </Button>
        <Button variant="outline" size="sm" onClick={() => setRange(zoomed(range, 2))}>
          Zoom out
        </Button>
        <Button variant="outline" size="sm" onClick={() => setRange(panned(range, -0.5))}>
          Earlier
        </Button>
        <Button variant="outline" size="sm" onClick={() => setRange(panned(range, 0.5))}>
          Later
        </Button>
        <Button variant="outline" size="sm" onClick={() => setRange(full)}>
          Reset
        </Button>
      </div>
      <Waterfall
        aria-label="Zoomable trace"
        items={trace}
        range={range}
        defaultExpanded={["checkout", "cart", "payment"]}
        defaultValue="payment"
      >
        <WaterfallHeaderRow>
          <WaterfallColumnHeader>Span</WaterfallColumnHeader>
          <WaterfallColumnHeader aria-label="Timeline">
            <WaterfallAxis maxTicks={4} />
            <WaterfallMark time={400}>Charge starts</WaterfallMark>
          </WaterfallColumnHeader>
        </WaterfallHeaderRow>
        <Rows items={flatten(trace)} />
      </Waterfall>
    </>
  );
}

const build: WaterfallData = Array.from({ length: 12 }, (_, job) => ({
  value: `job-${job + 1}`,
  label: `Job ${job + 1}`,
  start: job * 9000,
  duration: 24000,
  children: ["install", "compile", "test"].map((step, index) => ({
    value: `job-${job + 1}/${step}`,
    label: step,
    start: job * 9000 + index * 8000,
    duration: 8000,
  })),
}));

const clock = (ms: number) =>
  `${Math.floor(ms / 60000)}:${String(Math.round(ms / 1000) % 60).padStart(2, "0")}`;

export function WaterfallDemo() {
  return (
    <section className="flex min-w-0 flex-col gap-8">
      <Section title="default">
        <Note>
          Without children it draws a row for every span. Arrow keys move between rows, Right and
          Left expand and collapse, and typing jumps to a name.
        </Note>
        <Waterfall aria-label="Trace" items={trace} defaultExpanded={["checkout"]} />
      </Section>

      <Section title="columns, marks, colors and a failed request">
        <Note>
          Status and size are cells of their own, and each kind of file has a chart color. The
          failed request turns destructive. favicon.svg and beacon last 1 ms and still show.
        </Note>
        <Waterfall
          aria-label="Network requests"
          items={requests}
          getBarLabel={(item, { start, duration }) => {
            const request = requests.find(({ value }) => value === item.value);
            const failed = request && request.status >= 400 ? "Failed, " : "";
            return `${failed}starts at ${start}, takes ${duration}`;
          }}
        >
          <WaterfallHeaderRow>
            <WaterfallColumnHeader>Name</WaterfallColumnHeader>
            <WaterfallColumnHeader>Status</WaterfallColumnHeader>
            <WaterfallColumnHeader align="end">Size</WaterfallColumnHeader>
            <WaterfallColumnHeader aria-label="Timeline">
              <WaterfallAxis maxTicks={5} />
              <WaterfallMark time={290}>First paint</WaterfallMark>
              <WaterfallMark time={620}>DOMContentLoaded</WaterfallMark>
            </WaterfallColumnHeader>
          </WaterfallHeaderRow>
          {requests.map((request) => (
            <WaterfallRow
              key={request.value}
              value={request.value}
              invalid={request.status >= 400}
              title={request.label}
            >
              <WaterfallRowHeader>{request.label}</WaterfallRowHeader>
              <WaterfallCell>{request.status}</WaterfallCell>
              <WaterfallCell align="end">{request.size}</WaterfallCell>
              <WaterfallBar variant={request.kind} />
            </WaterfallRow>
          ))}
        </Waterfall>
      </Section>

      <Section title="nested, controlled and with a controller">
        <Note>
          The expanded spans and the selection are controlled, only the rows that show are rendered,
          and times read as narrow milliseconds. The buttons use a controller.
        </Note>
        <Trace />
      </Section>

      <Section title="zoom and pan">
        <Note>
          The range sets the stretch of time the axis shows. The bars, ticks and mark follow, and a
          span or mark outside it isn't drawn.
        </Note>
        <Zoom />
      </Section>

      <Section title="sticky header, custom ticks and format">
        <Note>
          With a limited height the header stays in view while the rows scroll. Times read as
          minutes and seconds.
        </Note>
        <Waterfall
          aria-label="Build"
          items={build}
          defaultExpanded={["job-1", "job-2", "job-3"]}
          format={clock}
          className="max-h-72"
        >
          <WaterfallHeaderRow>
            <WaterfallColumnHeader>Job</WaterfallColumnHeader>
            <WaterfallColumnHeader aria-label="Timeline">
              <WaterfallAxis>
                {({ ticks }) =>
                  ticks.map((tick) => (
                    <WaterfallTick key={tick.time} time={tick.time}>
                      +{tick.label}
                    </WaterfallTick>
                  ))
                }
              </WaterfallAxis>
              <WaterfallMark time={72000}>Cache warm</WaterfallMark>
            </WaterfallColumnHeader>
          </WaterfallHeaderRow>
          <Rows items={flatten(build)} />
        </Waterfall>
      </Section>

      <Section title="right to left">
        <div dir="rtl">
          <Waterfall
            aria-label="Right to left"
            items={trace}
            defaultExpanded={["checkout", "payment"]}
          >
            <WaterfallHeaderRow>
              <WaterfallColumnHeader>Span</WaterfallColumnHeader>
              <WaterfallColumnHeader aria-label="Timeline">
                <WaterfallAxis />
                <WaterfallMark time={80}>Signed in</WaterfallMark>
                <WaterfallMark time={870}>Charged</WaterfallMark>
              </WaterfallColumnHeader>
            </WaterfallHeaderRow>
            <Rows items={flatten(trace)} />
          </Waterfall>
        </div>
      </Section>
    </section>
  );
}
