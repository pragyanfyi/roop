import {
  Button,
  createToaster,
  Field,
  FieldLabel,
  Label,
  Select,
  Switch,
  Toast,
  ToastAction,
  ToastClose,
  ToastContent,
  ToastDescription,
  ToastRegion,
  ToastTitle,
  toast,
} from "@roop/ui";
import { type ReactNode, useState } from "react";

// Most sections use the shared `toast` and the page's region. The ones that change how the region
// lays toasts out get a toaster and a region of their own, like an app with a second region would.
const placed = createToaster<ReactNode>();
const stacked = createToaster<ReactNode>();
const custom = createToaster<ReactNode>();

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Resolves with a file name, or rejects, after a second.
function save(fail: boolean) {
  return wait(1200).then(() => {
    if (fail) throw new Error("The server is offline");
    return "report.pdf";
  });
}

function saveWithRetry(fail: boolean) {
  toast.promise(save(fail), {
    loading: "Saving report…",
    success: (name) => ({ title: "Report saved", description: `${name} is in your files.` }),
    error: (error) => ({
      title: "Could not save the report",
      description: error instanceof Error ? error.message : undefined,
      action: { label: "Retry", onAction: () => saveWithRetry(false) },
    }),
  });
}

let count = 0;

const people = [
  { name: "Ada Lovelace", initials: "AL", message: "Can you review the release notes?" },
  { name: "Grace Hopper", initials: "GH", message: "The build is green again." },
  { name: "Alan Turing", initials: "AT", message: "Lunch at noon?" },
];

