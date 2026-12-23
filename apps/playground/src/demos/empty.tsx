import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  Button,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  Input,
  InputClear,
  InputGroup,
} from "@roop/ui";
import { type ReactNode, useRef, useState } from "react";

const icons = {
  folder:
    "M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",
  upload: "M12 13v8M8 17l4-4 4 4M4 14.9A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.24",
  search: "m21 21-4.3-4.3M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z",
  bell: "M10.27 21a2 2 0 0 0 3.46 0M3.26 15.33A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.67C19.41 13.96 18 12.5 18 8A6 6 0 0 0 6 8c0 4.5-1.41 5.96-2.74 7.33",
  inbox:
    "M22 12h-6l-2 3h-4l-2-3H2M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11Z",
};

function Icon({ name }: { name: keyof typeof icons }) {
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
      <path d={icons[name]} />
    </svg>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-sm font-medium text-muted-foreground">{title}</h2>
      {children}
    </div>
  );
}

const projects = ["Website redesign", "Mobile app", "Brand guidelines", "Quarterly report"];

// The empty state replaces the list, so a status that's always on the page announces the count.
// Clearing from the button removes the button, so focus moves to the input.
function Search() {
  const [query, setQuery] = useState("Annual budget");
  const input = useRef<HTMLInputElement>(null);
  const results = projects.filter((name) =>
    name.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <div className="flex flex-col gap-4">
      <InputGroup>
        <Icon name="search" />
        <Input
          ref={input}
          aria-label="Search projects"
          placeholder="Search projects…"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <InputClear />
      </InputGroup>
      <p role="status" className="sr-only">
        {results.length === 0 ? "No projects found" : `${results.length} projects`}
      </p>
      <div className="flex min-h-64 flex-col">
        {results.length === 0 ? (
          <Empty>
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <Icon name="search" />
              </EmptyMedia>
              <EmptyTitle>No results for “{query.trim()}”</EmptyTitle>
              <EmptyDescription>Check the spelling, or search for something else.</EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setQuery("");
                  input.current?.focus();
                }}
              >
                Clear search
              </Button>
            </EmptyContent>
          </Empty>
        ) : (
          <ul className="divide-y rounded-xl border text-sm">
            {results.map((name) => (
              <li key={name} className="px-4 py-3">
                {name}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export function EmptyDemo() {
  return (
    <section className="flex flex-col gap-10">
      <Section title="icon and actions">
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Icon name="folder" />
            </EmptyMedia>
            <EmptyTitle>
              <h3>No projects yet</h3>
            </EmptyTitle>
            <EmptyDescription>
              You haven't created any projects. Create your first one, or import what you have.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent className="flex-row justify-center">
            <Button>Create project</Button>
            <Button variant="outline">Import</Button>
          </EmptyContent>
        </Empty>
      </Section>

      <Section title="bordered">
        <Empty bordered>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Icon name="upload" />
            </EmptyMedia>
            <EmptyTitle>No files</EmptyTitle>
            <EmptyDescription>Upload files to open them from any device.</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button variant="outline" size="sm">
              Upload files
            </Button>
          </EmptyContent>
        </Empty>
      </Section>

      <Section title="avatar group">
        <Empty bordered>
          <EmptyHeader>
            <EmptyMedia>
              <AvatarGroup size="lg" aria-label="Suggested people">
                <Avatar>
                  <AvatarFallback>AL</AvatarFallback>
                </Avatar>
                <Avatar>
                  <AvatarFallback>GH</AvatarFallback>
                </Avatar>
                <AvatarGroupCount aria-label="4 more">+4</AvatarGroupCount>
              </AvatarGroup>
            </EmptyMedia>
            <EmptyTitle>No team members</EmptyTitle>
            <EmptyDescription>Invite your team to work on this project together.</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button size="sm">Invite people</Button>
          </EmptyContent>
        </Empty>
      </Section>

      <Section title="search with no results">
        <Search />
      </Section>

      <Section title="in a card">
        <Card className="max-w-md">
          <CardHeader bordered>
            <CardTitle>Notifications</CardTitle>
            <CardDescription>From the last 30 days.</CardDescription>
          </CardHeader>
          <Empty>
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <Icon name="bell" />
              </EmptyMedia>
              <EmptyTitle>You're all caught up</EmptyTitle>
              <EmptyDescription>New notifications will show up here.</EmptyDescription>
            </EmptyHeader>
          </Empty>
        </Card>
      </Section>

      <Section title="link in the description">
        <Empty>
          <EmptyHeader>
            <EmptyTitle>No components match</EmptyTitle>
            <EmptyDescription>
              Browse <a href="#/">all components</a>, or see how a <a href="#/card">Card</a> is put
              together.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      </Section>

      <Section title="right to left">
        <div dir="rtl" lang="ar">
          <Empty bordered>
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <Icon name="inbox" />
              </EmptyMedia>
              <EmptyTitle>لا توجد رسائل</EmptyTitle>
              <EmptyDescription>ستظهر الرسائل الجديدة هنا.</EmptyDescription>
            </EmptyHeader>
            <EmptyContent className="flex-row justify-center">
              <Button size="sm">رسالة جديدة</Button>
              <Button variant="outline" size="sm">
                تحديث
              </Button>
            </EmptyContent>
          </Empty>
        </div>
      </Section>
    </section>
  );
}
