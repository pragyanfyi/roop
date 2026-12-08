import {
  Button,
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  OtpInput,
  OtpInputGroup,
  OtpInputSeparator,
  OtpInputSlot,
} from "@roop/ui";
import { useState } from "react";

export function OtpInputDemo() {
  return (
    <>
      <section className="flex max-w-sm flex-col gap-10">
        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">default</h2>
          <OtpCode aria-label="Verification code" />
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">four digits, no separator</h2>
          <OtpInput maxLength={4} aria-label="PIN">
            <OtpInputGroup>
              <OtpInputSlot index={0} />
              <OtpInputSlot index={1} />
              <OtpInputSlot index={2} />
              <OtpInputSlot index={3} />
            </OtpInputGroup>
          </OtpInput>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">letters and digits</h2>
          <OtpCode aria-label="Recovery code" pattern="alphanumeric" />
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">in a form</h2>
          <OtpForm />
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">field</h2>
          <Field>
            <FieldLabel>Verification code</FieldLabel>
            <OtpCode />
            <FieldDescription>We sent a 6-digit code to your phone.</FieldDescription>
          </Field>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">invalid</h2>
          <Field invalid>
            <FieldLabel>Verification code</FieldLabel>
            <OtpCode defaultValue="123456" />
            <FieldError>That code has expired. Request a new one.</FieldError>
          </Field>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">disabled</h2>
          <Field disabled>
            <FieldLabel>Verification code</FieldLabel>
            <OtpCode defaultValue="482" />
            <FieldDescription>Request a code first.</FieldDescription>
          </Field>
        </div>
      </section>
    </>
  );
}

function OtpCode(props: Omit<React.ComponentProps<typeof OtpInput>, "children">) {
  return (
    <OtpInput maxLength={6} {...props}>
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
  );
}

function OtpForm() {
  const [code, setCode] = useState("");
  const [submitted, setSubmitted] = useState<string>();
  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(String(new FormData(event.currentTarget).get("otp-code")));
      }}
    >
      <Field>
        <FieldLabel>Sign-in code</FieldLabel>
        <OtpCode name="otp-code" required value={code} onValueChange={(next) => setCode(next)} />
        <FieldDescription>{code.length} of 6 digits entered.</FieldDescription>
      </Field>
      <div className="flex items-center gap-3">
        <Button type="submit">Verify</Button>
        <output className="text-sm text-muted-foreground">
          {submitted && `Submitted: ${submitted}`}
        </output>
      </div>
    </form>
  );
}
