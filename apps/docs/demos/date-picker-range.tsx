import {
  DatePicker,
  DatePickerContent,
  DatePickerGroup,
  DatePickerInput,
  DatePickerSeparator,
  DatePickerTrigger,
  Field,
  FieldDescription,
  FieldLabel,
} from "@roop/ui";

export default function DatePickerRange() {
  return (
    <Field className="w-full max-w-xs">
      <FieldLabel>Stay</FieldLabel>
      <DatePicker mode="range" minDays={2} maxDays={14} startName="check-in" endName="check-out">
        <DatePickerGroup>
          <DatePickerInput aria-label="Check-in" />
          <DatePickerSeparator />
          <DatePickerInput end aria-label="Check-out" />
          <DatePickerTrigger />
        </DatePickerGroup>
        <DatePickerContent />
      </DatePicker>
      <FieldDescription>Between 2 and 14 days.</FieldDescription>
    </Field>
  );
}
