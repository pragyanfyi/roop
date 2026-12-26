import {
  Stepper,
  StepperDescription,
  StepperIndicator,
  StepperItem,
  StepperList,
  StepperPanel,
  StepperSeparator,
  StepperTitle,
  StepperTrigger,
} from "@roop/ui";

const steps = [
  { value: "account", title: "Account", description: "Done", completed: true },
  { value: "profile", title: "Profile", description: "Optional" },
  { value: "invite", title: "Invite", description: "Optional" },
  { value: "billing", title: "Billing", description: "Not on the free plan", disabled: true },
];

export default function StepperNonLinear() {
  return (
    <Stepper aria-label="Onboarding" linear={false} defaultValue="profile" className="max-w-lg">
      <StepperList>
        {steps.map((step, index) => (
          <StepperItem
            key={step.value}
            value={step.value}
            completed={step.completed}
            disabled={step.disabled}
          >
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
          <p className="text-muted-foreground">{step.title} settings go here.</p>
        </StepperPanel>
      ))}
    </Stepper>
  );
}
