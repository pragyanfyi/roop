import { Autocomplete, AutocompleteContent, AutocompleteInput, Field, FieldLabel } from "@roop/ui";

const fruits = ["Apple", "Apricot", "Banana", "Blueberry", "Cherry", "Grape", "Mango", "Orange"];

export default function AutocompleteDemo() {
  return (
    <Field className="w-full max-w-xs">
      <FieldLabel>Favorite fruit</FieldLabel>
      <Autocomplete items={fruits}>
        <AutocompleteInput placeholder="Type “ap”" />
        <AutocompleteContent />
      </Autocomplete>
    </Field>
  );
}
