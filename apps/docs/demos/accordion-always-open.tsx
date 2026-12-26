import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@roop/ui";

const steps = [
  { value: "account", title: "1. Create an account", body: "Sign up with your work email." },
  { value: "team", title: "2. Invite your team", body: "Add people by email or share a link." },
  { value: "project", title: "3. Start a project", body: "Pick a template or start from scratch." },
];

export default function AccordionAlwaysOpen() {
  return (
    <Accordion collapsible={false} defaultValue={["account"]} className="max-w-md">
      {steps.map((step) => (
        <AccordionItem key={step.value} value={step.value}>
          <AccordionHeader>
            <AccordionTrigger>{step.title}</AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel>{step.body}</AccordionPanel>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
