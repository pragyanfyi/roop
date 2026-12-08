import { Button, DateInput, Field, FieldDescription, FieldError, FieldLabel } from "@roop/ui";
import { useState } from "react";

export function DateInputDemo() {
  return (
    <>
      <section className="flex max-w-sm flex-col gap-10">
        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">default</h2>
          <DateInput aria-label="Start date" />
          <DateInput aria-label="Due date" defaultValue="2026-11-02" />
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">field</h2>
          <Field>
            <FieldLabel>Birthday</FieldLabel>
            <DateInput name="birthday" />
            <FieldDescription>We send a card on the day.</FieldDescription>
          </Field>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">date and time</h2>
          <Field>
            <FieldLabel>Departure</FieldLabel>
            <DateInput granularity="minute" defaultValue="2026-11-02T14:30" />
          </Field>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">min, max and unavailable</h2>
          <Field>
            <FieldLabel>Check-in</FieldLabel>
            <DateInput min="2026-01-01" max="2026-12-31" defaultValue="2026-06-15" />
            <FieldDescription>Any day in 2026. Out of range turns it invalid.</FieldDescription>
          </Field>
          <Field>
            <FieldLabel>Delivery date</FieldLabel>
            <DateInput defaultValue="2026-11-01" unavailable={{ weekday: [0, 6] }} />
            <FieldDescription>We deliver Monday to Friday.</FieldDescription>
          </Field>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">locale</h2>
          <Field>
            <FieldLabel>Date (en-GB)</FieldLabel>
            <DateInput locale="en-GB" defaultValue="2026-11-02" />
          </Field>
          <Field>
            <FieldLabel>Datum (de-DE)</FieldLabel>
            <DateInput locale="de-DE" defaultValue="2026-11-02" />
          </Field>
          <Field>
            <FieldLabel>日付 (ja-JP)</FieldLabel>
            <DateInput locale="ja-JP" defaultValue="2026-11-02" />
          </Field>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">in a form</h2>
          <DateForm />
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">
            invalid, disabled, read-only
          </h2>
          <Field invalid>
            <FieldLabel>Start date</FieldLabel>
            <DateInput defaultValue="2024-03-01" />
            <FieldError>The start date can't be in the past.</FieldError>
          </Field>
          <Field disabled>
            <FieldLabel>Renewal date</FieldLabel>
            <DateInput defaultValue="2026-11-02" />
            <FieldDescription>Set by your plan.</FieldDescription>
          </Field>
          <Field>
            <FieldLabel>Signed on</FieldLabel>
            <DateInput defaultValue="2026-11-02" readOnly />
          </Field>
        </div>
      </section>
    </>
  );
}

function DateForm() {
  const [value, setValue] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<string>();
  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(String(new FormData(event.currentTarget).get("trip-date")));
      }}
    >
      <Field>
        <FieldLabel>Trip date</FieldLabel>
        <DateInput name="trip-date" required value={value} onValueChange={setValue} />
        <FieldDescription>{value ? `Value: ${value}` : "No date yet."}</FieldDescription>
      </Field>
      <div className="flex items-center gap-3">
        <Button type="submit">Book</Button>
        <Button type="button" variant="outline" onClick={() => setValue(null)}>
          Clear
        </Button>
        <output className="text-sm text-muted-foreground">
          {submitted && `Submitted: ${submitted}`}
        </output>
      </div>
    </form>
  );
}
