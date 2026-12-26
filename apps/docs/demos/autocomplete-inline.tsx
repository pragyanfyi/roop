import { Autocomplete, AutocompleteContent, AutocompleteInput, Field, FieldLabel } from "@roop/ui";

const countries = ["Portugal", "Poland", "Peru", "Philippines", "Panama"];

export default function AutocompleteInline() {
  return (
    <Field className="w-full max-w-xs">
      <FieldLabel>Country</FieldLabel>
      <Autocomplete items={countries} inlineComplete>
        <AutocompleteInput placeholder="Type “po”" />
        <AutocompleteContent />
      </Autocomplete>
    </Field>
  );
}
