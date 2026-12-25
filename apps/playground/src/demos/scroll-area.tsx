import {
  Button,
  cn,
  createScrollAreaController,
  Input,
  ScrollArea,
  ScrollAreaContent,
  ScrollAreaCorner,
  ScrollAreaFade,
  ScrollAreaScrollbar,
  ScrollAreaScrollToEnd,
  type ScrollAreaType,
  ScrollAreaViewport,
  Separator,
} from "@roop/ui";
import { useState } from "react";

const tags = Array.from({ length: 50 }, (_, index) => `v1.2.0-beta.${50 - index}`);

const swatches = ["Sand", "Clay", "Rust", "Moss", "Fern", "Sage", "Tide", "Dusk", "Plum", "Ink"];

const releases = Array.from({ length: 16 }, (_, index) => ({
  version: `0.${16 - index}.0`,
  date: `2026-${String(12 - (index % 12)).padStart(2, "0")}-01`,
  downloads: (16 - index) * 1240,
  notes: "Fixes the focus ring in Safari, adds RTL support and trims the bundle by 2 kB.",
}));

const docs = [
  {
    title: "Getting started",
    links: ["Introduction", "Installation", "Theming", "Dark mode", "CLI"],
  },
  {
    title: "Inputs",
    links: ["Button", "Input", "Textarea", "Number Input", "OTP Input", "Date Input"],
  },
  {
    title: "Selection",
    links: ["Checkbox", "Radio Group", "Select", "Combobox", "Slider", "Switch"],
  },
  { title: "Overlays", links: ["Dialog", "Drawer", "Popover", "Toast", "Tooltip"] },
  { title: "Layout", links: ["Card", "Separator", "Kbd", "Scroll Area"] },
];

const commands = [
  "New file",
  "New folder",
  "Open recent",
  "Save",
  "Save as",
  "Close tab",
  "Split right",
  "Split down",
  "Toggle sidebar",
  "Toggle terminal",
  "Go to line",
  "Go to symbol",
  "Find in files",
  "Replace in files",
  "Format document",
  "Rename symbol",
  "Change theme",
  "Keyboard shortcuts",
  "Sign out",
];

const types: ScrollAreaType[] = ["hover", "scroll", "auto", "always"];

// The build log's controller: the buttons above it scroll it, and its scroll handler reads it.
const log = createScrollAreaController();

// The bordered box a scroll area sits in. The scroll area itself takes only its size.
function Frame({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("overflow-hidden rounded-md border", className)}>{children}</div>;
}

function TagList({ count = 24 }: { count?: number }) {
  return (
    <div className="flex flex-col p-3 text-sm">
      {tags.slice(0, count).map((tag) => (
        <div key={tag} className="py-1">
          {tag}
        </div>
      ))}
    </div>
  );
}

