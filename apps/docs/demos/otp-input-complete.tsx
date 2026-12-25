"use client";

import {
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

export default function OtpInputComplete() {
  const [result, setResult] = useState<"right" | "wrong">();

  return (
    <Field name="code" invalid={result === "wrong"} className="w-fit">
      <FieldLabel>Sign-in code</FieldLabel>
      <OtpInput
        onValueChange={() => setResult(undefined)}
        onValueCommit={(code) => setResult(code === "123456" ? "right" : "wrong")}
      >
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
      <FieldDescription role="status">
        {result === "right" ? "You're signed in." : "The code is 123456."}
      </FieldDescription>
      <FieldError>That code isn't right. Check it and try again.</FieldError>
    </Field>
  );
}
