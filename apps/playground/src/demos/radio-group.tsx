import {
  Button,
  Card,
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldLegend,
  FieldSet,
  Label,
  RadioGroup,
  RadioGroupItem,
} from "@roop/ui";
import { useState } from "react";

export function RadioGroupDemo() {
  const [plan, setPlan] = useState<string | null>("pro");
  const [shipping, setShipping] = useState<string>();

  return (
    <>
      <section className="flex max-w-sm flex-col gap-10">
        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">states</h2>
          <RadioGroup aria-label="States" defaultValue="checked" className="flex-row">
            <RadioGroupItem value="unchecked" aria-label="Unchecked" />
            <RadioGroupItem value="checked" aria-label="Checked" />
          </RadioGroup>
          <RadioGroup aria-label="Invalid" aria-invalid defaultValue="checked" className="flex-row">
            <RadioGroupItem value="unchecked" aria-label="Invalid" />
            <RadioGroupItem value="checked" aria-label="Invalid and checked" />
          </RadioGroup>
          <RadioGroup aria-label="Disabled" disabled defaultValue="checked" className="flex-row">
            <RadioGroupItem value="unchecked" aria-label="Disabled" />
            <RadioGroupItem value="checked" aria-label="Disabled and checked" />
          </RadioGroup>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">with a label</h2>
          <RadioGroup aria-label="Plan" value={plan} onValueChange={setPlan}>
            <div className="flex items-center gap-2">
              <RadioGroupItem id="radio-free" value="free" />
              <Label htmlFor="radio-free">Free (htmlFor)</Label>
            </div>
            <Label>
              <RadioGroupItem value="pro" />
              Pro (wrapped)
            </Label>
            <Label>
              <RadioGroupItem value="enterprise" disabled />
              Enterprise (disabled)
            </Label>
          </RadioGroup>
          <p className="text-sm text-muted-foreground">Controlled value: {plan ?? "none"}</p>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">in a row</h2>
          <RadioGroup aria-label="Size" defaultValue="md" className="flex-row">
            <Label>
              <RadioGroupItem value="sm" />
              Small
            </Label>
            <Label>
              <RadioGroupItem value="md" />
              Medium
            </Label>
            <Label>
              <RadioGroupItem value="lg" />
              Large
            </Label>
          </RadioGroup>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">group in a field set</h2>
          <form
            className="flex flex-col gap-4"
            onSubmit={(event) => {
              event.preventDefault();
              const value = new FormData(event.currentTarget).get("shipping");
              setShipping(typeof value === "string" ? value : "nothing");
            }}
          >
            <FieldSet>
              <FieldLegend variant="label">Shipping</FieldLegend>
              <FieldDescription>Arrival times are estimates.</FieldDescription>
              <RadioGroup name="shipping" defaultValue="standard">
                <Field orientation="horizontal">
                  <RadioGroupItem value="standard" />
                  <FieldLabel>Standard</FieldLabel>
                  <FieldDescription>Free, in 4 to 6 business days.</FieldDescription>
                </Field>
                <Field orientation="horizontal">
                  <RadioGroupItem value="express" />
                  <FieldLabel>Express</FieldLabel>
                  <FieldDescription>$9, in 1 to 2 business days.</FieldDescription>
                </Field>
                <Field orientation="horizontal" disabled>
                  <RadioGroupItem value="same-day" />
                  <FieldLabel>Same day</FieldLabel>
                  <FieldDescription>Not available at your address.</FieldDescription>
                </Field>
              </RadioGroup>
            </FieldSet>
            <div className="flex items-center gap-3">
              <Button type="submit" variant="outline">
                Submit
              </Button>
              <output className="text-sm text-muted-foreground">
                {shipping && `Submitted: ${shipping}`}
              </output>
            </div>
          </form>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">invalid field set</h2>
          <FieldSet>
            <FieldLegend variant="label">Payment method</FieldLegend>
            <Field invalid>
              <RadioGroup defaultValue="card">
                <Label>
                  <RadioGroupItem value="card" />
                  Card
                </Label>
                <Label>
                  <RadioGroupItem value="paypal" />
                  PayPal
                </Label>
              </RadioGroup>
              <FieldError>Your card was declined. Choose another method.</FieldError>
            </Field>
          </FieldSet>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">disabled field set</h2>
          <FieldSet disabled>
            <FieldLegend variant="label">Billing cycle</FieldLegend>
            <RadioGroup defaultValue="monthly">
              <Label>
                <RadioGroupItem value="monthly" />
                Monthly
              </Label>
              <Label>
                <RadioGroupItem value="yearly" />
                Yearly
              </Label>
            </RadioGroup>
          </FieldSet>
        </div>
      </section>
    </>
  );
}
