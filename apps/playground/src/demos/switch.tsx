import {
  Button,
  Checkbox,
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  Label,
  Switch,
} from "@roop/ui";
import { useState } from "react";

const sizes = ["sm", "md", "lg"] as const;

export function SwitchDemo() {
  const [wifi, setWifi] = useState(true);
  const [syncLocked, setSyncLocked] = useState(true);
  const [settings, setSettings] = useState<string>();

  return (
    <>
      <section className="flex max-w-sm flex-col gap-10">
        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">states</h2>
          <div className="flex items-center gap-4">
            <Switch aria-label="Off" />
            <Switch aria-label="On" defaultChecked />
            <Switch aria-label="Invalid" aria-invalid />
            <Switch aria-label="Invalid and on" aria-invalid defaultChecked />
            <Switch aria-label="Disabled" disabled />
            <Switch aria-label="Disabled and on" disabled defaultChecked />
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">sizes</h2>
          <div className="flex items-center gap-4">
            <Switch aria-label="Small" size="sm" />
            <Switch aria-label="Small and on" size="sm" defaultChecked />
            <Switch aria-label="Medium" />
            <Switch aria-label="Medium and on" defaultChecked />
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">with a label</h2>
          <div className="flex items-center gap-2">
            <Switch id="switch-wifi" checked={wifi} onCheckedChange={setWifi} />
            <Label htmlFor="switch-wifi">
              Wi-Fi is {wifi ? "on" : "off"} (htmlFor, controlled)
            </Label>
          </div>
          <Label>
            <Switch defaultChecked />
            Bluetooth (wrapped)
          </Label>
          <Label>
            Airplane mode (label first)
            <Switch />
          </Label>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">settings rows, label first</h2>
          <div className="flex items-center justify-between gap-4">
            <Label htmlFor="switch-lock-sync">Lock sync settings</Label>
            <Switch id="switch-lock-sync" checked={syncLocked} onCheckedChange={setSyncLocked} />
          </div>
          <div className="flex items-center justify-between gap-4">
            <Label htmlFor="switch-sync" disabled={syncLocked}>
              Sync over cellular
            </Label>
            <Switch id="switch-sync" disabled={syncLocked} />
          </div>
          <div className="flex items-center justify-between gap-4">
            <Label htmlFor="switch-sync-photos" disabled={syncLocked}>
              Include photos
            </Label>
            <Checkbox id="switch-sync-photos" disabled={syncLocked} defaultChecked />
          </div>
          <Field orientation="horizontal" disabled={syncLocked}>
            <FieldLabel>Back up over cellular (field)</FieldLabel>
            <Switch />
          </Field>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">in a field</h2>
          <Field orientation="horizontal">
            <Switch />
            <FieldLabel>Email me product updates</FieldLabel>
            <FieldDescription>About once a month. Unsubscribe anytime.</FieldDescription>
          </Field>
          <Field orientation="horizontal">
            <Switch size="sm" />
            <FieldLabel>Compact mode</FieldLabel>
            <FieldDescription>Show more rows on each screen.</FieldDescription>
          </Field>
          <Field orientation="horizontal" invalid>
            <Switch />
            <FieldLabel>I agree to the terms</FieldLabel>
            <FieldError>You need to accept the terms to continue.</FieldError>
          </Field>
          <Field orientation="horizontal" disabled>
            <Switch defaultChecked />
            <FieldLabel>Share usage data</FieldLabel>
            <FieldDescription>Managed by your organization.</FieldDescription>
          </Field>
          <Field>
            <FieldLabel>Two-factor authentication (vertical)</FieldLabel>
            <Switch />
            <FieldDescription>Ask for a code when you sign in.</FieldDescription>
          </Field>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">settings rows</h2>
          <form
            className="flex flex-col gap-4"
            onSubmit={(event) => {
              event.preventDefault();
              const data = new FormData(event.currentTarget);
              const on = ["notifications", "sounds", "badges"].filter((name) => data.has(name));
              setSettings(on.join(", ") || "nothing");
            }}
          >
            <FieldSet>
              <FieldLegend variant="label">Notifications</FieldLegend>
              <FieldGroup>
                <Field orientation="horizontal" name="notifications">
                  <FieldLabel>Allow notifications</FieldLabel>
                  <Switch defaultChecked />
                  <FieldDescription>Alerts, sounds and badges on this device.</FieldDescription>
                </Field>
                <Field orientation="horizontal" name="sounds">
                  <FieldLabel>Sounds</FieldLabel>
                  <Switch />
                </Field>
                <Field orientation="horizontal" name="badges" invalid>
                  <FieldLabel>Badges</FieldLabel>
                  <Switch defaultChecked />
                  <FieldError>Badges need notifications to be allowed.</FieldError>
                </Field>
              </FieldGroup>
            </FieldSet>
            <div className="flex items-center gap-3">
              <Button type="submit" variant="outline">
                Submit
              </Button>
              <output className="text-sm text-muted-foreground">
                {settings && `Submitted: ${settings}`}
              </output>
            </div>
          </form>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">disabled field set</h2>
          <FieldSet disabled>
            <FieldLegend variant="label">Privacy</FieldLegend>
            <FieldGroup>
              <Field orientation="horizontal">
                <FieldLabel>Location services</FieldLabel>
                <Switch defaultChecked />
                <FieldDescription>Managed by your organization.</FieldDescription>
              </Field>
              <Field orientation="horizontal">
                <FieldLabel>Personalized ads</FieldLabel>
                <Switch />
              </Field>
            </FieldGroup>
          </FieldSet>
        </div>
      </section>
    </>
  );
}
