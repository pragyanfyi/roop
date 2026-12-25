"use client";

import {
  DatePicker,
  DatePickerCalendar,
  DatePickerContent,
  DatePickerGroup,
  DatePickerInput,
  DatePickerPreset,
  DatePickerTrigger,
  Field,
  FieldLabel,
  Separator,
} from "@roop/ui";

const presets = [
  { label: "Today", days: 0 },
  { label: "Tomorrow", days: 1 },
  { label: "In a week", days: 7 },
  { label: "In 30 days", days: 30 },
];

// A local date like "2026-10-16". toISOString() would give the day in UTC.
function daysFromToday(days: number) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

export default function DatePickerPresets() {
  return (
    <Field name="reminder" className="w-full max-w-3xs">
      <FieldLabel>Remind me</FieldLabel>
      <DatePicker>
        <DatePickerGroup>
          <DatePickerInput />
          <DatePickerTrigger />
        </DatePickerGroup>
        <DatePickerContent>
          <div className="flex w-28 flex-col gap-1">
            {presets.map((preset) => (
              <DatePickerPreset key={preset.days} value={daysFromToday(preset.days)}>
                {preset.label}
              </DatePickerPreset>
            ))}
          </div>
          <Separator orientation="vertical" />
          <DatePickerCalendar />
        </DatePickerContent>
      </DatePicker>
    </Field>
  );
}
