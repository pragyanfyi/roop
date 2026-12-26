import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@roop/ui";

export default function AccordionFind() {
  return (
    <Accordion hiddenUntilFound className="max-w-md">
      <AccordionItem value="stock">
        <AccordionHeader>
          <AccordionTrigger>Which fruit do you stock?</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>
          Apples, pears, quinces and pineapple, depending on the season.
        </AccordionPanel>
      </AccordionItem>
      <AccordionItem value="delivery">
        <AccordionHeader>
          <AccordionTrigger>Do you deliver on weekends?</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>Yes, on Saturdays between 8am and noon.</AccordionPanel>
      </AccordionItem>
    </Accordion>
  );
}
