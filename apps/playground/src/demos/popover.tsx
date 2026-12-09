import {
  Button,
  createPopoverController,
  Field,
  FieldLabel,
  Input,
  Popover,
  PopoverArrow,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverShortcut,
  PopoverTitle,
  PopoverTrigger,
  Textarea,
} from "@roop/ui";
import { useState } from "react";

const sides = ["top", "right", "bottom", "left"] as const;

type Member = { name: string; role: string };

const members: Member[] = [
  { name: "Ada Lovelace", role: "Owner" },
  { name: "Grace Hopper", role: "Editor" },
  { name: "Alan Turing", role: "Viewer" },
];

// Rows outside the popover open it through one controller, each passing its member as the payload.
const memberPopover = createPopoverController<Member>();

export function PopoverDemo() {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("none yet");
  const [modal, setModal] = useState<boolean | "trap-focus">(false);
  const [note, setNote] = useState("");
  return (
    <section className="flex max-w-xl flex-col gap-10">
      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">default</h2>
        <div className="flex flex-wrap gap-3">
          <Popover>
            <PopoverTrigger>Share</PopoverTrigger>
            <PopoverContent>
              <PopoverHeader>
                <PopoverTitle>Share this page</PopoverTitle>
                <PopoverDescription>Anyone with the link can view it.</PopoverDescription>
              </PopoverHeader>
              <Field>
                <FieldLabel>Link</FieldLabel>
                <Input defaultValue="https://roop.dev/r/popover" readOnly />
              </Field>
              <div className="flex justify-end gap-2">
                <PopoverClose>Cancel</PopoverClose>
                <PopoverClose variant="default">Copy link</PopoverClose>
              </div>
            </PopoverContent>
          </Popover>
          <Popover>
            <PopoverTrigger variant="ghost">About</PopoverTrigger>
            <PopoverContent>
              <PopoverHeader>
                <PopoverTitle>About roop</PopoverTitle>
                <PopoverDescription>
                  Components on shadcn&apos;s tokens, built on ui-sdk primitives.
                </PopoverDescription>
              </PopoverHeader>
              <PopoverClose />
            </PopoverContent>
          </Popover>
          <Popover>
            <PopoverTrigger disabled>Disabled</PopoverTrigger>
            <PopoverContent>Never opens.</PopoverContent>
          </Popover>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">side, align and arrow</h2>
        <div className="flex flex-wrap gap-3">
          {sides.map((side) => (
            <Popover key={side}>
              <PopoverTrigger>{side[0]?.toUpperCase() + side.slice(1)}</PopoverTrigger>
              <PopoverContent side={side} sideOffset={10} className="w-56">
                <PopoverArrow />
                <PopoverDescription>
                  Opens on the {side}, and flips when there&apos;s no room.
                </PopoverDescription>
              </PopoverContent>
            </Popover>
          ))}
          <Popover>
            <PopoverTrigger>Start aligned</PopoverTrigger>
            <PopoverContent align="start" sideOffset={10} className="w-56">
              <PopoverArrow />
              <PopoverDescription>Lines up with the trigger&apos;s start edge.</PopoverDescription>
            </PopoverContent>
          </Popover>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">form with a corner close</h2>
        <Popover>
          <PopoverTrigger className="self-start">Dimensions</PopoverTrigger>
          <PopoverContent align="start" className="w-80">
            <PopoverHeader>
              <PopoverTitle>Dimensions</PopoverTitle>
              <PopoverDescription>Set the size of the layer.</PopoverDescription>
            </PopoverHeader>
            <div className="grid grid-cols-2 gap-3">
              <Field>
                <FieldLabel>Width</FieldLabel>
                <Input defaultValue="100%" />
              </Field>
              <Field>
                <FieldLabel>Height</FieldLabel>
                <Input defaultValue="25px" />
              </Field>
            </div>
            <PopoverClose />
          </PopoverContent>
        </Popover>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">controlled</h2>
        <div className="flex flex-wrap items-center gap-3">
          <Popover
            open={open}
            onOpenChange={(next, details) => {
              setOpen(next);
              setReason(details.reason);
            }}
          >
            <PopoverTrigger>Notifications</PopoverTrigger>
            <PopoverContent>
              <PopoverHeader>
                <PopoverTitle>Notifications</PopoverTitle>
                <PopoverDescription>You&apos;re all caught up.</PopoverDescription>
              </PopoverHeader>
              <PopoverClose className="self-end">Done</PopoverClose>
            </PopoverContent>
          </Popover>
          <Button variant="ghost" onClick={() => setOpen(true)}>
            Open from outside
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">
          {open ? "Open" : "Closed"}, last change: {reason}
        </p>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">modal</h2>
        <div className="flex flex-wrap items-center gap-2">
          {([false, "trap-focus", true] as const).map((value) => (
            <Button
              key={String(value)}
              size="sm"
              variant={modal === value ? "secondary" : "ghost"}
              aria-pressed={modal === value}
              onClick={() => setModal(value)}
            >
              {String(value)}
            </Button>
          ))}
        </div>
        <Popover modal={modal}>
          <PopoverTrigger className="self-start">Rename</PopoverTrigger>
          <PopoverContent align="start">
            <PopoverHeader>
              <PopoverTitle>Rename project</PopoverTitle>
              <PopoverDescription>
                {modal === true
                  ? "The page is inert and won't scroll until this closes."
                  : modal === "trap-focus"
                    ? "Tab stays inside; the page still scrolls."
                    : "Tab out, or click away, and it closes."}
              </PopoverDescription>
            </PopoverHeader>
            <Field>
              <FieldLabel>Name</FieldLabel>
              <Input defaultValue="roop" />
            </Field>
            <div className="flex justify-end gap-2">
              <PopoverClose>Cancel</PopoverClose>
              <PopoverClose variant="default">Save</PopoverClose>
            </div>
          </PopoverContent>
        </Popover>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">
          open on hover and keyboard shortcut
        </h2>
        <div className="flex flex-wrap gap-3">
          <Popover openOnHover delay={200} closeDelay={150}>
            <PopoverTrigger variant="link">@ada</PopoverTrigger>
            <PopoverContent sideOffset={10}>
              <PopoverArrow />
              <PopoverHeader>
                <PopoverTitle>Ada Lovelace</PopoverTitle>
                <PopoverDescription>
                  Wrote the first program. Rest the pointer on the name, or press it.
                </PopoverDescription>
              </PopoverHeader>
            </PopoverContent>
          </Popover>
          <Popover>
            <PopoverTrigger shortcut="mod+i">
              Info
              <PopoverShortcut />
            </PopoverTrigger>
            <PopoverContent>
              <PopoverHeader>
                <PopoverTitle>Keyboard shortcut</PopoverTitle>
                <PopoverDescription>
                  Press the shortcut again to close, or Escape.
                </PopoverDescription>
              </PopoverHeader>
            </PopoverContent>
          </Popover>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">
          triggers outside the popover, with a payload
        </h2>
        <ul className="flex flex-col divide-y rounded-lg border">
          {members.map((member) => (
            <li key={member.name} className="flex items-center justify-between gap-3 px-3 py-2">
              <span className="text-sm">{member.name}</span>
              <PopoverTrigger controller={memberPopover} payload={member} variant="ghost" size="sm">
                {member.role}
              </PopoverTrigger>
            </li>
          ))}
        </ul>
        <Popover controller={memberPopover}>
          <PopoverContent<Member> side="left" align="start">
            {(state) => (
              <>
                <PopoverHeader>
                  <PopoverTitle>{state.payload?.name}</PopoverTitle>
                  <PopoverDescription>
                    Currently {state.payload?.role.toLowerCase()}.
                  </PopoverDescription>
                </PopoverHeader>
                <div className="flex flex-col gap-1">
                  {["Owner", "Editor", "Viewer"].map((role) => (
                    <PopoverClose
                      key={role}
                      variant={state.payload?.role === role ? "secondary" : "ghost"}
                      className="justify-start"
                    >
                      {role}
                    </PopoverClose>
                  ))}
                </div>
              </>
            )}
          </PopoverContent>
        </Popover>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">
          keep open while editing, and sheet
        </h2>
        <div className="flex flex-wrap gap-3">
          <Popover dismissible={note === ""}>
            <PopoverTrigger>Add note</PopoverTrigger>
            <PopoverContent>
              <PopoverHeader>
                <PopoverTitle>Note</PopoverTitle>
                <PopoverDescription>
                  Once you type, Escape and outside presses no longer close it.
                </PopoverDescription>
              </PopoverHeader>
              <Field>
                <FieldLabel>Note</FieldLabel>
                <Textarea value={note} onChange={(event) => setNote(event.target.value)} />
              </Field>
              <div className="flex justify-end gap-2">
                <PopoverClose onClick={() => setNote("")}>Discard</PopoverClose>
                <PopoverClose variant="default" onClick={() => setNote("")}>
                  Save
                </PopoverClose>
              </div>
            </PopoverContent>
          </Popover>
          <Popover presentation="sheet">
            <PopoverTrigger>Open as a sheet</PopoverTrigger>
            <PopoverContent>
              <PopoverHeader>
                <PopoverTitle>Filters</PopoverTitle>
                <PopoverDescription>
                  Slides up from the bottom. Swipe it down, press Escape or the dimmed page to
                  close. With presentation "auto" it does this on small touch screens only.
                </PopoverDescription>
              </PopoverHeader>
              <PopoverClose className="self-end">Done</PopoverClose>
            </PopoverContent>
          </Popover>
        </div>
      </div>
    </section>
  );
}
