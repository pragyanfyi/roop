import {
  Button,
  Checkbox,
  CheckboxGroup,
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldLegend,
  FieldSet,
  Label,
} from "@roop/ui";
import { useState } from "react";

export function CheckboxDemo() {
  const [toppings, setToppings] = useState<string>();

  return (
    <>
      <section className="flex max-w-sm flex-col gap-10">
        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">states</h2>
          <div className="flex items-center gap-4">
            <Checkbox aria-label="Unchecked" />
            <Checkbox aria-label="Checked" defaultChecked />
            <Checkbox aria-label="Indeterminate" defaultChecked="indeterminate" />
            <Checkbox aria-label="Invalid" aria-invalid />
            <Checkbox aria-label="Invalid and checked" aria-invalid defaultChecked />
            <Checkbox aria-label="Disabled" disabled />
            <Checkbox aria-label="Disabled and checked" disabled defaultChecked />
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">with a label</h2>
          <div className="flex items-center gap-2">
            <Checkbox id="checkbox-terms" />
            <Label htmlFor="checkbox-terms">Accept terms (htmlFor)</Label>
          </div>
          <Label>
            <Checkbox defaultChecked />
            Remember me (wrapped)
          </Label>
          <Label>
            <Checkbox disabled />
            Keep me signed in (disabled)
          </Label>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">in a field</h2>
          <Field orientation="horizontal">
            <Checkbox />
            <FieldLabel>Email me product updates</FieldLabel>
            <FieldDescription>About once a month. Unsubscribe anytime.</FieldDescription>
          </Field>
          <Field orientation="horizontal" invalid>
            <Checkbox />
            <FieldLabel>I agree to the terms</FieldLabel>
            <FieldError>You need to accept the terms to continue.</FieldError>
          </Field>
          <Field orientation="horizontal" disabled>
            <Checkbox defaultChecked />
            <FieldLabel>Share usage data</FieldLabel>
            <FieldDescription>Managed by your organization.</FieldDescription>
          </Field>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">group in a field set</h2>
          <form
            className="flex flex-col gap-4"
            onSubmit={(event) => {
              event.preventDefault();
              const checked = new FormData(event.currentTarget).getAll("toppings");
              setToppings(checked.join(", ") || "nothing");
            }}
          >
            <FieldSet>
              <FieldLegend variant="label">Toppings</FieldLegend>
              <FieldDescription>Pick as many as you like.</FieldDescription>
              <CheckboxGroup name="toppings" defaultValue={["cheese"]}>
                <Label>
                  <Checkbox value="cheese" />
                  Cheese
                </Label>
                <Label>
                  <Checkbox value="mushrooms" />
                  Mushrooms
                </Label>
                <Label>
                  <Checkbox value="olives" />
                  Olives
                </Label>
              </CheckboxGroup>
            </FieldSet>
            <div className="flex items-center gap-3">
              <Button type="submit" variant="outline">
                Submit
              </Button>
              <output className="text-sm text-muted-foreground">
                {toppings && `Submitted: ${toppings}`}
              </output>
            </div>
          </form>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">invalid field set</h2>
          <FieldSet>
            <FieldLegend variant="label">Interests</FieldLegend>
            <Field invalid>
              <CheckboxGroup defaultValue={["design"]}>
                <Label>
                  <Checkbox value="design" />
                  Design
                </Label>
                <Label>
                  <Checkbox value="engineering" />
                  Engineering
                </Label>
                <Label>
                  <Checkbox value="writing" />
                  Writing
                </Label>
              </CheckboxGroup>
              <FieldError>Pick at least two interests.</FieldError>
            </Field>
          </FieldSet>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">disabled field set</h2>
          <FieldSet disabled>
            <FieldLegend variant="label">Notifications</FieldLegend>
            <CheckboxGroup defaultValue={["email"]}>
              <Label>
                <Checkbox value="email" />
                Email
              </Label>
              <Label>
                <Checkbox value="sms" />
                SMS
              </Label>
            </CheckboxGroup>
          </FieldSet>
        </div>
      </section>
    </>
  );
}
