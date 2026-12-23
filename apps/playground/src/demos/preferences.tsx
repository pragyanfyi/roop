import {
  Button,
  type ColorSchemeValue,
  createColorScheme,
  createCookieStorage,
  createLocalStorage,
  createPreference,
  createSessionStorage,
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  type Preference,
  Preferences,
  SegmentedControl,
  SegmentedControlIndicator,
  SegmentedControlItem,
  Select,
  Switch,
  usePreference,
} from "@roop/ui";
import { type ReactNode, useState } from "react";
import { colorScheme } from "../color-scheme";

// Preferences live outside components, so any component can read or change them.

// For the whole page: these go on <html>.
const density = createPreference({
  values: ["comfortable", "compact"],
  defaultValue: "comfortable",
  attribute: "data-density",
  global: true,
  storage: createLocalStorage("roop-demo-density"),
});
const details = createPreference({
  values: ["shown", "hidden"],
  defaultValue: "shown",
  attribute: "data-details",
  global: true,
  storage: createLocalStorage("roop-demo-details"),
});

// For one part of the page: these go on the Preferences element around it.
const panelScheme = createColorScheme({
  defaultValue: "dark",
  storage: createLocalStorage("roop-demo-panel-color-scheme"),
});
const view = createPreference({
  values: ["list", "grid"],
  defaultValue: "list",
  attribute: "data-view",
  storage: createLocalStorage("roop-demo-view"),
});

// Kept in other places than localStorage.
const textSize = createPreference({
  values: ["small", "medium", "large"],
  defaultValue: "medium",
  attribute: "data-text-size",
  storage: createSessionStorage("roop-demo-text-size"),
});
const align = createPreference({
  values: ["start", "center", "end"],
  defaultValue: "start",
  attribute: "data-align",
  storage: createCookieStorage("roop-demo-align"),
});

const files = [
  { name: "Q3 roadmap.pdf", detail: "2.4 MB" },
  { name: "Launch checklist.md", detail: "12 KB" },
  { name: "Offsite photos", detail: "24 items" },
  { name: "Brand assets.zip", detail: "18 MB" },
];

const schemes: { value: ColorSchemeValue; label: string }[] = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
];

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-sm font-medium text-muted-foreground">{title}</h2>
      {children}
    </div>
  );
}

function Note({ children }: { children: ReactNode }) {
  return <p className="text-sm text-muted-foreground">{children}</p>;
}

// A SegmentedControl bound to a preference. It passes on why the value changed, so the
// preference's `onValueChange` hears the same reason and event. If the preference refuses the
// change, the control cancels it too.
function Choice<Value extends string>({
  preference,
  options,
}: {
  preference: Pick<Preference<Value>, "get" | "set" | "subscribe" | "initialState">;
  options: readonly { value: Value; label: string }[];
}) {
  const { value } = usePreference(preference);
  return (
    <SegmentedControl<Value>
      size="sm"
      value={value}
      onValueChange={(next, details) => {
        if (!next || !preference.set(next, details)) details.cancel();
      }}
    >
      <SegmentedControlIndicator />
      {options.map((option) => (
        <SegmentedControlItem key={option.value} value={option.value}>
          {option.label}
        </SegmentedControlItem>
      ))}
    </SegmentedControl>
  );
}

// Reads no preference: its classes style by the attributes around it, so it's right from the
// first paint and never renders again when one changes.
function Files() {
  return (
    <ul
      aria-label="Files"
      className="grid overflow-hidden rounded-lg border bg-card text-sm text-card-foreground in-data-[view=grid]:grid-cols-2"
    >
      {files.map((file) => (
        <li
          key={file.name}
          className="flex min-w-0 flex-wrap justify-between gap-x-4 border-b px-4 py-3 last:border-b-0 in-data-[density=compact]:py-1 in-data-[view=grid]:flex-col in-data-[view=grid]:flex-nowrap in-data-[view=grid]:border-b-0"
        >
          <span className="truncate">{file.name}</span>
          <span className="text-muted-foreground in-data-[details=hidden]:hidden">
            {file.detail}
          </span>
        </li>
      ))}
    </ul>
  );
}

function PageSettings() {
  const { value, system, resolved } = usePreference(colorScheme);
  const { value: detailsValue } = usePreference(details);
  return (
    <FieldGroup>
      <Field>
        <FieldLabel>Color scheme</FieldLabel>
        <Choice preference={colorScheme} options={schemes} />
        <FieldDescription>
          Choice: {value}. Device: {system}. Showing: {resolved}. This is the same preference as
          Mode in the header.
        </FieldDescription>
      </Field>
      <Field>
        <FieldLabel>Density</FieldLabel>
        <Choice
          preference={density}
          options={[
            { value: "comfortable", label: "Comfortable" },
            { value: "compact", label: "Compact" },
          ]}
        />
      </Field>
      <Field orientation="horizontal">
        <Switch
          checked={detailsValue === "shown"}
          onCheckedChange={(checked, { reason, event }) =>
            details.set(checked ? "shown" : "hidden", { reason, event })
          }
        />
        <FieldLabel>Show file details</FieldLabel>
        <FieldDescription>Sizes and item counts next to each name.</FieldDescription>
      </Field>
    </FieldGroup>
  );
}

