import {
  DatePicker,
  DatePickerCalendar,
  DatePickerClear,
  DatePickerContent,
  DatePickerGroup,
  DatePickerHint,
  DatePickerInput,
  DatePickerPreset,
  DatePickerSeparator,
  DatePickerTrigger,
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  Separator,
} from "@roop/ui";

// The presets hold fixed dates so the demo reads the same every day. An app works out relative
// dates, like "Next Monday", itself.
const presets = [
  { label: "Today", value: "2026-10-16" },
  { label: "Tomorrow", value: "2026-10-17" },
  { label: "Next Monday", value: "2026-10-19" },
  { label: "In two weeks", value: "2026-10-30" },
] as const;

export function DatePickerDemo() {
  return (
    <section className="flex max-w-sm flex-col gap-10">
      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">default</h2>
        <Field>
          <FieldLabel>Due date</FieldLabel>
          <DatePicker defaultValue="2026-10-16" />
        </Field>
        <Field>
          <FieldLabel>Follow-up</FieldLabel>
          <DatePicker />
          <FieldDescription>Type a date or pick one from the calendar.</FieldDescription>
        </Field>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">hint and clear button</h2>
        <Field>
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
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">range, two months</h2>
        <Field>
          <FieldLabel>Trip</FieldLabel>
          <DatePicker mode="range" months={2} defaultValue={["2026-10-12", "2026-10-18"]} />
          <FieldDescription>Pick the first night, then the last.</FieldDescription>
        </Field>
        <Field>
          <FieldLabel>Stay</FieldLabel>
          <DatePicker mode="range" minDays={2} maxDays={14}>
            <DatePickerGroup>
              <DatePickerInput aria-label="Check-in" />
              <DatePickerSeparator />
              <DatePickerInput end aria-label="Check-out" />
              <DatePickerClear />
              <DatePickerTrigger />
            </DatePickerGroup>
            <DatePickerContent />
          </DatePicker>
          <FieldDescription>Between 2 and 14 days.</FieldDescription>
        </Field>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">presets</h2>
        <Field>
          <FieldLabel>Remind me</FieldLabel>
          <DatePicker today="2026-10-16">
            <DatePickerGroup>
              <DatePickerInput />
              <DatePickerTrigger />
            </DatePickerGroup>
            <DatePickerContent>
              <div className="flex w-32 flex-col gap-1">
                {presets.map((preset) => (
                  <DatePickerPreset key={preset.value} value={preset.value}>
                    {preset.label}
                  </DatePickerPreset>
                ))}
              </div>
              <Separator orientation="vertical" />
              <DatePickerCalendar />
            </DatePickerContent>
          </DatePicker>
        </Field>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">min, max and unavailable days</h2>
        <Field>
          <FieldLabel>Delivery</FieldLabel>
          <DatePicker
            today="2026-10-16"
            defaultMonth="2026-10"
            min="2026-10-19"
            max="2026-11-13"
            unavailable={[{ weekday: [0, 6] }, "2026-10-26"]}
          />
          <FieldDescription>Weekdays from October 19, except October 26.</FieldDescription>
        </Field>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">locale</h2>
        <Field>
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
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">invalid, disabled, read-only</h2>
        <Field invalid>
          <FieldLabel>Start date</FieldLabel>
          <DatePicker defaultValue="2026-10-02" />
          <FieldError>The start date has passed.</FieldError>
        </Field>
        <Field disabled>
          <FieldLabel>Renewal</FieldLabel>
          <DatePicker defaultValue="2027-01-01" />
          <FieldDescription>Set by your plan.</FieldDescription>
        </Field>
        <Field>
          <FieldLabel>Joined</FieldLabel>
          <DatePicker defaultValue="2024-03-11" readOnly />
        </Field>
      </div>
    </section>
  );
}
