import {
  Card,
  CardContent,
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
  cn,
} from "@roop/ui";

const trails = [
  { name: "Ridge Loop", about: "6.2 km, a steady climb", tint: "bg-chart-1" },
  { name: "Cedar Falls", about: "3.8 km, shaded the whole way", tint: "bg-chart-2" },
  { name: "Lakeshore", about: "9.5 km, flat and open", tint: "bg-chart-3" },
  { name: "Summit Path", about: "12 km, the view at the top", tint: "bg-chart-4" },
];

export default function CarouselDemo() {
  return (
    <Carousel aria-label="Trails" className="max-w-xs">
      <CarouselViewport>
        <CarouselContent>
          {trails.map((trail) => (
            <CarouselItem key={trail.name}>
              <Card size="sm">
                <CardContent>
                  <div className={cn("h-24 rounded-md", trail.tint)} />
                </CardContent>
                <CardHeader>
                  <CardTitle>{trail.name}</CardTitle>
                  <CardDescription>{trail.about}</CardDescription>
                </CardHeader>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
      </CarouselViewport>
      <div className="flex items-center justify-between gap-4">
        <CarouselPrevious />
        <CarouselIndicatorGroup />
        <CarouselNext />
      </div>
    </Carousel>
  );
}
