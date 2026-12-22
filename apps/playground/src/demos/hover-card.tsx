import {
  Avatar,
  AvatarFallback,
  createHoverCardController,
  HoverCard,
  HoverCardArrow,
  HoverCardContent,
  HoverCardTrigger,
  Label,
  Switch,
} from "@roop/ui";
import { type ReactNode, useState } from "react";

type Person = {
  handle: string;
  name: string;
  initials: string;
  bio: string;
  joined: string;
};

const people: Person[] = [
  {
    handle: "ada",
    name: "Ada Lovelace",
    initials: "AL",
    bio: "Writes the notes on the Analytical Engine. Thinks in loops.",
    joined: "Joined March 2021",
  },
  {
    handle: "grace",
    name: "Grace Hopper",
    initials: "GH",
    bio: "Compiler engineer. Keeps a nanosecond of wire on her desk.",
    joined: "Joined June 2022",
  },
  {
    handle: "alan",
    name: "Alan Turing",
    initials: "AT",
    bio: "Works on computability and, lately, morphogenesis.",
    joined: "Joined January 2023",
  },
];

const ada = people[0] as Person;

const sides = ["top", "right", "bottom", "left"] as const;

// Every author link in the feed opens one card through this controller, passing its person.
const authorCard = createHoverCardController<Person>();

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-sm font-medium text-muted-foreground">{title}</h2>
      {children}
    </div>
  );
}

function Profile({ person }: { person: Person }) {
  return (
    <div className="flex gap-3">
      <Avatar size="lg">
        <AvatarFallback>{person.initials}</AvatarFallback>
      </Avatar>
      <div className="flex flex-col gap-1">
        <p className="font-medium">{person.name}</p>
        <p className="text-muted-foreground">{person.bio}</p>
        <p className="text-xs text-muted-foreground">{person.joined}</p>
      </div>
    </div>
  );
}

function Controlled() {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("none yet");
  return (
    <div className="flex flex-wrap items-center gap-6">
      <HoverCard
        open={open}
        onOpenChange={(next, details) => {
          setOpen(next);
          setReason(details.reason);
        }}
      >
        <HoverCardTrigger href="#/hover-card">@{ada.handle}</HoverCardTrigger>
        <HoverCardContent side="right">
          <Profile person={ada} />
        </HoverCardContent>
      </HoverCard>
      <div className="flex items-center gap-2">
        <Switch
          id="hover-card-open"
          checked={open}
          onCheckedChange={(checked) => {
            setOpen(checked);
            setReason("switch");
          }}
        />
        <Label htmlFor="hover-card-open">Open</Label>
      </div>
      <p className="text-sm text-muted-foreground">Last reason: {reason}</p>
    </div>
  );
}

function Disabled() {
  const [previews, setPreviews] = useState(true);
  return (
    <div className="flex flex-wrap items-center gap-6">
      <HoverCard disabled={!previews}>
        <HoverCardTrigger href="#/hover-card">@{ada.handle}</HoverCardTrigger>
        <HoverCardContent>
          <Profile person={ada} />
        </HoverCardContent>
      </HoverCard>
      <div className="flex items-center gap-2">
        <Switch id="hover-card-previews" checked={previews} onCheckedChange={setPreviews} />
        <Label htmlFor="hover-card-previews">Link previews</Label>
      </div>
    </div>
  );
}

export function HoverCardDemo() {
  return (
    <section className="flex max-w-xl flex-col gap-10">
      <Section title="default">
        <div className="text-sm text-muted-foreground">
          Notes by{" "}
          <HoverCard>
            <HoverCardTrigger href="#/hover-card">@{ada.handle}</HoverCardTrigger>
            <HoverCardContent>
              <Profile person={ada} />
            </HoverCardContent>
          </HoverCard>{" "}
          on the Analytical Engine. Rest the pointer on the link, or Tab to it and wait.
        </div>
      </Section>

      <Section title="arrow and sides">
        <div className="flex flex-wrap gap-6">
          {sides.map((side) => (
            <HoverCard key={side}>
              <HoverCardTrigger href="#/hover-card">{side}</HoverCardTrigger>
              <HoverCardContent side={side} sideOffset={10} className="w-56">
                <HoverCardArrow />
                <p>Opens on the {side}, and flips when there isn't room.</p>
              </HoverCardContent>
            </HoverCard>
          ))}
        </div>
      </Section>

      <Section title="delays">
        <div className="flex flex-wrap gap-6">
          <HoverCard delay={0} closeDelay={0}>
            <HoverCardTrigger href="#/hover-card">instant</HoverCardTrigger>
            <HoverCardContent>Opens and closes at once.</HoverCardContent>
          </HoverCard>
          <HoverCard>
            <HoverCardTrigger href="#/hover-card">default (600ms / 300ms)</HoverCardTrigger>
            <HoverCardContent>Waits 600ms to open and 300ms to close.</HoverCardContent>
          </HoverCard>
          <HoverCard delay={1200} closeDelay={800}>
            <HoverCardTrigger href="#/hover-card">slow (1200ms / 800ms)</HoverCardTrigger>
            <HoverCardContent>Waits 1200ms to open and 800ms to close.</HoverCardContent>
          </HoverCard>
        </div>
      </Section>

      <Section title="with links inside">
        <HoverCard>
          <HoverCardTrigger href="#/hover-card">roop/ui</HoverCardTrigger>
          <HoverCardContent>
            <div className="flex flex-col gap-1">
              <p className="font-medium">roop/ui</p>
              <p className="text-muted-foreground">
                A shadcn-style component registry built on ui-sdk.
              </p>
            </div>
            <div className="flex gap-4">
              <a href="#/popover" className="font-medium text-primary hover:underline">
                Popover
              </a>
              <a href="#/tooltip" className="font-medium text-primary hover:underline">
                Tooltip
              </a>
            </div>
          </HoverCardContent>
        </HoverCard>
      </Section>

      <Section title="one card for many links">
        <ul className="flex flex-col gap-2 text-sm">
          {people.map((person) => (
            <li key={person.handle} className="text-muted-foreground">
              Comment by{" "}
              <HoverCardTrigger controller={authorCard} payload={person} href="#/hover-card">
                {person.name}
              </HoverCardTrigger>
            </li>
          ))}
        </ul>
        <HoverCard controller={authorCard}>
          <HoverCardContent<Person> side="right" align="start">
            {(state) => (state.payload ? <Profile person={state.payload} /> : null)}
          </HoverCardContent>
        </HoverCard>
      </Section>

      <Section title="controlled">
        <Controlled />
      </Section>

      <Section title="disabled">
        <Disabled />
      </Section>
    </section>
  );
}
