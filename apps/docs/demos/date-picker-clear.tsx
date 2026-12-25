import {
  DatePicker,
  DatePickerClear,
  DatePickerContent,
  DatePickerGroup,
  DatePickerHint,
  DatePickerInput,
  DatePickerTrigger,
  Field,
  FieldLabel,
} from "@roop/ui";

export default function DatePickerClearDemo() {
  return (
    <Field name="birthday" className="w-full max-w-3xs">
      <FieldLabel>Birthday</FieldLabel>
      <DatePicker defaultValue="1990-05-24">
        <DatePickerGroup>
          <DatePickerInput />
          <DatePickerClear />
          <DatePickerTrigger />
        </DatePickerGroup>
        <DatePickerHint />
        <DatePickerContent />
      </DatePicker>
    </Field>
  );
}
