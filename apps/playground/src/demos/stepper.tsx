import {
  Button,
  createStepperController,
  Input,
  Label,
  Stepper,
  StepperDescription,
  StepperIndicator,
  StepperItem,
  StepperList,
  StepperNext,
  StepperPanel,
  StepperPrevious,
  type StepperProps,
  StepperSeparator,
  StepperTitle,
  StepperTrigger,
} from "@roop/ui";
import { type ReactNode, useState } from "react";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-sm font-medium text-muted-foreground">{title}</h2>
      {children}
    </div>
  );
}

function Note({ children }: { children: ReactNode }) {
  return <p className="text-sm text-muted-foreground">{children}</p>;
}

type Step = {
  value: string;
  title: string;
  description?: string;
  completed?: boolean;
  disabled?: boolean;
  invalid?: boolean;
};

const checkout: Step[] = [
  { value: "address", title: "Address", description: "Where it ships" },
  { value: "shipping", title: "Shipping", description: "How fast it comes" },
  { value: "payment", title: "Payment", description: "How you pay" },
  { value: "review", title: "Review", description: "Check and place it" },
];

function Steps({ steps }: { steps: Step[] }) {
  return (
    <StepperList>
      {steps.map((step, index) => (
        <StepperItem
          key={step.value}
          value={step.value}
          completed={step.completed}
          disabled={step.disabled}
          invalid={step.invalid}
        >
          <StepperTrigger>
            <StepperIndicator>{index + 1}</StepperIndicator>
          </StepperTrigger>
          <StepperTitle>{step.title}</StepperTitle>
          {step.description && <StepperDescription>{step.description}</StepperDescription>}
          {index < steps.length - 1 && <StepperSeparator />}
        </StepperItem>
      ))}
    </StepperList>
  );
}

function Panels({ steps }: { steps: Step[] }) {
  return steps.map((step) => (
    <StepperPanel key={step.value} value={step.value}>
      <div className="rounded-lg border border-dashed p-6 text-muted-foreground">
        {step.title} settings go here.
      </div>
    </StepperPanel>
  ));
}

function Actions() {
  return (
    <div className="flex justify-between gap-2">
      <StepperPrevious />
      <StepperNext />
    </div>
  );
}

// The steps, their panels and Back and Next, horizontal or vertical. A vertical stepper puts the
// panels and buttons in one column beside the list.
function Wizard({ steps, ...props }: StepperProps & { steps: Step[] }) {
  const content = (
    <>
      <Panels steps={steps} />
      <Actions />
    </>
  );
  return (
    <Stepper {...props}>
      <Steps steps={steps} />
      {props.orientation === "vertical" ? (
        <div className="flex min-w-0 flex-1 flex-col gap-6">{content}</div>
      ) : (
        content
      )}
    </Stepper>
  );
}

