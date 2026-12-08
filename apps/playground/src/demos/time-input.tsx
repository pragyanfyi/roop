import { Field, FieldDescription, FieldError, FieldLabel, TimeInput } from "@roop/ui";
import { useState } from "react";

export function TimeInputDemo() {
  const [alarm, setAlarm] = useState<string | null>("07:30");

  return (
    <>
      <section className="flex max-w-sm flex-col gap-10">
        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">default</h2>
          <TimeInput aria-label="Start time" />
          <TimeInput aria-label="Meeting time" defaultValue="14:30" />
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">12 and 24 hour clocks</h2>
          <Field>
            <FieldLabel>Pickup</FieldLabel>
            <TimeInput hourCycle={12} defaultValue="17:45" />
          </Field>
          <Field>
            <FieldLabel>Departure</FieldLabel>
            <TimeInput hourCycle={24} defaultValue="17:45" />
          </Field>
          <Field>
            <FieldLabel>Heure d'arrivée</FieldLabel>
            <TimeInput locale="fr-FR" defaultValue="21:10" />
            <FieldDescription>Follows the locale's clock and separators.</FieldDescription>
          </Field>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">granularity</h2>
          <Field>
            <FieldLabel>Reminder</FieldLabel>
            <TimeInput granularity="hour" defaultValue="09:00" />
          </Field>
          <Field>
            <FieldLabel>Lap time</FieldLabel>
            <TimeInput granularity="second" hourCycle={24} defaultValue="00:04:37" />
          </Field>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">controlled</h2>
          <Field>
            <FieldLabel>Alarm</FieldLabel>
            <TimeInput value={alarm} onValueChange={setAlarm} />
            <FieldDescription>Value: {alarm ?? "none"}</FieldDescription>
          </Field>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">min and max</h2>
          <Field>
            <FieldLabel>Delivery</FieldLabel>
            <TimeInput min="09:00" max="17:00" defaultValue="18:30" />
            <FieldDescription>Between 9 AM and 5 PM. Times outside turn red.</FieldDescription>
          </Field>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">
            invalid, disabled, read-only
          </h2>
          <Field invalid>
            <FieldLabel>Opens at</FieldLabel>
            <TimeInput defaultValue="03:00" />
            <FieldError>Pick a time after 6 AM.</FieldError>
          </Field>
          <Field disabled>
            <FieldLabel>Closes at</FieldLabel>
            <TimeInput defaultValue="22:00" />
            <FieldDescription>Set by the venue.</FieldDescription>
          </Field>
          <Field>
            <FieldLabel>Check-in</FieldLabel>
            <TimeInput defaultValue="15:00" readOnly />
            <FieldDescription>Set by your booking.</FieldDescription>
          </Field>
        </div>
      </section>
    </>
  );
}
