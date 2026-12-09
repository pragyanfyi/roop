import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
  Button,
  createAccordionController,
  Field,
  FieldLabel,
  Textarea,
} from "@roop/ui";
import { useState } from "react";

const faq = [
  {
    value: "returns",
    question: "What is your return policy?",
    answer: "Return anything unworn within 30 days for a full refund. Returns are free in the UK.",
  },
  {
    value: "shipping",
    question: "How long does shipping take?",
    answer: "Standard orders arrive in five to seven days, express orders the next working day.",
  },
  {
    value: "sizing",
    question: "How do your sizes run?",
    answer: "True to size. Each product page has a size chart measured on the garment itself.",
  },
];

const weeks = ["Week 1: Foundations", "Week 2: Layout", "Week 3: Motion", "Week 4: Testing"];

// Buttons outside the accordion expand and collapse every week through a controller.
const course = createAccordionController();

export function AccordionDemo() {
  const [value, setValue] = useState<string[]>(["profile"]);
  const [reason, setReason] = useState("none yet");
  return (
    <section className="flex max-w-xl flex-col gap-10">
      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">
          single (opening one closes the other), and open at first
        </h2>
        <Accordion defaultValue={["returns"]}>
          {faq.map((item) => (
            <AccordionItem key={item.value} value={item.value}>
              <AccordionHeader>
                <AccordionTrigger>{item.question}</AccordionTrigger>
              </AccordionHeader>
              <AccordionPanel>{item.answer}</AccordionPanel>
            </AccordionItem>
          ))}
        </Accordion>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">multiple, and not collapsible</h2>
        <Accordion multiple>
          <AccordionItem value="notifications">
            <AccordionHeader>
              <AccordionTrigger>Notification settings</AccordionTrigger>
            </AccordionHeader>
            <AccordionPanel>Choose which emails and push notifications you get.</AccordionPanel>
          </AccordionItem>
          <AccordionItem value="privacy">
            <AccordionHeader>
              <AccordionTrigger>Privacy and security</AccordionTrigger>
            </AccordionHeader>
            <AccordionPanel>Manage two-factor sign-in and who can see your profile.</AccordionPanel>
          </AccordionItem>
        </Accordion>
        <Accordion collapsible={false} defaultValue={["overview"]}>
          {["Overview", "Timeline", "Budget"].map((label) => (
            <AccordionItem key={label} value={label.toLowerCase()}>
              <AccordionHeader>
                <AccordionTrigger>{label}</AccordionTrigger>
              </AccordionHeader>
              <AccordionPanel>
                {label} stays open until you choose another heading; pressing it again does nothing.
              </AccordionPanel>
            </AccordionItem>
          ))}
        </Accordion>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">
          a disabled item, and a disabled accordion
        </h2>
        <Accordion>
          <AccordionItem value="email">
            <AccordionHeader>
              <AccordionTrigger>How do I update my email address?</AccordionTrigger>
            </AccordionHeader>
            <AccordionPanel>Go to Settings, then Account, and choose Change email.</AccordionPanel>
          </AccordionItem>
          <AccordionItem value="premium" disabled>
            <AccordionHeader>
              <AccordionTrigger>Premium feature information</AccordionTrigger>
            </AccordionHeader>
            <AccordionPanel>Available on the Pro plan.</AccordionPanel>
          </AccordionItem>
        </Accordion>
        <Accordion disabled defaultValue={["locked"]}>
          <AccordionItem value="locked">
            <AccordionHeader>
              <AccordionTrigger>Billing (managed by your admin)</AccordionTrigger>
            </AccordionHeader>
            <AccordionPanel>Ask your workspace admin to change the plan.</AccordionPanel>
          </AccordionItem>
          <AccordionItem value="invoices">
            <AccordionHeader>
              <AccordionTrigger>Invoices</AccordionTrigger>
            </AccordionHeader>
            <AccordionPanel>Invoices are emailed to your admin.</AccordionPanel>
          </AccordionItem>
        </Accordion>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">
          controlled, and expand or collapse all from a controller
        </h2>
        <Accordion
          multiple
          value={value}
          onValueChange={(next, details) => {
            setValue(next);
            setReason(details.reason);
          }}
        >
          {["Profile", "Security", "Billing"].map((label) => (
            <AccordionItem key={label} value={label.toLowerCase()}>
              <AccordionHeader>
                <AccordionTrigger>{label}</AccordionTrigger>
              </AccordionHeader>
              <AccordionPanel>{label} settings for your account.</AccordionPanel>
            </AccordionItem>
          ))}
        </Accordion>
        <p className="text-sm text-muted-foreground">
          Open: {value.length ? value.join(", ") : "none"}. Last reason: {reason}.
        </p>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => course.openAll()}>
            Expand all
          </Button>
          <Button variant="outline" size="sm" onClick={() => course.closeAll()}>
            Collapse all
          </Button>
        </div>
        <Accordion multiple controller={course}>
          {weeks.map((week) => (
            <AccordionItem key={week} value={week}>
              <AccordionHeader>
                <AccordionTrigger>{week}</AccordionTrigger>
              </AccordionHeader>
              <AccordionPanel>Three lessons and one exercise.</AccordionPanel>
            </AccordionItem>
          ))}
        </Accordion>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">
          keep mounted, find in page, and an h4 heading with state
        </h2>
        <Accordion keepMounted>
          <AccordionItem value="reply">
            <AccordionHeader>
              <AccordionTrigger>Reply to this thread</AccordionTrigger>
            </AccordionHeader>
            <AccordionPanel>
              <Field>
                <FieldLabel>Message</FieldLabel>
                <Textarea placeholder="Type, open Formatting, come back: the draft stays." />
              </Field>
            </AccordionPanel>
          </AccordionItem>
          <AccordionItem value="formatting">
            <AccordionHeader>
              <AccordionTrigger>Formatting</AccordionTrigger>
            </AccordionHeader>
            <AccordionPanel>Markdown works: **bold**, _italic_ and `code`.</AccordionPanel>
          </AccordionItem>
        </Accordion>
        <Accordion hiddenUntilFound>
          <AccordionItem value="fruit">
            <AccordionHeader>
              <AccordionTrigger>Which fruit do you stock?</AccordionTrigger>
            </AccordionHeader>
            <AccordionPanel>
              Apples, pears and pineapple. Search the page for pineapple while it's closed.
            </AccordionPanel>
          </AccordionItem>
        </Accordion>
        <Accordion>
          <AccordionItem value="install">
            <AccordionHeader render={<h4 />}>
              <AccordionTrigger>
                {(state) => `1. Install the package (${state.open ? "Hide" : "Show"})`}
              </AccordionTrigger>
            </AccordionHeader>
            <AccordionPanel>Run pnpm add @roop/ui.</AccordionPanel>
          </AccordionItem>
        </Accordion>
      </div>
    </section>
  );
}
