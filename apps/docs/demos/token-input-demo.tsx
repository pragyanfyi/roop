import {
  Field,
  FieldLabel,
  TokenInput,
  TokenInputEditor,
  type TriggerDefinition,
  TriggerMenu,
} from "@roop/ui";

const triggers: TriggerDefinition[] = [
  {
    char: "@",
    type: "person",
    items: [
      { value: "ada", label: "Ada Lovelace" },
      { value: "alan", label: "Alan Turing" },
      { value: "grace", label: "Grace Hopper" },
    ],
  },
];

export default function TokenInputDemo() {
  return (
    <Field className="w-full max-w-sm">
      <FieldLabel>Message</FieldLabel>
      <TokenInput
        defaultValue={["Hey ", { type: "person", value: "ada", label: "Ada Lovelace" }, ", "]}
      >
        <TokenInputEditor placeholder="Type @ to mention someone" />
        <TriggerMenu triggers={triggers} />
      </TokenInput>
    </Field>
  );
}
