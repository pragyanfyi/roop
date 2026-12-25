import {
  DatePicker,
  DatePickerContent,
  DatePickerGroup,
  DatePickerHint,
  DatePickerInput,
  DatePickerTrigger,
  Field,
  FieldLabel,
} from "@roop/ui";

export default function DatePickerLocale() {
  return (
    <Field name="termin" className="w-full max-w-3xs">
      <FieldLabel>Termin</FieldLabel>
      <DatePicker locale="de-DE" defaultValue="2026-10-16">
        <DatePickerGroup>
          <DatePickerInput />
          <DatePickerTrigger aria-label="Datum wählen" />
        </DatePickerGroup>
        <DatePickerHint />
        <DatePickerContent aria-label="Datum wählen" />
      </DatePicker>
    </Field>
  );
}
