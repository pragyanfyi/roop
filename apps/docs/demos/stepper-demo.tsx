import {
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

const steps = [
  {
    value: "address",
    title: "Address",
    description: "Where it ships",
    body: "Enter a shipping address.",
  },
  { value: "shipping", title: "Shipping", description: "How fast", body: "Standard, 3–5 days." },
  {
    value: "payment",
    title: "Payment",
    description: "How you pay",
    body: "Pay by card or on delivery.",
  },
  {
    value: "review",
    title: "Review",
    description: "Place the order",
    body: "Check your order and place it.",
  },
];

export default function StepperDemo() {
  return (
    <Stepper aria-label="Checkout" className="max-w-lg">
      <StepperList>
        {steps.map((step, index) => (
          <StepperItem key={step.value} value={step.value}>
            <StepperTrigger>
              <StepperIndicator>{index + 1}</StepperIndicator>
            </StepperTrigger>
            <StepperTitle>{step.title}</StepperTitle>
            <StepperDescription>{step.description}</StepperDescription>
            {index < steps.length - 1 && <StepperSeparator />}
          </StepperItem>
        ))}
      </StepperList>
      {steps.map((step) => (
        <StepperPanel key={step.value} value={step.value}>
          <p className="text-muted-foreground">{step.body}</p>
        </StepperPanel>
      ))}
      <div className="flex justify-between gap-2">
        <StepperPrevious />
        <StepperNext />
      </div>
    </Stepper>
  );
}
