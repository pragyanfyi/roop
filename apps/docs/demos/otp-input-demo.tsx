import {
  Field,
  FieldDescription,
  FieldLabel,
  OtpInput,
  OtpInputGroup,
  OtpInputSeparator,
  OtpInputSlot,
} from "@roop/ui";

export default function OtpInputDemo() {
  return (
    <Field name="code" className="w-fit">
      <FieldLabel>Verification code</FieldLabel>
      <OtpInput>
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
      <FieldDescription>We sent a 6-digit code to your phone.</FieldDescription>
    </Field>
  );
}
