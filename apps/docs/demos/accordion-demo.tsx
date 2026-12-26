import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@roop/ui";

const questions = [
  {
    value: "returns",
    question: "What is your return policy?",
    answer: "Return anything unworn within 30 days for a full refund. Returns are free.",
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

export default function AccordionDemo() {
  return (
    <Accordion defaultValue={["returns"]} className="max-w-md">
      {questions.map((item) => (
        <AccordionItem key={item.value} value={item.value}>
          <AccordionHeader>
            <AccordionTrigger>{item.question}</AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel>{item.answer}</AccordionPanel>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
