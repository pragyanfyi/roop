"use client";

import {
  Button,
  createDrawerController,
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerGrip,
  DrawerHeader,
  DrawerTitle,
} from "@roop/ui";
import * as React from "react";

const photoActions = createDrawerController<undefined, string>();

export default function DrawerActionSheet() {
  const [choice, setChoice] = React.useState("Nothing chosen yet");

  async function choose() {
    const { returnValue } = await photoActions.open();
    setChoice(returnValue ? `Chose ${returnValue}` : "Canceled");
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <Button variant="outline" onClick={choose}>
        Photo options
      </Button>
      <p role="status" className="text-sm text-muted-foreground">
        {choice}
      </p>
      <Drawer controller={photoActions}>
        <DrawerContent>
          <DrawerGrip />
          <div className="mx-auto w-full max-w-md">
            <DrawerHeader>
              <DrawerTitle>Beach.jpg</DrawerTitle>
              <DrawerDescription>Taken today at 9:41</DrawerDescription>
            </DrawerHeader>
            <DrawerFooter>
              <DrawerClose value="Share">Share</DrawerClose>
              <DrawerClose value="Duplicate">Duplicate</DrawerClose>
              <DrawerClose value="Delete" variant="destructive">
                Delete
              </DrawerClose>
              <DrawerClose variant="ghost">Cancel</DrawerClose>
            </DrawerFooter>
          </div>
        </DrawerContent>
      </Drawer>
    </div>
  );
}
