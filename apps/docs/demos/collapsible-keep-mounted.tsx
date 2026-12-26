import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
  Field,
  FieldLabel,
  Textarea,
} from "@roop/ui";

export default function CollapsibleKeepMounted() {
  return (
    <Collapsible className="w-full max-w-sm">
      <CollapsibleTrigger variant="outline" className="self-start">
        Add a delivery note
      </CollapsibleTrigger>
      <CollapsiblePanel keepMounted>
        <div className="pt-3">
          <Field>
            <FieldLabel>Note for the driver</FieldLabel>
            <Textarea placeholder="Leave it with the neighbor at number 12." />
          </Field>
        </div>
      </CollapsiblePanel>
    </Collapsible>
  );
}
