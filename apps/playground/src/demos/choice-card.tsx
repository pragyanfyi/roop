import {
  Button,
  Checkbox,
  CheckboxGroup,
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
  RadioGroup,
  RadioGroupItem,
} from "@roop/ui";
import { useState } from "react";

const plans = [
  { value: "hobby", title: "Hobby", description: "Free for personal projects." },
  { value: "pro", title: "Pro", description: "$20 per month for growing teams." },
  { value: "enterprise", title: "Enterprise", description: "Custom pricing and support." },
];

export function ChoiceCardDemo() {
  const [compute, setCompute] = useState<string>();

  return (
    <>
      <section className="flex max-w-sm flex-col gap-10">
        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">radio cards</h2>
          <form
            className="flex flex-col gap-4"
            onSubmit={(event) => {
              event.preventDefault();
              setCompute(String(new FormData(event.currentTarget).get("compute-plan")));
            }}
          >
            <FieldSet>
              <FieldLegend variant="label">Plan</FieldLegend>
              <FieldDescription>Change it any time.</FieldDescription>
              <RadioGroup name="compute-plan" defaultValue="pro">
                {plans.map((item) => (
                  <FieldLabel key={item.value}>
                    <Field orientation="horizontal" disabled={item.value === "enterprise"}>
                      <FieldContent>
                        <FieldTitle>{item.title}</FieldTitle>
                        <FieldDescription>{item.description}</FieldDescription>
                      </FieldContent>
                      <RadioGroupItem value={item.value} />
                    </Field>
                  </FieldLabel>
                ))}
              </RadioGroup>
            </FieldSet>
            <div className="flex items-center gap-3">
              <Button type="submit">Submit</Button>
              <output className="text-sm text-muted-foreground">
                {compute && `Submitted: ${compute}`}
              </output>
            </div>
          </form>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">checkbox cards</h2>
          <FieldSet>
            <FieldLegend variant="label">Notify me about</FieldLegend>
            <CheckboxGroup name="card-notify" defaultValue={["mentions"]}>
              <FieldLabel>
                <Field orientation="horizontal">
                  <Checkbox value="mentions" />
                  <FieldContent>
                    <FieldTitle>Mentions</FieldTitle>
                    <FieldDescription>When someone mentions you in a comment.</FieldDescription>
                  </FieldContent>
                </Field>
              </FieldLabel>
              <FieldLabel>
                <Field orientation="horizontal">
                  <Checkbox value="follows" />
                  <FieldContent>
                    <FieldTitle>New followers</FieldTitle>
                    <FieldDescription>When someone follows you.</FieldDescription>
                  </FieldContent>
                </Field>
              </FieldLabel>
            </CheckboxGroup>
          </FieldSet>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">invalid</h2>
          <FieldLabel>
            <Field orientation="horizontal" invalid>
              <Checkbox />
              <FieldContent>
                <FieldTitle>Accept the terms</FieldTitle>
                <FieldDescription>You agree to our terms of service.</FieldDescription>
                <FieldError>Accept the terms to continue.</FieldError>
              </FieldContent>
            </Field>
          </FieldLabel>
          <FieldSet>
            <FieldLegend variant="label">Region</FieldLegend>
            <RadioGroup aria-invalid defaultValue="eu">
              <FieldLabel>
                <Field orientation="horizontal">
                  <FieldContent>
                    <FieldTitle>Europe</FieldTitle>
                    <FieldDescription>Frankfurt. At capacity.</FieldDescription>
                  </FieldContent>
                  <RadioGroupItem value="eu" />
                </Field>
              </FieldLabel>
              <FieldLabel>
                <Field orientation="horizontal">
                  <FieldContent>
                    <FieldTitle>United States</FieldTitle>
                    <FieldDescription>Virginia.</FieldDescription>
                  </FieldContent>
                  <RadioGroupItem value="us" />
                </Field>
              </FieldLabel>
            </RadioGroup>
          </FieldSet>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">disabled field set</h2>
          <FieldSet disabled>
            <FieldLegend variant="label">Billing cycle</FieldLegend>
            <RadioGroup defaultValue="monthly">
              <FieldLabel>
                <Field orientation="horizontal">
                  <FieldContent>
                    <FieldTitle>Monthly</FieldTitle>
                    <FieldDescription>Billed every month.</FieldDescription>
                  </FieldContent>
                  <RadioGroupItem value="monthly" />
                </Field>
              </FieldLabel>
              <FieldLabel>
                <Field orientation="horizontal">
                  <FieldContent>
                    <FieldTitle>Yearly</FieldTitle>
                    <FieldDescription>Two months free.</FieldDescription>
                  </FieldContent>
                  <RadioGroupItem value="yearly" />
                </Field>
              </FieldLabel>
            </RadioGroup>
          </FieldSet>
        </div>
      </section>
    </>
  );
}