export function ToastDemo() {
  const [side, setSide] = useState<"top" | "bottom">("top");
  const [align, setAlign] = useState<"start" | "center" | "end">("center");
  const [expanded, setExpanded] = useState(false);

  return (
    <>
      <ToastRegion />
      <ToastRegion toaster={placed} side={side} align={align} aria-label="Placed notifications" />
      <ToastRegion
        toaster={stacked}
        align="start"
        maxVisible={4}
        expanded={expanded}
        closeButton
        shortcut="alt+t"
        aria-label="Stacked notifications"
      />
      <ToastRegion toaster={custom} side="top" align="end" aria-label="Messages">
        {(data) => {
          const person = data.data as (typeof people)[number];
          return (
            <Toast className="items-start">
              <span
                aria-hidden="true"
                className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-medium text-secondary-foreground"
              >
                {person.initials}
              </span>
              <ToastContent>
                <ToastTitle />
                <ToastDescription />
                <div className="mt-2 flex gap-2">
                  <ToastAction />
                  <ToastClose>Mute</ToastClose>
                </div>
              </ToastContent>
              <ToastClose />
            </Toast>
          );
        }}
      </ToastRegion>

      <section className="flex max-w-xl flex-col gap-10">
        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">default</h2>
          <div className="flex flex-wrap gap-3">
            <Button
              variant="outline"
              onClick={() => toast("Event created", { description: "Friday at 10:00 AM" })}
            >
              Show toast
            </Button>
            <Button variant="outline" onClick={() => toast("Copied to clipboard")}>
              Title only
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">types</h2>
          <div className="flex flex-wrap gap-3">
            <Button
              variant="outline"
              onClick={() =>
                toast.success("Changes saved", { description: "Your profile is up to date." })
              }
            >
              Success
            </Button>
            <Button
              variant="outline"
              onClick={() =>
                toast.info("New version available", { description: "Reload to update." })
              }
            >
              Info
            </Button>
            <Button
              variant="outline"
              onClick={() =>
                toast.warning("Storage almost full", { description: "You've used 92% of 5 GB." })
              }
            >
              Warning
            </Button>
            <Button
              variant="outline"
              onClick={() =>
                toast.error("Payment failed", { description: "Your card was declined." })
              }
            >
              Error
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                const id = toast.loading("Syncing…");
                setTimeout(() => toast.update(id, { title: "Synced", type: "success" }), 2000);
              }}
            >
              Loading
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">action, cancel and link</h2>
          <div className="flex flex-wrap gap-3">
            <Button
              variant="outline"
              onClick={() =>
                toast("Message archived", {
                  action: { label: "Undo", onAction: () => toast("Message restored") },
                })
              }
            >
              Undo action
            </Button>
            <Button
              variant="outline"
              onClick={() =>
                toast("Delete 3 files?", {
                  description: "They'll be gone for good.",
                  duration: Number.POSITIVE_INFINITY,
                  action: { label: "Delete", onAction: () => toast.success("3 files deleted") },
                  cancel: { label: "Cancel" },
                })
              }
            >
              Action and cancel
            </Button>
            <Button
              variant="outline"
              onClick={() => toast("Invite sent", { action: { label: "View", href: "#/toast" } })}
            >
              Link action
            </Button>
            <Button
              variant="outline"
              onClick={() =>
                toast("Draft deleted", {
                  action: { label: "Restore", onAction: () => wait(1500) },
                  description: "Restoring keeps the toast open until it's done.",
                })
              }
            >
              Async action
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">promise</h2>
          <div className="flex flex-wrap gap-3">
            <Button variant="outline" onClick={() => saveWithRetry(false)}>
              Save
            </Button>
            <Button variant="outline" onClick={() => saveWithRetry(true)}>
              Save, failing
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">update and dismiss</h2>
          <div className="flex flex-wrap gap-3">
            <Button
              variant="outline"
              onClick={() =>
                toast.loading("Uploading photo.jpg…", { id: "upload", description: "0%" })
              }
            >
              Start upload
            </Button>
            <Button
              variant="outline"
              onClick={() =>
                toast.update("upload", {
                  title: "photo.jpg uploaded",
                  description: "It's in your library.",
                  type: "success",
                  duration: 5000,
                })
              }
            >
              Finish
            </Button>
            <Button variant="outline" onClick={() => toast.dismiss("upload")}>
              Dismiss
            </Button>
            <Button variant="ghost" onClick={() => toast.dismiss()}>
              Dismiss all
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">duration</h2>
          <div className="flex flex-wrap gap-3">
            <Button variant="outline" onClick={() => toast("Quick one", { duration: 1000 })}>
              One second
            </Button>
            <Button
              variant="outline"
              onClick={() =>
                toast("Stays until dismissed", {
                  description: "Swipe it away, or focus it with F6 and press Escape.",
                  duration: Number.POSITIVE_INFINITY,
                })
              }
            >
              Until dismissed
            </Button>
            <Button
              variant="outline"
              onClick={() =>
                toast.warning("Terms updated", {
                  description: "Accept them to keep using the app.",
                  duration: Number.POSITIVE_INFINITY,
                  dismissible: false,
                  action: { label: "Accept" },
                })
              }
            >
              Not dismissible
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">position</h2>
          <div className="flex flex-wrap items-end gap-3">
            <Field className="w-36">
              <FieldLabel>Side</FieldLabel>
              <Select
                items={["top", "bottom"]}
                value={side}
                onValueChange={(value) => value && setSide(value as typeof side)}
              />
            </Field>
            <Field className="w-36">
              <FieldLabel>Align</FieldLabel>
              <Select
                items={["start", "center", "end"]}
                value={align}
                onValueChange={(value) => value && setAlign(value as typeof align)}
              />
            </Field>
            <Button variant="outline" onClick={() => placed(`Shown at ${side} ${align}`)}>
              Show toast
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">
            stacking, close button and shortcut
          </h2>
          <p className="text-sm text-muted-foreground">
            Up to four at once, at the bottom start, each with a close button. Hover or focus the
            stack to expand it, and press Alt+T to move focus into it and back.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Button
              variant="outline"
              onClick={() => {
                count += 1;
                stacked(`Notification ${count}`, {
                  description: "Swipe left or down to dismiss.",
                });
              }}
            >
              Add toast
            </Button>
            <div className="flex items-center gap-2">
              <Switch id="toast-expanded" checked={expanded} onCheckedChange={setExpanded} />
              <Label htmlFor="toast-expanded">Always expanded</Label>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">custom rendering</h2>
          <div className="flex flex-wrap gap-3">
            <Button
              variant="outline"
              onClick={() => {
                const person = people[count++ % people.length];
                if (!person) return;
                custom(person.name, {
                  description: person.message,
                  data: person,
                  action: { label: "Reply" },
                });
              }}
            >
              New message
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
