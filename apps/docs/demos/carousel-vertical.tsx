import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  Carousel,
  CarouselContent,
  CarouselIndicatorGroup,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselViewport,
} from "@roop/ui";

const steps = [
  { title: "Create a workspace", about: "Name it and pick who can join." },
  { title: "Invite your team", about: "Send links, or add people by email." },
  { title: "Import your files", about: "Drag folders in, or connect a drive." },
];

export default function CarouselVertical() {
  return (
    <Carousel aria-label="Getting started" orientation="vertical" className="max-w-xs">
      <CarouselViewport className="h-36">
        <CarouselContent>
          {steps.map((step) => (
            <CarouselItem key={step.title}>
              <Card size="sm" className="h-full">
                <CardHeader>
                  <CardTitle>{step.title}</CardTitle>
                  <CardDescription>{step.about}</CardDescription>
                </CardHeader>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
      </CarouselViewport>
      <div className="flex flex-col items-center gap-2">
        <CarouselPrevious />
        <CarouselIndicatorGroup />
        <CarouselNext />
      </div>
    </Carousel>
  );
}
