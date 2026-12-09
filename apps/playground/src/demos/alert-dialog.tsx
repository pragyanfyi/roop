import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogShortcut,
  AlertDialogTitle,
  AlertDialogTrigger,
  Button,
  createConfirm,
} from "@roop/ui";
import { useRef, useState } from "react";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function TrashIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
      <path d="M10 11v6M14 11v6" />
    </svg>
  );
}

function CloudIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
    </svg>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-sm font-medium text-muted-foreground">{title}</h2>
      {children}
    </div>
  );
}

export function AlertDialogDemo() {
  return (
    <section className="flex max-w-xl flex-col gap-10">
      <Section title="default">
        <div className="flex flex-wrap items-center gap-3">
          <AlertDialog>
            <AlertDialogTrigger>Show dialog</AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This can't be undone. Your account and its data will be removed from our servers.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction>Continue</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </Section>

      <Section title="destructive, with media">
        <div className="flex flex-wrap items-center gap-3">
          <AlertDialog>
            <AlertDialogTrigger variant="destructive">Delete project</AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogMedia variant="destructive">
                  <TrashIcon />
                </AlertDialogMedia>
                <AlertDialogTitle>Delete this project?</AlertDialogTitle>
                <AlertDialogDescription>
                  Its deployments, domains and history are deleted for good.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction variant="destructive">Delete</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
          <AlertDialog>
            <AlertDialogTrigger>Sync now</AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogMedia>
                  <CloudIcon />
                </AlertDialogMedia>
                <AlertDialogTitle>Replace your local changes?</AlertDialogTitle>
                <AlertDialogDescription>
                  The copy in the cloud is newer. Syncing overwrites what's on this device.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Keep local</AlertDialogCancel>
                <AlertDialogAction>Sync</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </Section>

      <Section title="async action, fails once">
        <AsyncAction />
      </Section>

      <Section title="controlled">
        <Controlled />
      </Section>

      <Section title="shortcut (Ctrl/⌘ + Shift + H) and not dismissible">
        <div className="flex flex-wrap items-center gap-3">
          <AlertDialog dismissible={false}>
            <AlertDialogTrigger shortcut="mod+shift+h">
              Clear history
              <AlertDialogShortcut />
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Clear your browsing history?</AlertDialogTitle>
                <AlertDialogDescription>
                  Escape won't close this one. Pick an answer.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction variant="destructive">Clear</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
          <AlertDialog>
            <AlertDialogTrigger disabled>Disabled trigger</AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogTitle>Never opens</AlertDialogTitle>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </Section>

      <Section title="confirm() from code, one dialog for every row">
        <ConfirmRows />
      </Section>
    </section>
  );
}

// The first Delete fails, which keeps the dialog open with the error under the buttons. The second
// works.
function AsyncAction() {
  const attempts = useRef(0);
  const [error, setError] = useState<string | null>(null);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <AlertDialog
        pendingAnnouncement="Deleting project"
        onOpenChange={(open) => {
          if (!open) return;
          attempts.current = 0;
          setError(null);
        }}
      >
        <AlertDialogTrigger variant="destructive">Delete project</AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this project?</AlertDialogTitle>
            <AlertDialogDescription>The dialog stays open until it's done.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              action={async () => {
                setError(null);
                await wait(1200);
                attempts.current += 1;
                if (attempts.current === 1) {
                  setError("Couldn't delete the project. Try again.");
                  throw new Error("Couldn't delete the project.");
                }
              }}
            >
              {({ pending, error }) => (pending ? "Deleting…" : error ? "Try again" : "Delete")}
            </AlertDialogAction>
          </AlertDialogFooter>
          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

function Controlled() {
  const [open, setOpen] = useState(false);
  const [answer, setAnswer] = useState("none yet");
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="outline" onClick={() => setOpen(true)}>
        Leave editor
      </Button>
      <AlertDialog
        open={open}
        onOpenChange={(next, details) => {
          setOpen(next);
          if (!next) setAnswer(details.returnValue ?? details.reason);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Discard unsaved changes?</AlertDialogTitle>
            <AlertDialogDescription>
              You'll lose the edits since your last save.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel value="stay">Keep editing</AlertDialogCancel>
            <AlertDialogAction variant="destructive" value="discard">
              Discard
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <p className="text-sm text-muted-foreground">
        open: {String(open)} · last answer: {answer}
      </p>
    </div>
  );
}

function ConfirmRows() {
  const [confirm] = useState(() => createConfirm<{ name: string }>());
  const [projects, setProjects] = useState(["Acme", "Globex", "Initech"]);
  return (
    <div className="flex flex-col gap-2">
      <ul className="flex flex-col divide-y rounded-lg border">
        {projects.map((name) => (
          <li key={name} className="flex items-center justify-between gap-3 px-3 py-2 text-sm">
            {name}
            <Button
              variant="ghost"
              size="sm"
              onClick={async () => {
                if (await confirm({ name })) {
                  setProjects((list) => list.filter((project) => project !== name));
                }
              }}
            >
              Delete
            </Button>
          </li>
        ))}
        {projects.length === 0 && (
          <li className="px-3 py-2 text-sm text-muted-foreground">No projects left.</li>
        )}
      </ul>
      <Button
        variant="outline"
        size="sm"
        className="self-start"
        onClick={() => setProjects(["Acme", "Globex", "Initech"])}
      >
        Reset projects
      </Button>
      <AlertDialog controller={confirm.controller}>
        <AlertDialogContent<{ name: string }>>
          {(state) => (
            <>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete {state.payload?.name}?</AlertDialogTitle>
                <AlertDialogDescription>
                  confirm() resolves true for the Delete button, false for anything else.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction variant="destructive">Delete</AlertDialogAction>
              </AlertDialogFooter>
            </>
          )}
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
