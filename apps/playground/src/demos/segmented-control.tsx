import {
  Button,
  createSegmentedControlController,
  Field,
  FieldDescription,
  FieldLabel,
  SegmentedControl,
  SegmentedControlIndicator,
  SegmentedControlItem,
} from "@roop/ui";
import { type ReactNode, useState } from "react";

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const icons = {
  sun: (
    <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
  ),
  moon: <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z" />,
  monitor: (
    <path d="M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM8 21h8M12 17v4" />
  ),
  list: <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />,
  grid: <path d="M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z" />,
};

const themes = [
  { value: "light", label: "Light", icon: icons.sun },
  { value: "dark", label: "Dark", icon: icons.moon },
  { value: "system", label: "System", icon: icons.monitor },
] as const;

const managers = ["pnpm", "npm", "yarn", "bun"] as const;
type Manager = (typeof managers)[number];

const install: Record<Manager, string> = {
  pnpm: "pnpm dlx shadcn@latest add https://roop.dev/r/segmented-control.json",
  npm: "npx shadcn@latest add https://roop.dev/r/segmented-control.json",
  yarn: "yarn dlx shadcn@latest add https://roop.dev/r/segmented-control.json",
  bun: "bunx --bun shadcn@latest add https://roop.dev/r/segmented-control.json",
};

const sizes = ["sm", "md", "lg"] as const;

// One controller per mounted control, so a button elsewhere can check an item.
const rangeController = createSegmentedControlController();

