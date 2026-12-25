import { Checkbox, Label, Switch } from "@roop/ui";

export default function LabelDisabled() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <Label>
        <Checkbox disabled />
        Send me product updates
      </Label>
      <div className="flex items-center justify-between gap-4">
        <Label htmlFor="label-location" disabled>
          Location access
        </Label>
        <Switch id="label-location" disabled />
      </div>
    </div>
  );
}
