"use client";

import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHandle,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  Field,
  FieldLabel,
  Switch,
} from "@roop/ui";

export default function DrawerNonModal() {
  return (
    <div className="flex flex-col items-center gap-6">
      <Field orientation="horizontal">
        <Switch defaultChecked />
        <FieldLabel>Show traffic</FieldLabel>
      </Field>
      <Drawer snapPoints={["10rem", "content"]} modalAbove="10rem">
        <DrawerTrigger>Directions</DrawerTrigger>
        <DrawerContent>
          {({ interactive }) => (
            <>
              <DrawerHandle />
              <div className="mx-auto w-full max-w-md">
                <DrawerHeader>
                  <DrawerTitle>To Dolores Park</DrawerTitle>
                  <DrawerDescription>
                    {interactive
                      ? "12 min walk. The page behind still works."
                      : "12 min walk. Drag down to use the page."}
                  </DrawerDescription>
                </DrawerHeader>
                <ol className="flex flex-col gap-3 px-4 py-6 text-sm">
                  <li>Head north on Valencia Street.</li>
                  <li>Turn left onto 18th Street.</li>
                  <li>Arrive at the park on your left.</li>
                </ol>
                <DrawerFooter>
                  <DrawerClose>Done</DrawerClose>
                </DrawerFooter>
              </div>
            </>
          )}
        </DrawerContent>
      </Drawer>
    </div>
  );
}
