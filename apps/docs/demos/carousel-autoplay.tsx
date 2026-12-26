import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  Carousel,
  CarouselContent,
  CarouselIndicatorGroup,
  CarouselItem,
  CarouselPlayToggle,
  CarouselViewport,
} from "@roop/ui";

const news = [
  { title: "Offline mode is here", about: "Keep working on a plane or a train." },
  { title: "Shared folders", about: "Give a whole team access in one step." },
  { title: "Faster search", about: "Results as you type, across every file." },
];

export default function CarouselAutoplay() {
  return (
    <Carousel aria-label="What's new" defaultPlaying interval={5000} className="max-w-xs">
      <div className="flex items-center justify-between gap-4">
        <CarouselPlayToggle />
        <CarouselIndicatorGroup />
      </div>
      <CarouselViewport>
        <CarouselContent>
          {news.map((item) => (
            <CarouselItem key={item.title}>
              <Card size="sm">
                <CardHeader>
                  <CardTitle>{item.title}</CardTitle>
                  <CardDescription>{item.about}</CardDescription>
                </CardHeader>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
      </CarouselViewport>
    </Carousel>
  );
}
