import {
  Button,
  createDialogController,
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  type DialogContentProps,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogShortcut,
  DialogTitle,
  DialogTrigger,
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  Input,
  Switch,
  Textarea,
} from "@roop/ui";
import { useState } from "react";

const sizes = ["sm", "md", "lg", "xl", "full"] as const satisfies DialogContentProps["size"][];

const sections = [
  "Using the service",
  "Your account",
  "Content you share",
  "Privacy",
  "Payments and refunds",
  "Ending these terms",
  "Changes to these terms",
  "Contact",
];

const files = ["roadmap.md", "budget.xlsx", "launch-notes.txt"];

// One dialog for every row: each row's trigger passes its file name as the payload, and the
// content reads it.
const rename = createDialogController<string>();

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function DialogDemo() {
  const [saved, setSaved] = useState("Not saved yet");
  const [open, setOpen] = useState(false);
  const [log, setLog] = useState("Closed");
  const [dirty, setDirty] = useState(false);
  const [asking, setAsking] = useState(false);

  return (
    <section className="flex max-w-xl flex-col gap-10">
      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">form</h2>
        <Dialog
          onOpenChange={(next, details) => {
            if (!next) setSaved(details.returnValue ? `Saved (${details.returnValue})` : "Closed");
          }}
        >
          <DialogTrigger className="self-start">Edit profile</DialogTrigger>
          <DialogContent>
            {/* `method="dialog"` closes the dialog on a valid submit; the button's value comes
            back as `returnValue`. `contents` lets the header, body and footer lay out as the
            content's own children. */}
            <form method="dialog" className="contents">
              <DialogHeader>
                <DialogTitle>Edit profile</DialogTitle>
                <DialogDescription>
                  Change how others see you. Save when you're done.
                </DialogDescription>
              </DialogHeader>
              <DialogBody>
                <FieldGroup>
                  <Field>
                    <FieldLabel>Name</FieldLabel>
                    <Input name="name" defaultValue="Ada Lovelace" required />
                  </Field>
                  <Field>
                    <FieldLabel>Username</FieldLabel>
                    <Input name="username" defaultValue="@ada" required />
                    <FieldDescription>Letters, numbers and dashes.</FieldDescription>
                  </Field>
                </FieldGroup>
              </DialogBody>
              <DialogFooter bordered>
                <DialogClose>Cancel</DialogClose>
                <Button type="submit" value="profile">
                  Save changes
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
        <p className="text-sm text-muted-foreground">{saved}</p>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">sizes</h2>
        <div className="flex flex-wrap gap-2">
          {sizes.map((size) => (
            <Dialog key={size}>
              <DialogTrigger>{size}</DialogTrigger>
              <DialogContent size={size}>
                <DialogHeader>
                  <DialogTitle>Size {size}</DialogTitle>
                  <DialogDescription>
                    {size === "full"
                      ? "Fills the screen, but for a gutter."
                      : "The width steps up from sm to xl."}
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter className="mt-auto">
                  <DialogClose variant="default">Done</DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">scrolling body</h2>
        <Dialog>
          <DialogTrigger className="self-start">Read the terms</DialogTrigger>
          <DialogContent initialFocus="content">
            <DialogHeader bordered>
              <DialogTitle>Terms of service</DialogTitle>
              <DialogDescription>Last updated October 16, 2026.</DialogDescription>
            </DialogHeader>
            <DialogBody>
              <div className="flex flex-col gap-4">
                {sections.map((section) => (
                  <div key={section} className="flex flex-col gap-1">
                    <h3 className="font-medium">{section}</h3>
                    <p className="text-muted-foreground">
                      These terms explain what you can expect from us and what we expect from you.
                      Read them carefully: by using the service you agree to them. If something here
                      is unclear, write to us and we'll explain it in plain words.
                    </p>
                  </div>
                ))}
              </div>
            </DialogBody>
            <DialogFooter bordered>
              <DialogClose>Decline</DialogClose>
              <DialogClose variant="default">Accept</DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">controlled</h2>
        <div className="flex items-center gap-3">
          <Switch checked={open} onCheckedChange={setOpen} aria-label="Open the dialog" />
          <span className="text-sm text-muted-foreground">{log}</span>
        </div>
        <Dialog
          open={open}
          onOpenChange={(next, details) => {
            setOpen(next);
            setLog(`${next ? "Opened" : "Closed"} (${details.reason})`);
          }}
        >
          <DialogContent size="sm">
            <DialogHeader>
              <DialogTitle>Controlled</DialogTitle>
              <DialogDescription>The switch and the dialog share one state.</DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose variant="default">Close</DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">keyboard shortcut</h2>
        <Dialog>
          <DialogTrigger shortcut="mod+j" className="self-start">
            New contact <DialogShortcut />
          </DialogTrigger>
          <DialogContent size="sm" initialFocus="#dialog-contact-name">
            <form method="dialog" className="contents">
              <DialogHeader>
                <DialogTitle>New contact</DialogTitle>
              </DialogHeader>
              <DialogBody>
                <FieldGroup>
                  <Field>
                    <FieldLabel>Name</FieldLabel>
                    <Input id="dialog-contact-name" required />
                  </Field>
                  <Field>
                    <FieldLabel>Email</FieldLabel>
                    <Input type="email" />
                  </Field>
                </FieldGroup>
              </DialogBody>
              <DialogFooter>
                <Button type="submit">Add contact</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">
          warn before closing a dirty form
        </h2>
        <Dialog
          dismissible={!dirty}
          onDismissAttempt={() => setAsking(true)}
          onOpenChange={(next) => {
            if (!next) {
              setDirty(false);
              setAsking(false);
            }
          }}
        >
          <DialogTrigger className="self-start">Write a note</DialogTrigger>
          <DialogContent showCloseButton={false}>
            <DialogHeader>
              <DialogTitle>New note</DialogTitle>
              <DialogDescription>
                Once you type, Escape and outside presses ask before throwing it away.
              </DialogDescription>
            </DialogHeader>
            <DialogBody>
              <Field>
                <FieldLabel>Note</FieldLabel>
                <Textarea onChange={(event) => setDirty(event.target.value !== "")} />
              </Field>
              {asking && (
                <p role="status" className="mt-3 text-sm text-destructive">
                  Discard your note? Choose Discard to close without saving.
                </p>
              )}
            </DialogBody>
            <DialogFooter>
              <DialogClose variant={asking ? "destructive" : "outline"}>Discard</DialogClose>
              <DialogClose variant="default">Save note</DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">async close action</h2>
        <Dialog>
          <DialogTrigger className="self-start">Publish</DialogTrigger>
          <DialogContent size="sm">
            <DialogHeader>
              <DialogTitle>Publish the post?</DialogTitle>
              <DialogDescription>
                The button stays pending, and the dialog open, until publishing finishes.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose>Cancel</DialogClose>
              <DialogClose variant="default" action={() => wait(1200)}>
                {(state) => (state.pending ? "Publishing…" : "Publish")}
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">nested</h2>
        <Dialog>
          <DialogTrigger className="self-start">Settings</DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Settings</DialogTitle>
              <DialogDescription>Escape closes only the dialog on top.</DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Dialog>
                <DialogTrigger variant="destructive">Delete account</DialogTrigger>
                <DialogContent size="sm">
                  <DialogHeader>
                    <DialogTitle>Delete your account?</DialogTitle>
                    <DialogDescription>This removes your projects for good.</DialogDescription>
                  </DialogHeader>
                  <DialogFooter>
                    <DialogClose>Keep account</DialogClose>
                    <DialogClose variant="destructive">Delete</DialogClose>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
              <DialogClose variant="default">Done</DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">one dialog, many triggers</h2>
        <ul className="flex flex-col divide-y rounded-lg border">
          {files.map((file) => (
            <li key={file} className="flex items-center justify-between gap-3 py-2 ps-4 pe-2">
              <span className="text-sm">{file}</span>
              <DialogTrigger controller={rename} payload={file} variant="ghost" size="sm">
                Rename
              </DialogTrigger>
            </li>
          ))}
        </ul>
        <Dialog controller={rename}>
          <DialogContent<string> size="sm">
            {(state) => (
              <form method="dialog" className="contents">
                <DialogHeader>
                  <DialogTitle>Rename {state.payload}</DialogTitle>
                </DialogHeader>
                <DialogBody>
                  <Field>
                    <FieldLabel>New name</FieldLabel>
                    <Input key={state.payload} defaultValue={state.payload} required />
                  </Field>
                </DialogBody>
                <DialogFooter>
                  <DialogClose>Cancel</DialogClose>
                  <Button type="submit">Rename</Button>
                </DialogFooter>
              </form>
            )}
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">non-modal</h2>
        <Dialog modal={false}>
          <DialogTrigger className="self-start">Show tips</DialogTrigger>
          <DialogContent size="sm" backdrop={false}>
            <DialogHeader>
              <DialogTitle>Tips</DialogTitle>
              <DialogDescription>
                The page stays usable: Tab can leave the dialog and outside presses don't close it.
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">disabled trigger</h2>
        <Dialog>
          <DialogTrigger disabled className="self-start">
            Invite members
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Invite members</DialogTitle>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
