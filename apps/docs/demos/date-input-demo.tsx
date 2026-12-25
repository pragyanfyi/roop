import { DateInput, Field, FieldDescription, FieldLabel } from "@roop/ui";

export default function DateInputDemo() {
  return (
    <Field name="birthday" className="w-full max-w-3xs">
      <FieldLabel>Birthday</FieldLabel>
      <DateInput />
      <FieldDescription>We send a card on the day.</FieldDescription>
    </Field>
  );
}
