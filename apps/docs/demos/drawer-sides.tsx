import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerGrip,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@roop/ui";

const sides = [
  { side: "top", label: "Top" },
  { side: "end", label: "End" },
  { side: "bottom", label: "Bottom" },
  { side: "start", label: "Start" },
] as const;

export default function DrawerSides() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {sides.map(({ side, label }) => (
        <Drawer key={side} side={side}>
          <DrawerTrigger>{label}</DrawerTrigger>
          <DrawerContent>
            <DrawerGrip />
            <DrawerHeader>
              <DrawerTitle>Notifications</DrawerTitle>
              <DrawerDescription>You're all caught up.</DrawerDescription>
            </DrawerHeader>
            <DrawerFooter>
              <DrawerClose>Close</DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      ))}
    </div>
  );
}