// Next is canceled on Address until both fields are filled in, and Address turns invalid.
function Validated() {
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [tried, setTried] = useState(false);
  const [placed, setPlaced] = useState(false);
  const valid = name.trim() !== "" && city.trim() !== "";
  const steps = checkout.map((step) =>
    step.value === "address" && tried && !valid
      ? { ...step, invalid: true, description: "Fill in your name and city" }
      : step,
  );

  return (
    <Stepper
      aria-label="Checkout"
      onValueChange={(_value, details) => {
        if (details.reason === "next-press" && !valid) {
          setTried(true);
          details.cancel();
        }
      }}
    >
      {({ hasNext }) => (
        <>
          <Steps steps={steps} />
          <StepperPanel value="address" keepMounted>
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="stepper-name">Name</Label>
                <Input id="stepper-name" value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="stepper-city">City</Label>
                <Input id="stepper-city" value={city} onChange={(e) => setCity(e.target.value)} />
              </div>
            </div>
          </StepperPanel>
          <StepperPanel value="shipping">Standard, 3–5 days.</StepperPanel>
          <StepperPanel value="payment">Pay on delivery.</StepperPanel>
          <StepperPanel value="review">
            {placed ? "Order placed." : `Ship to ${name || "—"}, ${city || "—"}.`}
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

const setup: Step[] = [
  { value: "account", title: "Account", description: "Your name and email" },
  {
    value: "workspace",
    title: "Workspace",
    description: "Name it and pick a region",
    completed: true,
  },
  { value: "invite", title: "Invite", description: "Bring your team" },
  { value: "billing", title: "Billing", description: "Not on the free plan", disabled: true },
];

const listing: Step[] = [
  { value: "basics", title: "Basics" },
  { value: "details", title: "Details" },
  { value: "media", title: "Media" },
  { value: "publish", title: "Publish" },
];

// Buttons outside the stepper move it through this controller.
const controller = createStepperController();

export function StepperDemo() {
  const [log, setLog] = useState("Choose Next, or a step you can reach.");
  const [value, setValue] = useState<string | null>("account");

  return (
    <section className="flex flex-col gap-8">
      <Section title="default">
        <Note>
          Linear: Back reaches any earlier step, and Next one step at a time. Steps further ahead
          say they're out of reach and stay focusable. Done steps fill with a check.
        </Note>
        <Wizard
          aria-label="Checkout"
          steps={checkout}
          onValueChange={(next, details) => setLog(`${next} (${details.reason})`)}
        />
        <Note>{log}</Note>
      </Section>

      <Section title="vertical">
        <Note>
          The steps run down a column beside the panel, and Up and Down move between them. Below the
          sm breakpoint the panel goes under the list.
        </Note>
        <Wizard aria-label="Vertical checkout" orientation="vertical" steps={checkout} />
      </Section>

      <Section title="completed, disabled and controlled">
        <Note>
          Workspace is marked completed, so Invite is in reach from Account. Billing is disabled, so
          Next stops at Invite. The value is controlled, and the buttons above move it through a
          controller.
        </Note>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" onClick={() => controller.setValue("invite")}>
            Skip to Invite
          </Button>
          <Button variant="outline" size="sm" onClick={() => controller.previous()}>
            Previous
          </Button>
          <Button variant="outline" size="sm" onClick={() => controller.next()}>
            Next
          </Button>
        </div>
        <Wizard
          aria-label="Setup"
          orientation="vertical"
          loop={false}
          value={value}
          onValueChange={setValue}
          controller={controller}
          steps={setup}
        />
        <Note>Current: {value}</Note>
      </Section>

      <Section title="non-linear">
        <Note>
          Any step, in any order. Without descriptions the steps are just a number and title.
        </Note>
        <Stepper aria-label="New listing" linear={false} defaultValue="details">
          <Steps steps={listing} />
          <Panels steps={listing} />
        </Stepper>
      </Section>

      <Section title="validate a step and finish">
        <Note>
          Next is canceled on Address until both fields are filled in, and the step turns invalid
          with what's wrong in its description. The fields keep what was typed when you come back.
          On the last step Next gives way to Place order.
        </Note>
        <Validated />
      </Section>

      <Section title="invalid">
        <Note>A step with a problem turns destructive, whether it's done, current or ahead.</Note>
        <Stepper aria-label="Payment problem" linear={false} defaultValue="payment">
          <Steps
            steps={checkout.map((step) =>
              step.value === "payment"
                ? { ...step, invalid: true, description: "Card declined" }
                : step,
            )}
          />
        </Stepper>
      </Section>

      <Section title="many steps">
        <Note>Long titles wrap under their step, and every step keeps an equal share.</Note>
        <Stepper aria-label="Onboarding" defaultValue="profile" linear={false}>
          <Steps
            steps={[
              { value: "welcome", title: "Welcome" },
              { value: "profile", title: "Your profile and preferences" },
              { value: "connect", title: "Connect" },
              { value: "import", title: "Import data" },
              { value: "team", title: "Team" },
              { value: "done", title: "Done" },
            ]}
          />
        </Stepper>
      </Section>

      <Section title="right to left">
        <div dir="rtl" className="flex flex-col gap-8">
          <Wizard aria-label="Right to left" steps={checkout} defaultValue="shipping" />
          <Wizard
            aria-label="Right to left, vertical"
            orientation="vertical"
            steps={checkout}
            defaultValue="shipping"
          />
        </div>
      </Section>
    </section>
  );
}
