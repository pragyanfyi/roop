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

const quotes = [
  { text: "Setup took an afternoon, not a sprint.", by: "Priya, platform lead" },
  { text: "Our support queue dropped by a third.", by: "Tom, head of support" },
  { text: "The first tool the whole team opens every day.", by: "Ana, designer" },
];

export default function CarouselLoop() {
  return (
    <Carousel aria-label="What customers say" loop className="max-w-md">
      <div className="flex items-center gap-2">
        <CarouselPrevious />
        <CarouselViewport className="flex-1">
          <CarouselContent>
            {quotes.map((quote) => (
              <CarouselItem key={quote.by}>
                <Card size="sm">
                  <CardHeader>
                    <CardTitle>“{quote.text}”</CardTitle>
                    <CardDescription>{quote.by}</CardDescription>
                  </CardHeader>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
        </CarouselViewport>
        <CarouselNext />
      </div>
      <CarouselIndicatorGroup />
    </Carousel>
  );
}
