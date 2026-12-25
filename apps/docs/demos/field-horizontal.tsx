import { Checkbox, Field, FieldDescription, FieldGroup, FieldLabel, Switch } from "@roop/ui";

export default function FieldHorizontal() {
  return (
    <FieldGroup className="max-w-sm">
      <Field orientation="horizontal">
        <Checkbox />
        <FieldLabel>Remember this device</FieldLabel>
        <FieldDescription>Skip the code for 30 days.</FieldDescription>
      </Field>
      <Field orientation="horizontal">
        <FieldLabel>Two-factor authentication</FieldLabel>
        <FieldDescription>Ask for a code when you sign in.</FieldDescription>
        <Switch defaultChecked />
      </Field>
    </FieldGroup>
  );
}
