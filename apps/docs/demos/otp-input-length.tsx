import { OtpInput, OtpInputGroup, OtpInputSlot } from "@roop/ui";

export default function OtpInputLength() {
  return (
    <OtpInput maxLength={4} aria-label="PIN" autoComplete="off">
      <OtpInputGroup>
        <OtpInputSlot index={0} />
        <OtpInputSlot index={1} />
        <OtpInputSlot index={2} />
        <OtpInputSlot index={3} />
      </OtpInputGroup>
    </OtpInput>
  );
}