function PanelSettings() {
  const { value: viewValue } = usePreference(view);
  return (
    <FieldGroup>
      <Field>
        <FieldLabel>Panel color scheme</FieldLabel>
        <Choice preference={panelScheme} options={schemes} />
      </Field>
      <Field>
        <FieldLabel>View</FieldLabel>
        <Select
          items={[
            { value: "list", label: "List" },
            { value: "grid", label: "Grid" },
          ]}
          value={viewValue}
          onValueChange={(next) => (next === "list" || next === "grid") && view.set(next)}
        />
      </Field>
    </FieldGroup>
  );
}

function StorageSettings() {
  return (
    <FieldGroup>
      <Field>
        <FieldLabel>Text size</FieldLabel>
        <Choice
          preference={textSize}
          options={[
            { value: "small", label: "Small" },
            { value: "medium", label: "Medium" },
            { value: "large", label: "Large" },
          ]}
        />
        <FieldDescription>In sessionStorage, until you close this tab.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel>Alignment</FieldLabel>
        <Choice
          preference={align}
          options={[
            { value: "start", label: "Start" },
            { value: "center", label: "Center" },
            { value: "end", label: "End" },
          ]}
        />
        <FieldDescription>In a cookie, which a server can read.</FieldDescription>
      </Field>
    </FieldGroup>
  );
}

function reset<Value extends string>(preference: Pick<Preference<Value>, "set" | "defaultValue">) {
  preference.set(preference.defaultValue);
}

// `onValueChange` runs before a change, and can cancel it.
function CancelSection() {
  const [message, setMessage] = useState("Nothing changed yet.");
  const [plan] = useState(() =>
    createPreference({
      values: ["personal", "team", "everyone"],
      defaultValue: "personal",
      attribute: "data-sharing",
      onValueChange: (value, details) => {
        if (value === "everyone") details.cancel();
        setMessage(
          value === "everyone"
            ? "Sharing with everyone is off for your organization."
            : `Now ${value}, by ${details.reason}.`,
        );
      },
    }),
  );
  return (
    <Preferences preferences={[plan]}>
      <Field>
        <FieldLabel>Share new files with</FieldLabel>
        <Choice
          preference={plan}
          options={[
            { value: "personal", label: "Only me" },
            { value: "team", label: "Team" },
            { value: "everyone", label: "Everyone" },
          ]}
        />
        <FieldDescription>
          <output>{message}</output>
        </FieldDescription>
      </Field>
    </Preferences>
  );
}

export function PreferencesDemo() {
  return (
    <section className="flex max-w-xl flex-col gap-10">
      <Section title="whole page (global)">
        <Preferences preferences={[density, details]} />
        <PageSettings />
        <Files />
        <Note>
          Reload the page, or open it in another tab. Your choices are saved on this device and
          every tab follows them.
        </Note>
      </Section>

      <Section title="one part of the page (scoped)">
        <Preferences preferences={[panelScheme, view]}>
          <div className="flex flex-col gap-6 rounded-xl border bg-background p-4 text-foreground">
            <PanelSettings />
            <Files />
          </div>
        </Preferences>
        <Note>
          The view here doesn't touch the list above. A scoped color scheme can make its part dark
          on a light page, but not light on a dark one.
        </Note>
      </Section>

      <Section title="session storage and cookies">
        <Preferences preferences={[textSize, align]}>
          <StorageSettings />
          <p className="rounded-lg border p-4 text-start text-base in-data-[align=center]:text-center in-data-[align=end]:text-end in-data-[text-size=large]:text-lg in-data-[text-size=small]:text-sm">
            The quick brown fox jumps over the lazy dog.
          </p>
        </Preferences>
      </Section>

      <Section title="canceling a change">
        <CancelSection />
      </Section>

      <Section title="reset">
        <Button
          variant="outline"
          className="w-fit"
          onClick={() => {
            for (const reset of [density, details, panelScheme, view, textSize, align])
              (reset as Preference).set(reset.defaultValue);
          }}
        >
          Reset to defaults
        </Button>
        <Note>Puts everything on this page back, except your color scheme.</Note>
      </Section>
    </section>
  );
}
