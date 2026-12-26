import {
  Field,
  FieldLabel,
  type TriggerDefinition,
  TriggerMenu,
  TriggerMenuInput,
  TriggerMenuStatus,
} from "@roop/ui";

const triggers: TriggerDefinition[] = [
  { char: "@", items: ["Ada Lovelace", "Alan Turing", "Grace Hopper", "Katherine Johnson"] },
];

export default function TriggerMenuDemo() {
  return (
    <div className="w-full max-w-sm">
      <TriggerMenu triggers={triggers}>
        <Field>
          <FieldLabel>Comment</FieldLabel>
          <TriggerMenuInput placeholder="Type @ to mention someone" />
        </Field>
        <TriggerMenuStatus />
      </TriggerMenu>
    </div>
  );
}
