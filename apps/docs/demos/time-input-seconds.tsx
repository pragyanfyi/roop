import { Field, FieldLabel, TimeInput } from "@roop/ui";

export default function TimeInputSeconds() {
  return (
    <Field name="starts-at" className="w-fit">
      <FieldLabel>Recording starts at</FieldLabel>
      <TimeInput granularity="second" hourCycle={24} defaultValue="09:04:37" />
    </Field>
  );
}
