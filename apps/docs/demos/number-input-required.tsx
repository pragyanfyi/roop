"use client";

import {
  Button,
  Field,
  FieldError,
  FieldLabel,
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
} from "@roop/ui";

export default function NumberInputRequired() {
  return (
    <form
      className="flex w-full max-w-3xs flex-col gap-4"
      onSubmit={(event) => event.preventDefault()}
    >
      <Field name="age">
        <FieldLabel>Age</FieldLabel>
        <NumberInput required min={0}>
          <NumberInputGroup>
            <NumberInputDecrement />
            <NumberInputControl />
            <NumberInputIncrement />
          </NumberInputGroup>
        </NumberInput>
        <FieldError match="valueMissing">Enter your age.</FieldError>
      </Field>
      <Button type="submit">Continue</Button>
    </form>
  );
}
