import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@roop/ui";

export default function AccordionDisabled() {
  return (
    <Accordion className="max-w-md">
      <AccordionItem value="email">
        <AccordionHeader>
          <AccordionTrigger>How do I change my email address?</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>Go to Settings, then Account, and choose Change email.</AccordionPanel>
      </AccordionItem>
      <AccordionItem value="sso" disabled>
        <AccordionHeader>
          <AccordionTrigger>How do I set up single sign-on?</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>Single sign-on is part of the Business plan.</AccordionPanel>
      </AccordionItem>
    </Accordion>
  );
}