export function SegmentedControlDemo() {
  const [manager, setManager] = useState<Manager>("pnpm");
  const [range, setRange] = useState<string | null>("week");
  const [reason, setReason] = useState("none yet");
  const [submitted, setSubmitted] = useState("nothing yet");
  return (
    <section className="flex max-w-xl flex-col gap-10">
      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">theme switcher</h2>
        <div className="flex flex-wrap items-center gap-3">
          <SegmentedControl aria-label="Theme" defaultValue="system">
            <SegmentedControlIndicator />
            {themes.map((theme) => (
              <SegmentedControlItem key={theme.value} value={theme.value}>
                <Icon>{theme.icon}</Icon>
                {theme.label}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
          <SegmentedControl aria-label="Theme" size="sm" defaultValue="system">
            <SegmentedControlIndicator />
            {themes.map((theme) => (
              <SegmentedControlItem key={theme.value} value={theme.value} aria-label={theme.label}>
                <Icon>{theme.icon}</Icon>
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">package manager picker</h2>
        <div className="flex flex-col gap-0 overflow-hidden rounded-lg border">
          <div className="flex items-center border-b bg-muted/50 px-2 py-1.5">
            <SegmentedControl
              aria-label="Package manager"
              size="sm"
              value={manager}
              onValueChange={(next) => next && setManager(next)}
            >
              <SegmentedControlIndicator />
              {managers.map((name) => (
                <SegmentedControlItem key={name} value={name}>
                  {name}
                </SegmentedControlItem>
              ))}
            </SegmentedControl>
          </div>
          <pre className="overflow-x-auto p-3 font-mono text-sm">
            <code>{install[manager]}</code>
          </pre>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">sizes, icon only</h2>
        {sizes.map((size) => (
          <div key={size} className="flex flex-wrap items-center gap-3">
            <SegmentedControl aria-label="View" size={size} defaultValue="list">
              <SegmentedControlIndicator />
              <SegmentedControlItem value="list">List</SegmentedControlItem>
              <SegmentedControlItem value="grid">Grid</SegmentedControlItem>
            </SegmentedControl>
            <SegmentedControl aria-label="View" size={size} defaultValue="grid">
              <SegmentedControlIndicator />
              <SegmentedControlItem value="list" aria-label="List">
                <Icon>{icons.list}</Icon>
              </SegmentedControlItem>
              <SegmentedControlItem value="grid" aria-label="Grid">
                <Icon>{icons.grid}</Icon>
              </SegmentedControlItem>
            </SegmentedControl>
            <Button size={size} variant="outline">
              Button {size}
            </Button>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">vertical and follow hover</h2>
        <div className="flex flex-wrap items-start gap-6">
          <SegmentedControl aria-label="Position" orientation="vertical" defaultValue="top">
            <SegmentedControlIndicator />
            <SegmentedControlItem value="top">Top</SegmentedControlItem>
            <SegmentedControlItem value="middle">Middle</SegmentedControlItem>
            <SegmentedControlItem value="bottom">Bottom</SegmentedControlItem>
          </SegmentedControl>
          <SegmentedControl aria-label="Section" defaultValue="overview">
            <SegmentedControlIndicator followHover />
            <SegmentedControlItem value="overview">Overview</SegmentedControlItem>
            <SegmentedControlItem value="activity">Activity</SegmentedControlItem>
            <SegmentedControlItem value="settings">Settings</SegmentedControlItem>
          </SegmentedControl>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">disabled and read-only</h2>
        <div className="flex flex-wrap items-center gap-3">
          <SegmentedControl aria-label="Theme" defaultValue="light" disabled>
            <SegmentedControlIndicator />
            <SegmentedControlItem value="light">Light</SegmentedControlItem>
            <SegmentedControlItem value="dark">Dark</SegmentedControlItem>
          </SegmentedControl>
          <SegmentedControl aria-label="Billing period" defaultValue="monthly">
            <SegmentedControlIndicator />
            <SegmentedControlItem value="monthly">Monthly</SegmentedControlItem>
            <SegmentedControlItem value="yearly">Yearly</SegmentedControlItem>
            <SegmentedControlItem value="lifetime" disabled>
              Lifetime
            </SegmentedControlItem>
          </SegmentedControl>
          <SegmentedControl aria-label="Plan" defaultValue="pro" readOnly>
            <SegmentedControlIndicator />
            <SegmentedControlItem value="free">Free</SegmentedControlItem>
            <SegmentedControlItem value="pro">Pro</SegmentedControlItem>
          </SegmentedControl>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">controlled and controller</h2>
        <div className="flex flex-wrap items-center gap-3">
          <SegmentedControl
            aria-label="Range"
            value={range}
            controller={rangeController}
            onValueChange={(next, details) => {
              setRange(next);
              setReason(details.reason);
            }}
          >
            <SegmentedControlIndicator />
            <SegmentedControlItem value="day">Day</SegmentedControlItem>
            <SegmentedControlItem value="week">Week</SegmentedControlItem>
            <SegmentedControlItem value="month">Month</SegmentedControlItem>
          </SegmentedControl>
          <Button variant="ghost" onClick={() => rangeController.setValue("month")}>
            Show month
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">
          Showing {range ?? "nothing"}, last change: {reason}
        </p>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">in a field and a form</h2>
        <form
          className="flex flex-col gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            const data = new FormData(event.currentTarget);
            setSubmitted(`${data.get("appearance")}, ${data.get("density")}`);
          }}
        >
          <Field name="appearance">
            <FieldLabel>Appearance</FieldLabel>
            <SegmentedControl defaultValue="light">
              <SegmentedControlIndicator />
              <SegmentedControlItem value="light">Light</SegmentedControlItem>
              <SegmentedControlItem value="dark">Dark</SegmentedControlItem>
            </SegmentedControl>
          </Field>
          <Field name="density" invalid>
            <FieldLabel>Density</FieldLabel>
            <SegmentedControl defaultValue="comfortable">
              <SegmentedControlIndicator />
              <SegmentedControlItem value="comfortable">Comfortable</SegmentedControlItem>
              <SegmentedControlItem value="compact">Compact</SegmentedControlItem>
            </SegmentedControl>
            <FieldDescription>An invalid field rings the track.</FieldDescription>
          </Field>
          <div className="flex gap-2">
            <Button type="submit">Save</Button>
            <Button type="reset" variant="outline">
              Reset
            </Button>
          </div>
        </form>
        <p className="text-sm text-muted-foreground">Submitted: {submitted}</p>
      </div>
    </section>
  );
}
