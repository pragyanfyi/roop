import {
  Button,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  createDrawerController,
  Drawer,
  DrawerBackdrop,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerGrip,
  DrawerHandle,
  DrawerHeader,
  DrawerOutlet,
  DrawerShortcut,
  type DrawerSide,
  DrawerTitle,
  DrawerTrigger,
  Field,
  FieldLabel,
  Input,
  Switch,
  Textarea,
} from "@roop/ui";
import { useState } from "react";

const sides: { side: DrawerSide; label: string }[] = [
  { side: "bottom", label: "Bottom" },
  { side: "top", label: "Top" },
  { side: "left", label: "Left" },
  { side: "right", label: "Right" },
  { side: "start", label: "Start" },
  { side: "end", label: "End" },
];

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
];

const people = [
  { id: "ada", name: "Ada Lovelace", role: "Engineer" },
  { id: "grace", name: "Grace Hopper", role: "Rear admiral" },
  { id: "alan", name: "Alan Turing", role: "Mathematician" },
];

type Person = (typeof people)[number];

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Header, a short body and the footer's actions, shared by the side examples.
function Sheet({ title }: { title: string }) {
  return (
    <>
      <DrawerBackdrop />
      <DrawerContent>
        <DrawerGrip />
        <DrawerHeader>
          <DrawerTitle>{title}</DrawerTitle>
          <DrawerDescription>Drag or flick it toward its edge to dismiss it.</DrawerDescription>
        </DrawerHeader>
        <DrawerBody>
          <p className="text-sm text-muted-foreground">
            Escape, a press on the backdrop and the buttons below close it too. Focus stays inside
            until it does, then goes back to the button that opened it.
          </p>
        </DrawerBody>
        <DrawerFooter>
          <DrawerClose variant="default">Done</DrawerClose>
          <DrawerClose>Cancel</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </>
  );
}

export function DrawerDemo() {
  return (
    <section className="flex max-w-lg flex-col gap-10">
      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">default</h2>
        <div className="flex flex-wrap gap-3">
          <Drawer>
            <DrawerTrigger>Edit profile</DrawerTrigger>
            <DrawerBackdrop />
            <DrawerContent>
              <DrawerGrip />
              <div className="flex items-start gap-2 pe-4">
                <DrawerHeader className="flex-1">
                  <DrawerTitle>Edit profile</DrawerTitle>
                  <DrawerDescription>Changes show on your public page.</DrawerDescription>
                </DrawerHeader>
                <DrawerClose className="mt-3" />
              </div>
              <DrawerBody>
                <div className="flex flex-col gap-4">
                  <Field>
                    <FieldLabel>Name</FieldLabel>
                    <Input defaultValue="Ada Lovelace" />
                  </Field>
                  <Field>
                    <FieldLabel>Bio</FieldLabel>
                    <Textarea defaultValue="Wrote the first program." />
                  </Field>
                </div>
              </DrawerBody>
              <DrawerFooter>
                <DrawerClose variant="default" value="save">
                  Save
                </DrawerClose>
                <DrawerClose>Cancel</DrawerClose>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
          <Drawer>
            <DrawerTrigger variant="ghost" shortcut="mod+j">
              Shortcuts
              <DrawerShortcut />
            </DrawerTrigger>
            <Sheet title="Opened with a shortcut" />
          </Drawer>
          <Drawer>
            <DrawerTrigger disabled>Disabled</DrawerTrigger>
            <Sheet title="Never opens" />
          </Drawer>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">sides</h2>
        <div className="flex flex-wrap gap-3">
          {sides.map(({ side, label }) => (
            <Drawer key={side} side={side}>
              <DrawerTrigger>{label}</DrawerTrigger>
              <Sheet title={`From the ${label.toLowerCase()}`} />
            </Drawer>
          ))}
        </div>
        <p className="text-sm text-muted-foreground">
          Start and end follow the writing direction: start is the left here, the right in a
          right-to-left page.
        </p>
      </div>

      <SnapPointsExample />
      <ControlledExample />
      <UnsavedChangesExample />
      <ControllerExample />
      <NonModalExample />
      <OutletExample />
    </section>
  );
}

// A sheet that rests at 40% of the screen or at its full height, five sixths of it. The handle
// steps between them: press it, or focus it and use the arrow keys, Home and End.
function SnapPointsExample() {
  const [snapPoint, setSnapPoint] = useState<string>("0.4");
  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-sm font-medium text-muted-foreground">snap points and handle</h2>
      <div className="flex flex-wrap items-center gap-3">
        <Drawer
          snapPoints={[0.4, "content"]}
          onSnapPointChange={(point) => setSnapPoint(String(point))}
        >
          <DrawerTrigger>Nearby places</DrawerTrigger>
          <DrawerBackdrop />
          <DrawerContent className="h-5/6">
            <DrawerHandle />
            <DrawerHeader>
              <DrawerTitle>Nearby places</DrawerTitle>
              <DrawerDescription>Drag up for the full list.</DrawerDescription>
            </DrawerHeader>
            <DrawerBody>
              <ul className="flex flex-col divide-y">
                {places.map((place) => (
                  <li key={place} className="py-3 text-sm">
                    {place}
                  </li>
                ))}
              </ul>
            </DrawerBody>
          </DrawerContent>
        </Drawer>
        <span className="text-sm text-muted-foreground">Rests at {snapPoint}</span>
      </div>
    </div>
  );
}

