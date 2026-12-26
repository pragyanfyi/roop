import { Field, FieldDescription, FieldLabel, TokenInput, TokenInputEditor } from "@roop/ui";

const modes = [
  { mode: "whole", label: "Whole", description: "One press removes it." },
  { mode: "select", label: "Select", description: "One press selects it, the next removes it." },
  { mode: "revert", label: "Revert", description: "One press turns it back into text." },
] as const;

export default function TokenInputDeletion() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      {modes.map(({ mode, label, description }) => (
        <Field key={mode}>
          <FieldLabel>{label}</FieldLabel>
          <TokenInput
            tokenDeletion={mode}
            defaultValue={["Ask ", { type: "person", value: "ada", label: "Ada Lovelace" }]}
          >
            <TokenInputEditor className="min-h-9" />
          </TokenInput>
          <FieldDescription>{description}</FieldDescription>
        </Field>
      ))}
    </div>
  );
}
