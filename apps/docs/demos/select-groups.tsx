import {
  Field,
  FieldLabel,
  Select,
  SelectContent,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectSeparator,
  SelectTrigger,
} from "@roop/ui";

export default function SelectGroups() {
  return (
    <Field className="w-full max-w-3xs">
      <FieldLabel>Plan</FieldLabel>
      <Select placeholder="Pick a plan">
        <SelectTrigger />
        <SelectContent>
          <SelectItem value="free">Free</SelectItem>
          <SelectItem value="pro">Pro</SelectItem>
          <SelectSeparator />
          <SelectGroup>
            <SelectGroupLabel>Contact sales</SelectGroupLabel>
            <SelectItem value="enterprise">Enterprise</SelectItem>
            <SelectItem value="education" disabled>
              Education
            </SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </Field>
  );
}
