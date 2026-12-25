import {
  Field,
  FieldLabel,
  Select,
  SelectContent,
  SelectEmpty,
  SelectInput,
  SelectList,
  SelectTrigger,
} from "@roop/ui";

const countries = ["Brazil", "France", "Germany", "India", "Japan", "Kenya", "Mexico", "Norway"];

export default function SelectSearch() {
  return (
    <Field className="w-full max-w-3xs">
      <FieldLabel>Country</FieldLabel>
      <Select items={countries} placeholder="Pick a country">
        <SelectTrigger />
        <SelectContent>
          <SelectInput aria-label="Search countries" placeholder="Search" />
          <SelectEmpty>No countries found.</SelectEmpty>
          <SelectList />
        </SelectContent>
      </Select>
    </Field>
  );
}
