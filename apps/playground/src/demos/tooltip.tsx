import {
  Button,
  createTooltipController,
  Input,
  Label,
  Switch,
  Tooltip,
  TooltipArrow,
  TooltipContent,
  TooltipShortcut,
  TooltipTrigger,
} from "@roop/ui";
import { type ReactNode, useState } from "react";

function Icon({ children }: { children: ReactNode }) {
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
      {children}
    </svg>
  );
}

const icons = {
  bookmark: <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />,
  bold: <path d="M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8" />,
  italic: (
    <>
      <line x1="19" x2="10" y1="4" y2="4" />
      <line x1="14" x2="5" y1="20" y2="20" />
      <line x1="15" x2="9" y1="4" y2="20" />
    </>
  ),
  underline: (
    <>
      <path d="M6 4v6a6 6 0 0 0 12 0V4" />
      <line x1="4" x2="20" y1="20" y2="20" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4" />
      <path d="M12 8h.01" />
    </>
  ),
  copy: (
    <>
      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </>
  ),
  check: <path d="M20 6 9 17l-5-5" />,
  trash: (
    <>
      <path d="M3 6h18" />
      <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
      <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
    </>
  ),
};

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-sm font-medium text-muted-foreground">{title}</h2>
      {children}
    </div>
  );
}

const formats = [
  { name: "bold", label: "Bold", shortcut: "mod+b" },
  { name: "italic", label: "Italic", shortcut: "mod+i" },
  { name: "underline", label: "Underline", shortcut: "mod+u" },
] as const;

const sides = ["top", "right", "bottom", "left"] as const;
const aligns = ["start", "center", "end"] as const;

const format = createTooltipController<string>();

function Copy() {
  const [copied, setCopied] = useState(false);
  return (
    <Tooltip
      closeOnPress={false}
      onOpenChangeComplete={(open) => {
        if (!open) setCopied(false);
      }}
    >
      <TooltipTrigger
        render={<Button variant="outline" size="icon" />}
        onClick={() => setCopied(true)}
        aria-label="Copy link"
      >
        <Icon>{copied ? icons.check : icons.copy}</Icon>
      </TooltipTrigger>
      <TooltipContent>{copied ? "Copied" : "Copy link"}</TooltipContent>
    </Tooltip>
  );
}

function Controlled() {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("none yet");
  return (
    <div className="flex items-center gap-6">
      <Tooltip
        open={open}
        onOpenChange={(next, details) => {
          setOpen(next);
          setReason(details.reason);
        }}
      >
        <TooltipTrigger render={<Button variant="outline" />}>Archive</TooltipTrigger>
        <TooltipContent side="right">Move to the archive</TooltipContent>
      </Tooltip>
      <div className="flex items-center gap-2">
        <Switch
          id="tooltip-open"
          checked={open}
          onCheckedChange={(checked) => {
            setOpen(checked);
            setReason("switch");
          }}
        />
        <Label htmlFor="tooltip-open">Open</Label>
      </div>
      <p className="text-sm text-muted-foreground">Last reason: {reason}</p>
    </div>
  );
}

function Publish() {
  const [title, setTitle] = useState("");
  const blocked = title.trim() === "";
  return (
    <div className="flex items-center gap-3">
      <Input
        aria-label="Post title"
        placeholder="Post title"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        className="w-48"
      />
      <Tooltip disabled={!blocked}>
        <TooltipTrigger
          render={<Button />}
          aria-disabled={blocked}
          onClick={(event) => {
            if (blocked) event.preventDefault();
          }}
        >
          Publish
        </TooltipTrigger>
        <TooltipContent side="right">Add a title first</TooltipContent>
      </Tooltip>
    </div>
  );
}

