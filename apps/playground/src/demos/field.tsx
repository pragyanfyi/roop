import {
  Button,
  Card,
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  Input,
} from "@roop/ui";

const plans = [
  { value: "hobby", title: "Hobby", description: "Free for personal projects." },
  { value: "pro", title: "Pro", description: "$20 per month for growing teams." },
  { value: "enterprise", title: "Enterprise", description: "Custom pricing and support." },
];

export function FieldDemo() {
  return (
    <>
      <section className="flex max-w-sm flex-col gap-10">
        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">with a description</h2>
          <Field>
            <FieldLabel>Email</FieldLabel>
            <Input type="email" placeholder="you@example.com" />
            <FieldDescription>We'll only use it to send receipts.</FieldDescription>
          </Field>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">invalid</h2>
          <Field invalid>
            <FieldLabel>Username</FieldLabel>
            <Input defaultValue="hollis" />
            <FieldDescription>Letters, numbers and dashes.</FieldDescription>
            <FieldError>That username is taken.</FieldError>
          </Field>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">browser validation</h2>
          <form className="flex flex-col gap-3" onSubmit={(event) => event.preventDefault()}>
            <Field>
              <FieldLabel>Website</FieldLabel>
              <Input type="url" required placeholder="https://example.com" />
              <FieldError />
            </Field>
            <Button type="submit" variant="outline" className="self-start">
              Submit
            </Button>
          </form>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">disabled</h2>
          <Field disabled>
            <FieldLabel>Plan</FieldLabel>
            <Input defaultValue="Pro" />
            <FieldDescription>Contact your admin to change plans.</FieldDescription>
          </Field>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">field set</h2>
          <FieldSet>
            <FieldLegend>Shipping address</FieldLegend>
            <FieldDescription>Where we send your order.</FieldDescription>
            <FieldGroup>
              <Field>
                <FieldLabel>Street</FieldLabel>
                <Input placeholder="1 Main St" />
              </Field>
              <Field>
                <FieldLabel>City</FieldLabel>
                <Input placeholder="Springfield" />
              </Field>
            </FieldGroup>
          </FieldSet>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">disabled field set</h2>
          <FieldSet disabled>
            <FieldLegend variant="label">Billing</FieldLegend>
            <FieldGroup>
              <Field>
                <FieldLabel>Card holder</FieldLabel>
                <Input defaultValue="Hollis Park" />
                <FieldDescription>As printed on the card.</FieldDescription>
              </Field>
            </FieldGroup>
          </FieldSet>
        </div>
      </section>
    </>
  );
}
