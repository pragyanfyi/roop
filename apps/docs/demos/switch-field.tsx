import { Field, FieldDescription, FieldLabel, Switch } from "@roop/ui";

export default function SwitchField() {
  return (
    <div className="w-full max-w-sm">
      <Field orientation="horizontal">
        <Switch />
        <FieldLabel>Email me product updates</FieldLabel>
        <FieldDescription>About once a month. Unsubscribe anytime.</FieldDescription>
      </Field>
    </div>
  );
}
