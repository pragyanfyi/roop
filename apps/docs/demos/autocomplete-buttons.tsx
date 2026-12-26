import {
  Autocomplete,
  AutocompleteClear,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteInputGroup,
  AutocompleteList,
  AutocompleteTrigger,
  Field,
  FieldLabel,
} from "@roop/ui";

const jobs = ["Designer", "Developer", "Editor", "Engineer", "Manager", "Researcher", "Writer"];

export default function AutocompleteButtons() {
  return (
    <Field className="w-full max-w-xs">
      <FieldLabel>Job title</FieldLabel>
      <Autocomplete items={jobs} defaultValue="Designer">
        <AutocompleteInputGroup>
          <AutocompleteInput />
          <AutocompleteClear />
          <AutocompleteTrigger aria-label="Show job titles" />
        </AutocompleteInputGroup>
        <AutocompleteContent>
          <AutocompleteEmpty>No suggestions. Your title is fine as it is.</AutocompleteEmpty>
          <AutocompleteList />
        </AutocompleteContent>
      </Autocomplete>
    </Field>
  );
}
