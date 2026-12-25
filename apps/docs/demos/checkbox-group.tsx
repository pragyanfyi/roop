import { Checkbox, CheckboxGroup, FieldLegend, FieldSet, Label } from "@roop/ui";

export default function CheckboxGroupDemo() {
  return (
    <FieldSet>
      <FieldLegend variant="label">Toppings</FieldLegend>
      <CheckboxGroup name="toppings" defaultValue={["cheese"]}>
        <Label>
          <Checkbox value="cheese" />
          Cheese
        </Label>
        <Label>
          <Checkbox value="mushrooms" />
          Mushrooms
        </Label>
        <Label>
          <Checkbox value="olives" />
          Olives
        </Label>
      </CheckboxGroup>
    </FieldSet>
  );
}
