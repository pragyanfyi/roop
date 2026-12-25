"use client";

import { Field, FieldError, FieldLabel, Textarea } from "@roop/ui";
import { useState } from "react";

export default function TextareaInvalid() {
  const [review, setReview] = useState("Great.");

  return (
    <Field className="w-full max-w-sm" invalid={review.length < 20}>
      <FieldLabel>Review</FieldLabel>
      <Textarea value={review} onValueChange={setReview} />
      <FieldError>Write at least 20 characters.</FieldError>
    </Field>
  );
}
