import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
} from "@roop/ui";

export function NumberInputDemo() {
  return (
    <>
      <section className="flex max-w-sm flex-col gap-10">
        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">default</h2>
          <NumberInput defaultValue={1}>
            <NumberInputGroup>
              <NumberInputDecrement />
              <NumberInputControl aria-label="Quantity" />
              <NumberInputIncrement />
            </NumberInputGroup>
          </NumberInput>
          <NumberInput defaultValue={3} className="w-32">
            <NumberInputGroup>
              <NumberInputDecrement />
              <NumberInputControl aria-label="Copies" />
              <NumberInputIncrement />
            </NumberInputGroup>
          </NumberInput>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">buttons at the end</h2>
          <NumberInput defaultValue={16} min={8} max={72} wheel>
            <NumberInputGroup>
              <NumberInputControl aria-label="Font size" />
              <NumberInputDecrement />
              <NumberInputIncrement />
            </NumberInputGroup>
          </NumberInput>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">min, max and step</h2>
          <Field>
            <FieldLabel>Guests</FieldLabel>
            <NumberInput defaultValue={2} min={1} max={8}>
              <NumberInputGroup>
                <NumberInputDecrement />
                <NumberInputControl />
                <NumberInputIncrement />
              </NumberInputGroup>
            </NumberInput>
            <FieldDescription>Tables seat between 1 and 8 guests.</FieldDescription>
          </Field>
          <Field>
            <FieldLabel>Hours</FieldLabel>
            <NumberInput defaultValue={1.5} min={0} max={24} step={0.25} largeStep={1}>
              <NumberInputGroup>
                <NumberInputDecrement />
                <NumberInputControl />
                <NumberInputIncrement />
              </NumberInputGroup>
            </NumberInput>
            <FieldDescription>Quarter hours. Hold Shift to step by a whole hour.</FieldDescription>
          </Field>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">format</h2>
          <Field>
            <FieldLabel>Price</FieldLabel>
            <NumberInput
              defaultValue={19.99}
              min={0}
              step={0.01}
              format={{ style: "currency", currency: "USD" }}
            >
              <NumberInputGroup>
                <NumberInputDecrement />
                <NumberInputControl />
                <NumberInputIncrement />
              </NumberInputGroup>
            </NumberInput>
          </Field>
          <Field>
            <FieldLabel>Discount</FieldLabel>
            <NumberInput defaultValue={0.15} min={0} max={1} format={{ style: "percent" }}>
              <NumberInputGroup>
                <NumberInputDecrement />
                <NumberInputControl />
                <NumberInputIncrement />
              </NumberInputGroup>
            </NumberInput>
          </Field>
          <Field>
            <FieldLabel>Weight</FieldLabel>
            <NumberInput
              defaultValue={2.5}
              min={0}
              step={0.1}
              format={{ style: "unit", unit: "kilogram" }}
            >
              <NumberInputGroup>
                <NumberInputControl />
                <NumberInputDecrement />
                <NumberInputIncrement />
              </NumberInputGroup>
            </NumberInput>
          </Field>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">
            invalid, disabled, read-only
          </h2>
          <Field invalid>
            <FieldLabel>Seats</FieldLabel>
            <NumberInput defaultValue={12}>
              <NumberInputGroup>
                <NumberInputDecrement />
                <NumberInputControl />
                <NumberInputIncrement />
              </NumberInputGroup>
            </NumberInput>
            <FieldError>Only 10 seats are left.</FieldError>
          </Field>
          <Field disabled>
            <FieldLabel>Tickets</FieldLabel>
            <NumberInput defaultValue={3}>
              <NumberInputGroup>
                <NumberInputDecrement />
                <NumberInputControl />
                <NumberInputIncrement />
              </NumberInputGroup>
            </NumberInput>
            <FieldDescription>Sold out. You can't change the quantity.</FieldDescription>
          </Field>
          <Field>
            <FieldLabel>Seats included</FieldLabel>
            <NumberInput defaultValue={5} readOnly>
              <NumberInputGroup>
                <NumberInputDecrement />
                <NumberInputControl />
                <NumberInputIncrement />
              </NumberInputGroup>
            </NumberInput>
            <FieldDescription>Set by your plan.</FieldDescription>
          </Field>
        </div>
      </section>
    </>
  );
}
