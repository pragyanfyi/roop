import {
  Avatar,
  AvatarFallback,
  Button,
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  Skeleton,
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

const rows = [1, 2, 3];

// Each skeleton line is as tall as the text it stands for: `text-sm` has 1.25rem lines, so a 1rem
// bar with 0.125rem above and below takes the same room.
function ProfileCard({ loaded }: { loaded: boolean }) {
  return (
    <Card role="region" aria-label="Profile" aria-busy={!loaded}>
      {loaded ? (
        <>
          <CardHeader>
            <div className="flex items-center gap-4">
              <Avatar size="lg">
                <AvatarFallback>AL</AvatarFallback>
              </Avatar>
              <div className="flex min-w-0 flex-1 flex-col">
                <span className="truncate text-sm font-medium">Ada Lovelace</span>
                <span className="truncate text-sm text-muted-foreground">ada@example.com</span>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="truncate text-sm">Writes programs for the Analytical Engine.</p>
          </CardContent>
          <CardFooter>
            <Button className="w-24">Follow</Button>
          </CardFooter>
        </>
      ) : (
        <div aria-hidden className="contents">
          <CardHeader>
            <div className="flex items-center gap-4">
              <Skeleton shape="circle" className="size-10 shrink-0" />
              <div className="flex min-w-0 flex-1 flex-col">
                <Skeleton className="my-0.5 h-4 w-24" />
                <Skeleton className="my-0.5 h-4 w-32" />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Skeleton className="my-0.5 h-4 w-full" />
          </CardContent>
          <CardFooter>
            <Skeleton className="h-10 w-24" />
          </CardFooter>
        </div>
      )}
    </Card>
  );
}

export function SkeletonDemo() {
  const [loaded, setLoaded] = useState(false);

  return (
    <section className="flex flex-col gap-10">
      <Section title="avatar with text">
        <div aria-hidden className="flex items-center gap-4">
          <Skeleton shape="circle" className="size-10 shrink-0" />
          <div className="flex flex-col gap-2">
            <Skeleton className="h-4 w-48" />
            <Skeleton className="h-4 w-36" />
          </div>
        </div>
      </Section>

      <Section title="shapes">
        <div aria-hidden className="flex flex-wrap items-center gap-4">
          <Skeleton className="size-12" />
          <Skeleton shape="circle" className="size-12" />
          <Skeleton className="h-10 w-24" />
          <Skeleton shape="circle" className="h-6 w-16" />
        </div>
      </Section>

      <Section title="card">
        <Card aria-hidden className="w-full max-w-xs">
          <CardHeader>
            <Skeleton className="h-5 w-2/3" />
            <Skeleton className="h-4 w-1/2" />
          </CardHeader>
          <CardContent>
            <Skeleton className="aspect-video w-full" />
          </CardContent>
        </Card>
      </Section>

      <Section title="form">
        <div aria-hidden className="flex w-full max-w-xs flex-col gap-6">
          <div className="flex flex-col gap-2">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-10 w-full" />
          </div>
          <div className="flex flex-col gap-2">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-10 w-full" />
          </div>
          <Skeleton className="h-10 w-24" />
        </div>
      </Section>

      <Section title="list">
        <div aria-hidden className="flex w-full max-w-sm flex-col gap-4">
          {rows.map((row) => (
            <div key={row} className="flex items-center gap-4">
              <Skeleton className="size-8 shrink-0" />
              <div className="flex-1">
                <Skeleton className="h-4 w-3/5" />
              </div>
              <Skeleton className="h-4 w-12" />
            </div>
          ))}
        </div>
      </Section>

      <Section title="swapped for content">
        <p className="text-sm text-muted-foreground">
          The skeleton is the size of the content, so nothing moves. The card is{" "}
          <code>aria-busy</code> while it loads, and a hidden status says when it's done.
        </p>
        <Button variant="outline" className="w-fit" onClick={() => setLoaded(!loaded)}>
          {loaded ? "Show skeleton" : "Show content"}
        </Button>
        <div className="w-full max-w-sm">
          <ProfileCard loaded={loaded} />
        </div>
        <span role="status" className="sr-only">
          {loaded ? "Profile loaded" : "Loading profile"}
        </span>
      </Section>
    </section>
  );
}