export function ScrollAreaDemo() {
  const [messages, setMessages] = useState(() =>
    Array.from({ length: 12 }, (_, index) => `Build ${index + 1} passed in ${40 + index}s`),
  );
  const [edge, setEdge] = useState("start");
  const [query, setQuery] = useState("");
  const matches = commands.filter((command) =>
    command.toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <section className="flex max-w-xl flex-col gap-10">
      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">default</h2>
        <Frame className="self-start">
          <ScrollArea className="h-72 w-48">
            <ScrollAreaViewport role="region" aria-label="Tags">
              <ScrollAreaContent>
                <div className="p-4">
                  <h3 className="mb-4 text-sm leading-none font-medium">Tags</h3>
                  {tags.map((tag) => (
                    <div key={tag}>
                      <div className="text-sm">{tag}</div>
                      <Separator className="my-2" />
                    </div>
                  ))}
                </div>
              </ScrollAreaContent>
            </ScrollAreaViewport>
            <ScrollAreaScrollbar />
          </ScrollArea>
        </Frame>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">horizontal</h2>
        <Frame>
          <ScrollArea type="auto" className="w-full">
            <ScrollAreaViewport role="region" aria-label="Palette">
              <ScrollAreaContent>
                <div className="flex gap-3 p-4">
                  {swatches.map((swatch) => (
                    <figure key={swatch} className="flex shrink-0 flex-col gap-2">
                      <div className="h-24 w-32 rounded-md bg-muted" />
                      <figcaption className="text-xs text-muted-foreground">{swatch}</figcaption>
                    </figure>
                  ))}
                </div>
              </ScrollAreaContent>
            </ScrollAreaViewport>
            <ScrollAreaScrollbar orientation="horizontal" />
          </ScrollArea>
        </Frame>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">both axes with a corner</h2>
        <Frame>
          <ScrollArea type="auto" className="h-64 w-full">
            <ScrollAreaViewport role="region" aria-label="Releases">
              <ScrollAreaContent>
                <table className="text-sm">
                  <thead className="sticky top-0 bg-background">
                    <tr className="border-b text-muted-foreground">
                      <th className="px-3 py-2 text-start font-medium">Version</th>
                      <th className="px-3 py-2 text-start font-medium">Date</th>
                      <th className="px-3 py-2 text-start font-medium">Downloads</th>
                      <th className="px-3 py-2 text-start font-medium">Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {releases.map((release) => (
                      <tr key={release.version} className="border-b last:border-b-0">
                        <td className="px-3 py-2 font-medium">{release.version}</td>
                        <td className="px-3 py-2 whitespace-nowrap">{release.date}</td>
                        <td className="px-3 py-2 tabular-nums">
                          {release.downloads.toLocaleString("en")}
                        </td>
                        <td className="px-3 py-2 whitespace-nowrap">{release.notes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </ScrollAreaContent>
            </ScrollAreaViewport>
            <ScrollAreaScrollbar />
            <ScrollAreaScrollbar orientation="horizontal" />
            <ScrollAreaCorner />
          </ScrollArea>
        </Frame>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">edge fades</h2>
        <Frame>
          <ScrollArea className="h-56 w-full">
            <ScrollAreaViewport role="region" aria-label="Release notes">
              <ScrollAreaContent>
                <div className="flex flex-col gap-4 p-4 text-sm">
                  {releases.slice(0, 8).map((release) => (
                    <article key={release.version} className="flex flex-col gap-1">
                      <h3 className="font-medium">{release.version}</h3>
                      <p className="text-muted-foreground">{release.notes}</p>
                    </article>
                  ))}
                </div>
              </ScrollAreaContent>
            </ScrollAreaViewport>
            <ScrollAreaFade edge="top" />
            <ScrollAreaFade edge="bottom" />
            <ScrollAreaScrollbar />
          </ScrollArea>
        </Frame>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">
          when scrollbars show, and hide delay
        </h2>
        <div className="flex flex-wrap gap-3">
          {types.map((type) => (
            <div key={type} className="flex flex-col gap-2">
              <span className="text-xs text-muted-foreground">{type}</span>
              <Frame>
                <ScrollArea type={type} className="h-48 w-36">
                  <ScrollAreaViewport role="region" aria-label={`Tags, ${type}`}>
                    <ScrollAreaContent>
                      <TagList />
                    </ScrollAreaContent>
                  </ScrollAreaViewport>
                  <ScrollAreaScrollbar />
                </ScrollArea>
              </Frame>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-3">
          {[0, 2000].map((delay) => (
            <div key={delay} className="flex flex-col gap-2">
              <span className="text-xs text-muted-foreground">scroll, hides after {delay}ms</span>
              <Frame>
                <ScrollArea type="scroll" scrollHideDelay={delay} className="h-48 w-36">
                  <ScrollAreaViewport role="region" aria-label={`Tags, hides after ${delay}ms`}>
                    <ScrollAreaContent>
                      <TagList />
                    </ScrollAreaContent>
                  </ScrollAreaViewport>
                  <ScrollAreaScrollbar />
                </ScrollArea>
              </Frame>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">docs sidebar</h2>
        <div className="self-start overflow-hidden rounded-lg border bg-sidebar text-sidebar-foreground">
          <ScrollArea className="h-80 w-56">
            <ScrollAreaViewport render={<nav aria-label="Docs" />}>
              <ScrollAreaContent>
                <div className="flex flex-col gap-4 p-3">
                  {docs.map((section) => (
                    <div key={section.title} className="flex flex-col gap-1">
                      <h3 className="px-2 text-xs font-medium text-muted-foreground">
                        {section.title}
                      </h3>
                      {section.links.map((link) => (
                        <a
                          key={link}
                          href="#/scroll-area"
                          aria-current={link === "Scroll Area" ? "page" : undefined}
                          className="rounded-md px-2 py-1 text-sm outline-none hover:bg-sidebar-accent focus-visible:outline-1 focus-visible:outline-solid focus-visible:outline-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-[current=page]:bg-sidebar-accent aria-[current=page]:font-medium"
                        >
                          {link}
                        </a>
                      ))}
                    </div>
                  ))}
                </div>
              </ScrollAreaContent>
            </ScrollAreaViewport>
            <ScrollAreaFade edge="top" surface="sidebar" />
            <ScrollAreaFade edge="bottom" surface="sidebar" />
            <ScrollAreaScrollbar />
          </ScrollArea>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">command palette list</h2>
        <div className="flex w-80 flex-col gap-2 rounded-xl border bg-popover p-2 text-popover-foreground shadow-md">
          <Input
            aria-label="Search commands"
            placeholder="Type a command…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <ScrollArea className="h-56">
            <ScrollAreaViewport>
              <ScrollAreaContent>
                <ul aria-label="Commands" className="flex flex-col">
                  {matches.map((command) => (
                    <li key={command}>
                      <button
                        type="button"
                        className="w-full rounded-md px-2 py-1.5 text-start text-sm outline-none hover:bg-accent hover:text-accent-foreground focus-visible:bg-accent focus-visible:text-accent-foreground"
                      >
                        {command}
                      </button>
                    </li>
                  ))}
                  {matches.length === 0 && (
                    <li className="px-2 py-6 text-center text-sm text-muted-foreground">
                      No commands found.
                    </li>
                  )}
                </ul>
              </ScrollAreaContent>
            </ScrollAreaViewport>
            <ScrollAreaFade edge="bottom" surface="popover" />
            <ScrollAreaScrollbar />
          </ScrollArea>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">
          stick to the end, jump to latest and a controller
        </h2>
        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() =>
              setMessages((current) => [
                ...current,
                `Build ${current.length + 1} passed in ${40 + current.length}s`,
              ])
            }
          >
            Add a line
          </Button>
          <Button size="sm" variant="ghost" onClick={() => log.scrollToStart()}>
            Back to top
          </Button>
          <Button size="sm" variant="ghost" onClick={() => log.scrollToEnd()}>
            Jump to the end
          </Button>
        </div>
        <Frame>
          <ScrollArea stickToEnd controller={log} className="h-56 w-full">
            <ScrollAreaViewport
              role="log"
              aria-label="Build log"
              onScroll={() => setEdge(log.isAtEnd() ? "end" : log.isAtStart() ? "start" : "middle")}
            >
              <ScrollAreaContent>
                <div className="flex flex-col gap-1 p-3 font-mono text-xs">
                  {messages.map((message) => (
                    <div key={message}>{message}</div>
                  ))}
                </div>
              </ScrollAreaContent>
            </ScrollAreaViewport>
            <ScrollAreaScrollbar />
            <ScrollAreaScrollToEnd>Jump to latest</ScrollAreaScrollToEnd>
          </ScrollArea>
        </Frame>
        <p className="text-sm text-muted-foreground">At the {edge}</p>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">native scrollbars</h2>
        <Frame>
          <ScrollArea className="h-48 w-full">
            <ScrollAreaViewport role="region" aria-label="Inbox">
              <ScrollAreaContent>
                <TagList count={20} />
              </ScrollAreaContent>
            </ScrollAreaViewport>
            <ScrollAreaFade edge="bottom" />
          </ScrollArea>
        </Frame>
      </div>
    </section>
  );
}
