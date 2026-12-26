"use client";

import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
  Button,
  createAccordionController,
} from "@roop/ui";

const weeks = [
  { value: "week-1", title: "Week 1: Foundations", body: "Tokens, spacing and type." },
  { value: "week-2", title: "Week 2: Layout", body: "Grids, stacks and responsive design." },
  { value: "week-3", title: "Week 3: Motion", body: "Durations, easing and reduced motion." },
];

const course = createAccordionController();

export default function AccordionController() {
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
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
          <AccordionItem key={week.value} value={week.value}>
            <AccordionHeader>
              <AccordionTrigger>{week.title}</AccordionTrigger>
            </AccordionHeader>
            <AccordionPanel>{week.body}</AccordionPanel>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
