import { Autocomplete, AutocompleteContent, AutocompleteInput, Field, FieldLabel } from "@roop/ui";

const tags = [
  {
    type: "group" as const,
    label: "Type",
    items: [
      { value: "bug", label: "bug", keywords: ["defect", "broken"] },
      { value: "feature", label: "feature", keywords: ["idea", "request"] },
    ],
  },
  { type: "separator" as const },
  {
    type: "group" as const,
    label: "Area",
    items: [
      { value: "accessibility", label: "accessibility", keywords: ["a11y"] },
      { value: "performance", label: "performance", keywords: ["slow", "speed"] },
    ],
  },
];

export default function AutocompleteGroups() {
  return (
    <Field className="w-full max-w-xs">
      <FieldLabel>Tag</FieldLabel>
      <Autocomplete items={tags} openOnFocus>
        <AutocompleteInput placeholder="Type “slow”" />
        <AutocompleteContent />
      </Autocomplete>
    </Field>
  );
}
