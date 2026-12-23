import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Carousel,
  CarouselContent,
  CarouselIndicatorGroup,
  CarouselItem,
  CarouselNext,
  CarouselPlayToggle,
  CarouselPrevious,
  type CarouselProps,
  CarouselViewport,
  cn,
  createCarouselController,
} from "@roop/ui";
import { type ReactNode, useState } from "react";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col gap-3">
      <h2 className="text-sm font-medium text-muted-foreground">{title}</h2>
      {children}
    </div>
  );
}

function Note({ children }: { children: ReactNode }) {
  return <p className="text-sm text-muted-foreground">{children}</p>;
}

type Place = { name: string; about: string; tint: string };

const places: Place[] = [
  { name: "Dunes", about: "Sand that moves with the wind", tint: "bg-chart-1" },
  { name: "Forest", about: "Old pines and a quiet trail", tint: "bg-chart-2" },
  { name: "Glacier", about: "Blue ice above the valley", tint: "bg-chart-3" },
  { name: "Canyon", about: "Red walls cut by a river", tint: "bg-chart-4" },
  { name: "Meadow", about: "Tall grass and wildflowers", tint: "bg-chart-5" },
  { name: "Harbor", about: "Boats in before the storm", tint: "bg-chart-2" },
];

function PlaceCard({ place, action }: { place: Place; action?: boolean }) {
  return (
    <Card size="sm" className="h-full">
      <CardContent>
        <div className={cn("h-28 rounded-lg", place.tint)} />
      </CardContent>
      <CardHeader>
        <CardTitle>{place.name}</CardTitle>
        <CardDescription>{place.about}</CardDescription>
      </CardHeader>
      {action && (
        <CardFooter>
          <Button variant="outline" size="sm">
            Visit {place.name}
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}

// `view` says how much of the viewport each slide takes.
function Slides({
  view = "full",
  action,
}: {
  view?: "full" | "peek" | "half" | "thirds" | "strip";
  action?: boolean;
}) {
  return (
    <CarouselViewport>
      <CarouselContent>
        {places.map((place) => (
          <CarouselItem
            key={place.name}
            className={cn(
              view === "peek" && "basis-3/4",
              view === "half" && "basis-1/2",
              view === "thirds" && "basis-1/2 sm:basis-1/3",
              view === "strip" && "basis-2/5",
            )}
          >
            <PlaceCard place={place} action={action} />
          </CarouselItem>
        ))}
      </CarouselContent>
    </CarouselViewport>
  );
}

// The dots between Previous and Next, under the slides.
function Controls() {
  return (
    <div className="flex items-center justify-between gap-4">
      <CarouselPrevious />
      <CarouselIndicatorGroup />
      <CarouselNext />
    </div>
  );
}

function ControlledCarousel() {
  const [page, setPage] = useState(1);
  const [message, setMessage] = useState("Move the slides to see why the page changed.");
  const onPageChange: CarouselProps["onPageChange"] = (next, details) => {
    setPage(next);
    setMessage(`Page ${next}, because of ${details.reason}.`);
  };
  return (
    <>
      <div className="flex flex-wrap gap-2">
        {places.map((place, index) => (
          <Button
            key={place.name}
            size="sm"
            variant={page === index + 1 ? "default" : "outline"}
            aria-pressed={page === index + 1}
            onClick={() => setPage(index + 1)}
          >
            {place.name}
          </Button>
        ))}
      </div>
      <Carousel aria-label="Controlled places" page={page} onPageChange={onPageChange}>
        <Slides />
      </Carousel>
      <p role="status" className="text-sm text-muted-foreground">
        {message}
      </p>
    </>
  );
}

const headerCarousel = createCarouselController();

function ControllerCarousel() {
  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <h3 className="font-medium">Places to go</h3>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={() => headerCarousel.setPage(1)}>
            Start over
          </Button>
          <CarouselPrevious controller={headerCarousel} variant="secondary" />
          <CarouselNext controller={headerCarousel} variant="secondary" />
        </div>
      </div>
      <Carousel
        aria-label="Places to go"
        controller={headerCarousel}
        slidesPerPage="auto"
        drag={false}
      >
        <Slides view="half" />
      </Carousel>
    </>
  );
}

function GridCarousel() {
  const [grid, setGrid] = useState(false);
  return (
    <>
      <Button
        variant="outline"
        size="sm"
        className="self-start"
        aria-pressed={grid}
        onClick={() => setGrid(!grid)}
      >
        Show as a grid
      </Button>
      <Carousel aria-label="Places, as a carousel or a grid" disabled={grid}>
        <CarouselViewport>
          <CarouselContent className={cn(grid && "grid grid-cols-2")}>
            {places.slice(0, 4).map((place) => (
              <CarouselItem key={place.name} className="basis-1/2">
                <PlaceCard place={place} />
              </CarouselItem>
            ))}
          </CarouselContent>
        </CarouselViewport>
        <Controls />
      </Carousel>
    </>
  );
}

export function CarouselDemo() {
  return (
    <div className="flex w-full min-w-0 max-w-xl flex-col gap-10">
      <Section title="Default">
        <Carousel aria-label="Places">
          <Slides action />
          <Controls />
        </Carousel>
        <Note>
          Swipe, scroll or drag the slides, press the buttons or dots, or focus the slides and use
          the arrow keys, Home and End.
        </Note>
      </Section>
      <Section title="Buttons beside the slides, looping">
        <Carousel aria-label="Looping places" loop>
          <div className="flex items-center gap-5">
            <CarouselPrevious />
            <div className="min-w-0 flex-1">
              <Slides />
            </div>
            <CarouselNext />
          </div>
          <CarouselIndicatorGroup />
        </Carousel>
      </Section>
      <Section title="Rotates on its own">
        <Carousel aria-label="Rotating places" defaultPlaying interval={4000}>
          <div className="flex items-center justify-between gap-4">
            <CarouselPlayToggle />
            <CarouselIndicatorGroup />
          </div>
          <Slides />
        </Carousel>
        <Note>
          It pauses under the mouse and stops once you move it or tab into it. With reduced motion
          it waits for the play button.
        </Note>
      </Section>
      <Section title="Several slides to a view, two or three to a page">
        <Carousel aria-label="Several places" slidesPerPage="auto">
          <Slides view="thirds" />
          <Controls />
        </Carousel>
      </Section>
      <Section title="Centered, with neighbors peeking in">
        <Carousel aria-label="Centered places" align="center" loop defaultPage={2}>
          <Slides view="peek" />
          <Controls />
        </Carousel>
        <Note>Press a neighbor to bring it to the middle.</Note>
      </Section>
      <Section title="Vertical">
        <Carousel aria-label="Vertical places" orientation="vertical">
          <CarouselViewport className="h-64">
            <CarouselContent>
              {places.map((place) => (
                <CarouselItem key={place.name}>
                  <PlaceCard place={place} />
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
      </Section>
      <Section title="Controlled">
        <ControlledCarousel />
      </Section>
      <Section title="Paged from outside with a controller, no dragging">
        <ControllerCarousel />
      </Section>
      <Section title="Coasting swipes">
        <Carousel aria-label="Coasting places" dragFree slidesPerPage="auto">
          <Slides view="strip" />
        </Carousel>
      </Section>
      <Section title="Turned off as a grid">
        <GridCarousel />
      </Section>
      <Section title="Right to left">
        <div dir="rtl" className="min-w-0">
          <Carousel aria-label="أماكن" loop>
            <Slides view="half" />
            <Controls />
          </Carousel>
        </div>
      </Section>
    </div>
  );
}
