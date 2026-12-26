"use client";

import {
  createLocalStorage,
  createPreference,
  Field,
  FieldLabel,
  Preferences,
  SegmentedControl,
  SegmentedControlItem,
  usePreference,
} from "@roop/ui";

// Made once, outside any component, so every component can read or change it.
const density = createPreference({
  values: ["comfortable", "compact"],
  defaultValue: "comfortable",
  attribute: "data-density",
  storage: createLocalStorage("docs-demo-density"),
});

const files = [
  { name: "Q3 roadmap.pdf", size: "2.4 MB" },
  { name: "Launch checklist.md", size: "12 KB" },
  { name: "Brand assets.zip", size: "18 MB" },
];

function DensityChoice() {
  const { value } = usePreference(density);
  return (
    <Field>
      <FieldLabel>Density</FieldLabel>
      <SegmentedControl
        size="sm"
        value={value}
        onValueChange={(next, details) => next && density.set(next, details)}
      >
        <SegmentedControlItem value="comfortable">Comfortable</SegmentedControlItem>
        <SegmentedControlItem value="compact">Compact</SegmentedControlItem>
      </SegmentedControl>
    </Field>
  );
}

export default function PreferencesDemo() {
  return (
    <Preferences preferences={[density]}>
      <div className="flex w-full max-w-xs flex-col gap-4">
        <DensityChoice />
        {/* Styled by the attribute alone, so it's right from the first paint. */}
        <ul aria-label="Files" className="rounded-lg border text-sm">
          {files.map((file) => (
            <li
              key={file.name}
              className="flex justify-between gap-4 border-b px-4 py-3 last:border-b-0 in-data-[density=compact]:py-1"
            >
              <span className="truncate">{file.name}</span>
              <span className="text-muted-foreground">{file.size}</span>
            </li>
          ))}
        </ul>
      </div>
    </Preferences>
  );
}
