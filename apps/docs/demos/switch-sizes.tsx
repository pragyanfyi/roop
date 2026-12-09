import { Switch } from "@roop/ui";

export default function SwitchSizes() {
  return (
    <div className="flex items-center gap-4">
      <Switch aria-label="Small" size="sm" defaultChecked />
      <Switch aria-label="Medium" defaultChecked />
    </div>
  );
}
