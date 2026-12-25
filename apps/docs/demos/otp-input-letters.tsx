import {
  Field,
  FieldDescription,
  FieldLabel,
  OtpInput,
  OtpInputGroup,
  OtpInputSeparator,
  OtpInputSlot,
} from "@roop/ui";

export default function OtpInputLetters() {
  return (
    <Field name="recovery-code" className="w-fit">
      <FieldLabel>Recovery code</FieldLabel>
      <OtpInput pattern="alphanumeric" autoComplete="off">
        <OtpInputGroup>
          <OtpInputSlot index={0} />
          <OtpInputSlot index={1} />
          <OtpInputSlot index={2} />
        </OtpInputGroup>
        <OtpInputSeparator />
        <OtpInputGroup>
          <OtpInputSlot index={3} />
          <OtpInputSlot index={4} />
          <OtpInputSlot index={5} />
        </OtpInputGroup>
      </OtpInput>
      <FieldDescription>Try pasting ab1-2cd.</FieldDescription>
    </Field>
  );
}
