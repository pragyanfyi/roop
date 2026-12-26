import {
  Field,
  FieldLabel,
  type TriggerDefinition,
  TriggerMenu,
  TriggerMenuInput,
  TriggerMenuStatus,
} from "@roop/ui";

const triggers: TriggerDefinition[] = [
  { char: "@", items: ["Ada Lovelace", "Alan Turing", "Grace Hopper"] },
  { char: "#", items: ["design", "engineering", "launch"] },
  { char: "/", boundary: "start", items: ["remind", "poll", "archive"] },
];

export default function TriggerMenuTriggers() {
  return (
    <div className="w-full max-w-sm">
      <TriggerMenu triggers={triggers}>
        <Field>
          <FieldLabel>Message</FieldLabel>
          <TriggerMenuInput placeholder="Type @, # or /" />
        </Field>
        <TriggerMenuStatus />
      </TriggerMenu>
    </div>
  );
}