function ControlledExample() {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-sm font-medium text-muted-foreground">controlled</h2>
      <div className="flex flex-wrap items-center gap-3">
        <Button variant="secondary" onClick={() => setOpen(true)}>
          Open from outside
        </Button>
        <span className="text-sm text-muted-foreground">{open ? "Open" : "Closed"}</span>
      </div>
      <Drawer open={open} onOpenChange={setOpen} side="right">
        <Sheet title="Controlled" />
      </Drawer>
    </div>
  );
}

// Not dismissible while the draft has text: Escape, the backdrop and a swipe are refused, the sheet
// springs back, and the attempt asks first. Saving takes a moment, and keeps the sheet open,
// its button pending, until it's done.
function UnsavedChangesExample() {
  const [draft, setDraft] = useState("");
  const [warning, setWarning] = useState(false);
  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-sm font-medium text-muted-foreground">
        unsaved changes and pending close
      </h2>
      <Drawer
        dismissible={draft === ""}
        onDismissAttempt={() => setWarning(true)}
        onOpenChange={(open) => {
          if (!open) {
            setDraft("");
            setWarning(false);
          }
        }}
      >
        <DrawerTrigger className="self-start">Write a note</DrawerTrigger>
        <DrawerBackdrop />
        <DrawerContent>
          <DrawerGrip />
          <DrawerHeader>
            <DrawerTitle>New note</DrawerTitle>
            <DrawerDescription>
              {warning
                ? "You have unsaved text. Save it or discard it to close."
                : "Type something, then try Escape or swiping it away."}
            </DrawerDescription>
          </DrawerHeader>
          <DrawerBody>
            <Textarea
              aria-label="Note"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
            />
          </DrawerBody>
          <DrawerFooter>
            <DrawerClose variant="default" action={() => wait(1200)}>
              Save
            </DrawerClose>
            <DrawerClose variant="destructive">Discard</DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </div>
  );
}

// One drawer for every row: each row's trigger connects through the controller and hands the
// content its person as the payload.
function ControllerExample() {
  const [controller] = useState(() => createDrawerController<Person>());
  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-sm font-medium text-muted-foreground">controller and payload</h2>
      <ul className="flex flex-col divide-y rounded-lg border">
        {people.map((person) => (
          <li key={person.id} className="flex items-center justify-between gap-3 px-4 py-2">
            <span className="text-sm">{person.name}</span>
            <DrawerTrigger controller={controller} payload={person} variant="ghost" size="sm">
              View
            </DrawerTrigger>
          </li>
        ))}
      </ul>
      <Drawer controller={controller} side="end">
        <DrawerBackdrop />
        <DrawerContent>
          {({ payload }) => {
            const person = payload as Person | undefined;
            return (
              <>
                <DrawerHeader>
                  <DrawerTitle>{person?.name}</DrawerTitle>
                  <DrawerDescription>{person?.role}</DrawerDescription>
                </DrawerHeader>
                <DrawerFooter>
                  <DrawerClose>Close</DrawerClose>
                </DrawerFooter>
              </>
            );
          }}
        </DrawerContent>
      </Drawer>
    </div>
  );
}

// Below its top snap point the page stays usable and undimmed, like a map's sheet; dragged up to the
// top it turns modal. `modal={false}` would keep it beside the page at every size.
function NonModalExample() {
  const [notify, setNotify] = useState(true);
  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-sm font-medium text-muted-foreground">modal only above a snap point</h2>
      <div className="flex flex-wrap items-center gap-3">
        <Drawer snapPoints={["10rem", "content"]} modalAbove="10rem">
          <DrawerTrigger>Now playing</DrawerTrigger>
          <DrawerBackdrop />
          <DrawerContent className="h-5/6">
            <DrawerHandle />
            <DrawerHeader>
              <DrawerTitle>Now playing</DrawerTitle>
              <DrawerDescription>
                The page above stays usable until you drag this up.
              </DrawerDescription>
            </DrawerHeader>
            <DrawerFooter>
              <DrawerClose>Close</DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
        <label className="flex items-center gap-2 text-sm">
          <Switch checked={notify} onCheckedChange={setNotify} />
          Still clickable
        </label>
      </div>
    </div>
  );
}

// The card follows the drawer through the outlet's keyframes, scaling back as the sheet rises.
function OutletExample() {
  const [controller] = useState(() => createDrawerController());
  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-sm font-medium text-muted-foreground">outlet</h2>
      <DrawerOutlet controller={controller} keyframes={{ scale: [1, 0.94] }}>
        <Card>
          <CardHeader>
            <CardTitle>Behind the drawer</CardTitle>
            <CardDescription>This card scales back while the drawer is open.</CardDescription>
          </CardHeader>
        </Card>
      </DrawerOutlet>
      <Drawer controller={controller}>
        <DrawerTrigger className="self-start">Open over the card</DrawerTrigger>
        <Sheet title="With an outlet" />
      </Drawer>
    </div>
  );
}
