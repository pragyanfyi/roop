import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
  type AvatarLoadingStatus,
  Button,
} from "@roop/ui";
import { type ReactNode, useState } from "react";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-sm font-medium text-muted-foreground">{title}</h2>
      {children}
    </div>
  );
}

const people = [
  { name: "shadcn", initials: "CN", src: "https://github.com/shadcn.png" },
  { name: "Vercel", initials: "VC", src: "https://github.com/vercel.png" },
  { name: "React", initials: "RE", src: "https://github.com/facebook.png" },
  { name: "Tailwind CSS", initials: "TW", src: "https://github.com/tailwindlabs.png" },
];

const sizes = ["sm", "md", "lg"] as const;

function Person({
  person,
  ...props
}: { person: (typeof people)[number] } & React.ComponentProps<typeof Avatar>) {
  return (
    <Avatar {...props}>
      <AvatarImage src={person.src} alt={person.name} />
      <AvatarFallback>{person.initials}</AvatarFallback>
    </Avatar>
  );
}

export function AvatarDemo() {
  const [status, setStatus] = useState<AvatarLoadingStatus>("idle");
  const [attempt, setAttempt] = useState(0);
  const first = people[0] ?? { name: "", initials: "", src: "" };

  return (
    <section className="flex flex-col gap-6">
      <Section title="image">
        <div className="flex flex-wrap items-center gap-3">
          {people.map((person) => (
            <Person key={person.name} person={person} />
          ))}
        </div>
      </Section>

      <Section title="fallback">
        <p className="text-sm text-muted-foreground">
          Initials or an icon show while the image loads, and stay if it fails. Without children the
          fallback shows a person icon.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Avatar>
            <AvatarImage src="https://roop.dev/missing.png" alt="Ada Lovelace" />
            <AvatarFallback>AL</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>GH</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback />
          </Avatar>
          <Avatar shape="square">
            <AvatarFallback />
          </Avatar>
        </div>
      </Section>

      <Section title="sizes">
        <div className="flex flex-wrap items-center gap-3">
          {sizes.map((size) => (
            <Person key={size} person={first} size={size} />
          ))}
          {sizes.map((size) => (
            <Avatar key={size} size={size}>
              <AvatarFallback>AL</AvatarFallback>
            </Avatar>
          ))}
          {sizes.map((size) => (
            <Avatar key={size} size={size}>
              <AvatarFallback />
            </Avatar>
          ))}
        </div>
      </Section>

      <Section title="square">
        <div className="flex flex-wrap items-center gap-3">
          {sizes.map((size) => (
            <Person key={size} person={first} size={size} shape="square" />
          ))}
          {sizes.map((size) => (
            <Avatar key={size} size={size} shape="square">
              <AvatarFallback>AL</AvatarFallback>
            </Avatar>
          ))}
        </div>
      </Section>

      <Section title="group">
        <p className="text-sm text-muted-foreground">
          Avatars overlap, ringed in the background color. The group's size and shape pass to the
          avatars inside, and AvatarGroupCount shows how many more there are.
        </p>
        <div className="flex flex-col items-start gap-4">
          {sizes.map((size) => (
            <AvatarGroup key={size} size={size} aria-label="Project members">
              {people.slice(0, 3).map((person) => (
                <Person key={person.name} person={person} />
              ))}
              <AvatarGroupCount aria-label="5 more">+5</AvatarGroupCount>
            </AvatarGroup>
          ))}
          <AvatarGroup shape="square" aria-label="Teams">
            {people.map((person) => (
              <Person key={person.name} person={person} />
            ))}
          </AvatarGroup>
        </div>
      </Section>

      <Section title="loading status">
        <p className="text-sm text-muted-foreground">
          `onLoadingStatusChange` reports the image's status: {status}.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Avatar size="lg" onLoadingStatusChange={setStatus}>
            <AvatarImage src={`${first.src}?attempt=${attempt}`} alt={first.name} />
            <AvatarFallback delay={300}>{first.initials}</AvatarFallback>
          </Avatar>
          <Button variant="outline" size="sm" onClick={() => setAttempt((value) => value + 1)}>
            Reload image
          </Button>
        </div>
      </Section>

      <Section title="with a name">
        <p className="text-sm text-muted-foreground">
          When a name beside the avatar says who it is, the image takes an empty `alt`.
        </p>
        <div className="flex flex-col gap-3">
          {people.slice(0, 2).map((person) => (
            <div key={person.name} className="flex items-center gap-3">
              <Avatar>
                <AvatarImage src={person.src} alt="" />
                <AvatarFallback aria-hidden="true">{person.initials}</AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <span className="text-sm font-medium">{person.name}</span>
                <span className="text-xs text-muted-foreground">github.com</span>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </section>
  );
}