export function TooltipDemo() {
  return (
    <section className="flex max-w-xl flex-col gap-10">
      <Section title="default">
        <div className="flex items-center gap-3">
          <Tooltip>
            <TooltipTrigger render={<Button variant="outline" />}>Share</TooltipTrigger>
            <TooltipContent>Anyone with the link can view</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger render={<Button variant="ghost" size="icon" />}>
              <Icon>{icons.bookmark}</Icon>
            </TooltipTrigger>
            <TooltipContent>Add to library</TooltipContent>
          </Tooltip>
        </div>
        <p className="text-sm text-muted-foreground">
          The text button is described by its tooltip; the icon button, which has no name of its
          own, is named by it. Hover for 600ms, or Tab to open at once; Escape closes it.
        </p>
      </Section>

      <Section title="side, with an arrow">
        <div className="flex flex-wrap items-center gap-3">
          {sides.map((side) => (
            <Tooltip key={side}>
              <TooltipTrigger render={<Button variant="outline" />}>{side}</TooltipTrigger>
              <TooltipContent side={side}>
                <TooltipArrow />
                Opens on the {side}
              </TooltipContent>
            </Tooltip>
          ))}
        </div>
      </Section>

      <Section title="align">
        <div className="flex flex-wrap items-center gap-3">
          {aligns.map((align) => (
            <Tooltip key={align}>
              <TooltipTrigger render={<Button variant="outline" className="w-32" />}>
                {align}
              </TooltipTrigger>
              <TooltipContent side="bottom" align={align}>
                <TooltipArrow />
                Lined up at the {align}
              </TooltipContent>
            </Tooltip>
          ))}
        </div>
      </Section>

      <Section title="grouped: move between triggers and the next opens at once">
        <div className="flex items-center gap-1">
          {formats.map(({ name, label, shortcut }) => (
            <Tooltip key={name} shortcut={shortcut}>
              <TooltipTrigger render={<Button variant="ghost" size="icon" />}>
                <Icon>{icons[name]}</Icon>
              </TooltipTrigger>
              <TooltipContent>
                {label}
                <TooltipShortcut />
              </TooltipContent>
            </Tooltip>
          ))}
        </div>
      </Section>

      <Section title="shortcut">
        <div className="flex items-center gap-3">
          <Tooltip shortcut="mod+s">
            <TooltipTrigger render={<Button variant="outline" />}>Save</TooltipTrigger>
            <TooltipContent>
              Save draft
              <TooltipShortcut />
            </TooltipContent>
          </Tooltip>
          <Tooltip shortcut="mod+shift+e">
            <TooltipTrigger render={<Button variant="outline" />}>Export</TooltipTrigger>
            <TooltipContent>
              Export as PDF
              <TooltipShortcut />
            </TooltipContent>
          </Tooltip>
        </div>
      </Section>

      <Section title="shared through a controller">
        <div className="flex items-center gap-1">
          {formats.map(({ name, label }) => (
            <TooltipTrigger
              key={name}
              controller={format}
              payload={label}
              aria-label={label}
              render={<Button variant="ghost" size="icon" />}
            >
              <Icon>{icons[name]}</Icon>
            </TooltipTrigger>
          ))}
          <Tooltip controller={format}>
            <TooltipContent<string> side="bottom">
              {(state) => (
                <>
                  <TooltipArrow />
                  {state.payload}
                </>
              )}
            </TooltipContent>
          </Tooltip>
        </div>
      </Section>

      <Section title="toggleable, for touch">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">Storage</span>
          <Tooltip toggleable>
            <TooltipTrigger render={<Button variant="ghost" size="icon" className="size-6" />}>
              <Icon>{icons.info}</Icon>
            </TooltipTrigger>
            <TooltipContent side="right">Counts files, photos and backups.</TooltipContent>
          </Tooltip>
        </div>
      </Section>

      <Section title="stays open on press">
        <Copy />
      </Section>

      <Section title="explaining an unavailable action">
        <Publish />
      </Section>

      <Section title="controlled">
        <Controlled />
      </Section>

      <Section title="delay and close delay">
        <div className="flex items-center gap-3">
          <Tooltip delay={0}>
            <TooltipTrigger render={<Button variant="outline" />}>No delay</TooltipTrigger>
            <TooltipContent>Opens at once</TooltipContent>
          </Tooltip>
          <Tooltip delay={1200} closeDelay={400}>
            <TooltipTrigger render={<Button variant="destructive" size="icon" />}>
              <Icon>{icons.trash}</Icon>
            </TooltipTrigger>
            <TooltipContent>Delete, after a long rest</TooltipContent>
          </Tooltip>
        </div>
      </Section>
    </section>
  );
}
