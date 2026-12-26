import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@roop/ui";

export default function AccordionMultiple() {
  return (
    <Accordion multiple defaultValue={["notifications"]} className="max-w-md">
      <AccordionItem value="notifications">
        <AccordionHeader>
          <AccordionTrigger>Notifications</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>Choose which emails and push notifications you get.</AccordionPanel>
      </AccordionItem>
      <AccordionItem value="privacy">
        <AccordionHeader>
          <AccordionTrigger>Privacy and security</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>
          Turn on two-factor sign-in and pick who can see your profile.
        </AccordionPanel>
      </AccordionItem>
      <AccordionItem value="sessions">
        <AccordionHeader>
          <AccordionTrigger>Active sessions</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>
          You're signed in on a laptop in Lisbon and a phone in Porto.
        </AccordionPanel>
      </AccordionItem>
    </Accordion>
  );
}
