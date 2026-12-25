import { Input, Label } from "@roop/ui";

export default function LabelDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <Label htmlFor="label-email">Email</Label>
      <Input id="label-email" type="email" />
    </div>
  );
}
