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
  { value: "account", title: "Account", description: "Your name and email" },
  { value: "workspace", title: "Workspace", description: "Name it and pick a region" },
  { value: "invite", title: "Invite", description: "Bring your team" },
];

export default function StepperVertical() {
  return (
    <Stepper aria-label="Set up" orientation="vertical" className="max-w-lg">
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
      <div className="flex min-w-0 flex-1 flex-col justify-between gap-6">
        {steps.map((step) => (
          <StepperPanel key={step.value} value={step.value}>
            <p className="text-muted-foreground">{step.description}.</p>
          </StepperPanel>
        ))}
        <div className="flex justify-between gap-2">
          <StepperPrevious />
          <StepperNext />
        </div>
      </div>
    </Stepper>
  );
}
