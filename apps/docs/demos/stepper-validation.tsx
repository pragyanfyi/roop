"use client";

import {
  Button,
  Field,
  FieldLabel,
  Input,
  Stepper,
  StepperDescription,
  StepperIndicator,
  StepperItem,
  StepperList,
  StepperNext,
  StepperPanel,
  StepperPrevious,
  StepperSeparator,
  StepperTitle,
  StepperTrigger,
} from "@roop/ui";
import { useState } from "react";

const steps = [
  { value: "details", title: "Details" },
  { value: "shipping", title: "Shipping" },
  { value: "review", title: "Review" },
];

export default function StepperValidation() {
  const [email, setEmail] = useState("");
  const [tried, setTried] = useState(false);
  const [placed, setPlaced] = useState(false);
  const valid = email.includes("@");

  return (
    <Stepper
      aria-label="Checkout"
      className="max-w-md"
      onValueChange={(value, details) => {
        if (value !== "details" && !valid) {
          setTried(true);
          details.cancel();
        }
      }}
    >
      {({ hasNext }) => (
        <>
          <StepperList>
            {steps.map((step, index) => {
              const invalid = step.value === "details" && tried && !valid;
              return (
                <StepperItem key={step.value} value={step.value} invalid={invalid}>
                  <StepperTrigger>
                    <StepperIndicator>{index + 1}</StepperIndicator>
                  </StepperTrigger>
                  <StepperTitle>{step.title}</StepperTitle>
                  {invalid && <StepperDescription>Add an email</StepperDescription>}
                  {index < steps.length - 1 && <StepperSeparator />}
                </StepperItem>
              );
            })}
          </StepperList>
          <StepperPanel value="details" keepMounted>
            <Field>
              <FieldLabel>Email</FieldLabel>
              <Input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="ada@example.com"
              />
            </Field>
          </StepperPanel>
          <StepperPanel value="shipping">
            <p className="text-muted-foreground">Standard, 3–5 days.</p>
          </StepperPanel>
          <StepperPanel value="review">
            <p className="text-muted-foreground">
              {placed ? "Order placed." : `We'll send the receipt to ${email}.`}
            </p>
          </StepperPanel>
          <div className="flex justify-between gap-2">
            <StepperPrevious />
            {hasNext ? (
              <StepperNext />
            ) : (
              <Button onClick={() => setPlaced(true)} disabled={placed}>
                Place order
              </Button>
            )}
          </div>
        </>
      )}
    </Stepper>
  );
}
