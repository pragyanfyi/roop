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

const products = [
  { name: "Canvas tote", price: "$38" },
  { name: "Wool beanie", price: "$24" },
  { name: "Field notebook", price: "$12" },
  { name: "Enamel mug", price: "$18" },
  { name: "Trail socks", price: "$16" },
  { name: "Cotton cap", price: "$28" },
];

export default function CarouselSeveral() {
  return (
    <Carousel aria-label="New arrivals" slidesPerPage="auto" className="max-w-md">
      <CarouselViewport>
        <CarouselContent>
          {products.map((product) => (
            <CarouselItem key={product.name} className="basis-1/2 sm:basis-1/3">
              <Card size="sm" className="h-full">
                <CardHeader>
                  <CardTitle>{product.name}</CardTitle>
                  <CardDescription>{product.price}</CardDescription>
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
