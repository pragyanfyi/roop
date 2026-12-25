import { Field, FieldLabel, TimeInput } from "@roop/ui";

export default function TimeInputClock() {
  return (
    <div className="flex flex-wrap gap-6">
      <Field className="w-fit">
        <FieldLabel>12-hour</FieldLabel>
        <TimeInput hourCycle={12} defaultValue="17:45" />
      </Field>
      <Field className="w-fit">
        <FieldLabel>24-hour</FieldLabel>
        <TimeInput hourCycle={24} defaultValue="17:45" />
      </Field>
    </div>
  );
}
