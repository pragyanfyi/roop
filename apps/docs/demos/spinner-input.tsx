import { Field, FieldDescription, FieldLabel, Input, InputGroup, Spinner } from "@roop/ui";

export default function SpinnerInput() {
  return (
    <Field className="w-full max-w-xs">
      <FieldLabel>Username</FieldLabel>
      <InputGroup>
        <Input defaultValue="ada" />
        <Spinner aria-label="Checking username" />
      </InputGroup>
      <FieldDescription>We check that it's free as you type.</FieldDescription>
    </Field>
  );
}
