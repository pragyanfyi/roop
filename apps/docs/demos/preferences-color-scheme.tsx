"use client";

import {
  type ColorSchemeValue,
  createColorScheme,
  createLocalStorage,
  Field,
  FieldDescription,
  FieldLabel,
  Preferences,
  SegmentedControl,
  SegmentedControlItem,
  usePreference,
} from "@roop/ui";

// Not `global`, so it changes only the panel around it.
const panelScheme = createColorScheme({
  defaultValue: "dark",
  storage: createLocalStorage("docs-demo-panel-color-scheme"),
});

function SchemeChoice() {
  const { value, resolved } = usePreference(panelScheme);
  return (
    <Field>
      <FieldLabel>Editor theme</FieldLabel>
      <SegmentedControl<ColorSchemeValue>
        size="sm"
        value={value}
        onValueChange={(next, details) => next && panelScheme.set(next, details)}
      >
        <SegmentedControlItem value="light">Light</SegmentedControlItem>
        <SegmentedControlItem value="dark">Dark</SegmentedControlItem>
        <SegmentedControlItem value="system">System</SegmentedControlItem>
      </SegmentedControl>
      <FieldDescription>Showing {resolved}.</FieldDescription>
    </Field>
  );
}

export default function PreferencesColorScheme() {
  return (
    <Preferences preferences={[panelScheme]}>
      <div className="w-full max-w-xs rounded-xl border bg-background p-4 text-foreground">
        <SchemeChoice />
      </div>
    </Preferences>
  );
}
