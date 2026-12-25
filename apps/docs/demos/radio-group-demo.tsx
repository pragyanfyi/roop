import { Label, RadioGroup, RadioGroupItem } from "@roop/ui";

export default function RadioGroupDemo() {
  return (
    <RadioGroup aria-label="Shipping speed" defaultValue="standard">
      <Label>
        <RadioGroupItem value="standard" />
        Standard
      </Label>
      <Label>
        <RadioGroupItem value="express" />
        Express
      </Label>
      <Label>
        <RadioGroupItem value="overnight" />
        Overnight
      </Label>
    </RadioGroup>
  );
}
