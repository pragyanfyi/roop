import {
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerDescription,
  DrawerHandle,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@roop/ui";

const places = [
  "Blue Bottle Coffee",
  "Tartine Bakery",
  "Dolores Park",
  "Ferry Building",
  "Golden Gate Park",
  "Mission Dolores",
  "Ocean Beach",
  "Lands End",
  "Coit Tower",
  "Twin Peaks",
  "Japanese Tea Garden",
  "Palace of Fine Arts",
  "Alamo Square",
  "Baker Beach",
  "Sutro Baths",
  "Presidio",
];

export default function DrawerSnapPoints() {
  return (
    <Drawer snapPoints={[0.4, "content"]}>
      <DrawerTrigger>Nearby places</DrawerTrigger>
      <DrawerContent className="h-5/6">
        <DrawerHandle />
        <div className="mx-auto flex min-h-0 w-full max-w-md flex-1 flex-col">
          <DrawerHeader>
            <DrawerTitle>Nearby places</DrawerTitle>
            <DrawerDescription>Drag up for the full list.</DrawerDescription>
          </DrawerHeader>
          <DrawerBody>
            <ul className="divide-y">
              {places.map((place) => (
                <li key={place} className="py-3 text-sm">
                  {place}
                </li>
              ))}
            </ul>
          </DrawerBody>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
