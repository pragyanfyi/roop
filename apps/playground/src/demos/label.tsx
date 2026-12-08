import { Checkbox, Input, Label, Switch } from "@roop/ui";

export function LabelDemo() {
  return (
    <>
      <section className="flex max-w-sm flex-col gap-6">
        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">with an input</h2>
          <Label htmlFor="label-email">Email</Label>
          <Input id="label-email" type="email" placeholder="you@example.com" />
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">wrapping a checkbox</h2>
          <Label>
            <input type="checkbox" defaultChecked />
            Send me product updates
          </Label>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">disabled</h2>
          <Label>
            <input type="checkbox" disabled />
            Remember me (wrapped)
          </Label>
          <div className="flex items-center gap-2">
            <input id="label-peer" type="checkbox" className="peer" disabled />
            <Label htmlFor="label-peer">Remember me (peer)</Label>
          </div>
          <div className="group flex flex-col gap-3" data-disabled="">
            <Label htmlFor="label-group">Username (group)</Label>
            <Input id="label-group" placeholder="Disabled" disabled />
          </div>
          <div className="flex items-center justify-between gap-4">
            <Label htmlFor="label-before-switch" disabled>
              Location access (label first)
            </Label>
            <Switch id="label-before-switch" disabled />
          </div>
          <div className="flex items-center justify-between gap-4">
            <Label htmlFor="label-before-checkbox" disabled>
              Show previews (label first)
            </Label>
            <Checkbox id="label-before-checkbox" disabled defaultChecked />
          </div>
        </div>
      </section>
    </>
  );
}
