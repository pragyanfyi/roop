import { Field, FieldDescription, FieldLabel, Switch } from "@roop/ui";

export default function SwitchDisabled() {
  return (
    <Field orientation="horizontal" disabled className="w-full max-w-sm">
      <Switch defaultChecked />
      <FieldLabel>Share usage data</FieldLabel>
      <FieldDescription>Managed by your organization.</FieldDescription>
    </Field>
  );
}
