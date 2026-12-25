import {
  Combobox,
  ComboboxClear,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxInputGroup,
  ComboboxItem,
  ComboboxItemText,
  ComboboxList,
  ComboboxTrigger,
  Field,
  FieldDescription,
  FieldLabel,
} from "@roop/ui";

const countries = [
  { value: "at", label: "Austria", keywords: ["Österreich"] },
  { value: "fi", label: "Finland", keywords: ["Suomi"] },
  { value: "de", label: "Germany", keywords: ["Deutschland"] },
  { value: "jp", label: "Japan", keywords: ["Nippon", "日本"] },
  { value: "es", label: "Spain", keywords: ["España"] },
];

export default function ComboboxKeywords() {
  return (
    <Field name="country" className="w-full max-w-xs">
      <FieldLabel>Country</FieldLabel>
      <Combobox autoHighlight>
        <ComboboxInputGroup>
          <ComboboxInput placeholder="Search countries" />
          <ComboboxClear />
          <ComboboxTrigger aria-label="Show countries" />
        </ComboboxInputGroup>
        <ComboboxContent>
          <ComboboxEmpty>No countries found.</ComboboxEmpty>
          <ComboboxList>
            {countries.map((country) => (
              <ComboboxItem
                key={country.value}
                value={country.value}
                label={country.label}
                keywords={country.keywords}
              >
                <ComboboxItemText />
              </ComboboxItem>
            ))}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      <FieldDescription>Try "an", or a local name like "Suomi".</FieldDescription>
    </Field>
  );
}
