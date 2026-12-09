import {
  Button,
  Command,
  type CommandData,
  CommandDialog,
  CommandDialogContent,
  CommandDialogTrigger,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandItemIcon,
  CommandItemText,
  CommandList,
  CommandPage,
  CommandSeparator,
  CommandShortcut,
  CommandStatus,
  createCommandController,
} from "@roop/ui";
import { type ReactNode, useEffect, useState } from "react";

function Icon({ d }: { d: string }) {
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
      <path d={d} />
    </svg>
  );
}

const icons = {
  calendar:
    "M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z",
  smile: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01",
  calculator:
    "M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM8 6h8M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01",
  user: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
  card: "M2 7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2zM2 10h20",
  settings:
    "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-2.82 1.17V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-2.82-1.17l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 3 13.35H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.17-2.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9.91 3H10a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 2.82 1.17l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 20.91 10H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z",
  arrow: "M5 12h14M12 5l7 7-7 7",
} as const;

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-sm font-medium text-muted-foreground">{title}</h2>
      {children}
    </div>
  );
}

// The commands most sections share: two groups with icons and a disabled one. Only one mounted
// list at a time takes the shortcuts, or a key press would run each list's command.
function Commands({ shortcuts = false }: { shortcuts?: boolean }) {
  return (
    <>
      <CommandGroup>
        <CommandGroupLabel>Suggestions</CommandGroupLabel>
        <CommandItem value="calendar">
          <CommandItemIcon>
            <Icon d={icons.calendar} />
          </CommandItemIcon>
          <CommandItemText>Calendar</CommandItemText>
        </CommandItem>
        <CommandItem value="emoji" keywords={["smiley", "emoticon"]}>
          <CommandItemIcon>
            <Icon d={icons.smile} />
          </CommandItemIcon>
          <CommandItemText>Search emoji</CommandItemText>
        </CommandItem>
        <CommandItem value="calculator" disabled>
          <CommandItemIcon>
            <Icon d={icons.calculator} />
          </CommandItemIcon>
          <CommandItemText>Calculator</CommandItemText>
        </CommandItem>
      </CommandGroup>
      <CommandSeparator />
      <CommandGroup>
        <CommandGroupLabel>Settings</CommandGroupLabel>
        <CommandItem value="profile" shortcut={shortcuts ? "mod+shift+p" : undefined}>
          <CommandItemIcon>
            <Icon d={icons.user} />
          </CommandItemIcon>
          <CommandItemText>Profile</CommandItemText>
          <CommandShortcut />
        </CommandItem>
        <CommandItem value="billing" shortcut={shortcuts ? "mod+shift+b" : undefined}>
          <CommandItemIcon>
            <Icon d={icons.card} />
          </CommandItemIcon>
          <CommandItemText>Billing</CommandItemText>
          <CommandShortcut />
        </CommandItem>
        <CommandItem value="settings" shortcut={shortcuts ? "mod+shift+s" : undefined}>
          <CommandItemIcon>
            <Icon d={icons.settings} />
          </CommandItemIcon>
          <CommandItemText>Settings</CommandItemText>
          <CommandShortcut />
        </CommandItem>
      </CommandGroup>
    </>
  );
}

const data: CommandData = [
  {
    type: "group",
    label: "General",
    items: [
      { value: "inbox", label: "Open inbox", shortcut: "mod+shift+i" },
      { value: "new-issue", label: "New issue", keywords: ["create", "bug"] },
      {
        value: "theme",
        label: "Change theme…",
        items: [
          { value: "light", label: "Light" },
          { value: "dark", label: "Dark" },
          { value: "system", label: "System" },
        ],
      },
    ],
  },
  { type: "separator" },
  {
    type: "group",
    label: "Help",
    items: [
      { value: "docs", label: "Documentation" },
      { value: "feedback", label: "Send feedback" },
    ],
  },
];

const issues = [
  "Login fails on Safari",
  "Login button misaligned",
  "Logout keeps the session",
  "Dark mode flashes on load",
  "Dialog traps focus twice",
  "Toast stacks overflow",
];

// A fake server: it answers after a pause, so typing shows the loading state first.
function useIssues(query: string) {
  const [results, setResults] = useState<string[]>(issues);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      const needle = query.trim().toLowerCase();
      setResults(issues.filter((issue) => issue.toLowerCase().includes(needle)));
      setLoading(false);
    }, 700);
    return () => clearTimeout(timer);
  }, [query]);
  return { results, loading };
}

const controller = createCommandController();

export function CommandDemo() {
  const [ran, setRan] = useState("nothing yet");
  const [query, setQuery] = useState("");
  const [highlighted, setHighlighted] = useState<string | null>(null);
  const [pages, setPages] = useState<string[]>([]);
  const [pending, setPending] = useState("none");
  const { results, loading } = useIssues(query);
  return (
    <section className="flex max-w-xl flex-col gap-10">
      <Section title="default">
        <Command onAction={setRan}>
          <CommandInput aria-label="Search commands" placeholder="Type a command or search…" />
          <CommandEmpty />
          <CommandList>
            <Commands shortcuts />
          </CommandList>
        </Command>
        <p className="text-sm text-muted-foreground">
          Ran: {ran}. Type &ldquo;smiley&rdquo; to find Search emoji by a keyword, or press
          Ctrl+Shift+P (⌘⇧P) from anywhere on the page to run Profile.
        </p>
      </Section>

      <Section title="command palette (⌘K / Ctrl+K)">
        <CommandDialog>
          <CommandDialogTrigger shortcut="mod+k" className="w-64 self-start">
            Search documentation…
          </CommandDialogTrigger>
          <CommandDialogContent title="Search documentation">
            <Command onAction={setRan}>
              <CommandInput aria-label="Search documentation" placeholder="Search…" />
              <CommandEmpty />
              <CommandList className="max-h-80">
                <CommandGroup>
                  <CommandGroupLabel>Getting started</CommandGroupLabel>
                  {["Introduction", "Installation", "Theming", "Registry"].map((page) => (
                    <CommandItem key={page} value={page.toLowerCase()}>
                      <CommandItemIcon mirror>
                        <Icon d={icons.arrow} />
                      </CommandItemIcon>
                      <CommandItemText>{page}</CommandItemText>
                    </CommandItem>
                  ))}
                </CommandGroup>
                <CommandSeparator />
                <Commands />
              </CommandList>
            </Command>
          </CommandDialogContent>
        </CommandDialog>
        <p className="text-sm text-muted-foreground">
          Choosing a command runs it and closes the palette; focus returns to the trigger.
        </p>
      </Section>

      <Section title="empty state">
        <Command defaultQuery="xylophone">
          <CommandInput aria-label="Search fruit" />
          <CommandEmpty>No fruit matches. Try &ldquo;apple&rdquo;.</CommandEmpty>
          <CommandList>
            {["Apple", "Banana", "Cherry"].map((fruit) => (
              <CommandItem key={fruit} value={fruit.toLowerCase()}>
                <CommandItemText>{fruit}</CommandItemText>
              </CommandItem>
            ))}
          </CommandList>
        </Command>
      </Section>

      <Section title="pages">
        <Command onAction={setRan}>
          <CommandInput
            aria-label="Search actions"
            placeholder="Choose Switch team, then Backspace to go back"
          />
          <CommandEmpty />
          <CommandList>
            <CommandPage>
              <CommandItem value="team" page="teams">
                <CommandItemText>Switch team…</CommandItemText>
              </CommandItem>
              <CommandItem value="logout">
                <CommandItemText>Log out</CommandItemText>
              </CommandItem>
            </CommandPage>
            <CommandPage value="teams">
              {["Acme", "Globex", "Initech"].map((team) => (
                <CommandItem key={team} value={team.toLowerCase()}>
                  <CommandItemText>{team}</CommandItemText>
                </CommandItem>
              ))}
            </CommandPage>
          </CommandList>
        </Command>
      </Section>

      <Section title="items as data, with a page">
        <Command items={data} onAction={setRan}>
          <CommandInput aria-label="Search actions" placeholder="Search actions…" />
          <CommandEmpty />
          <CommandList />
        </Command>
      </Section>

      <Section title="async results and loading">
        <Command
          filter={false}
          status={loading ? "loading" : "idle"}
          query={query}
          onQueryChange={setQuery}
        >
          <CommandInput aria-label="Search issues" placeholder="Search issues, like “login”…" />
          <CommandStatus>{(state) => (state.loading ? "Loading issues…" : null)}</CommandStatus>
          <CommandEmpty>
            {(state) => (state.empty && !state.loading ? "No issues." : null)}
          </CommandEmpty>
          <CommandList>
            {results.map((issue) => (
              <CommandItem key={issue} value={issue}>
                <CommandItemText>{issue}</CommandItemText>
              </CommandItem>
            ))}
          </CommandList>
        </Command>
      </Section>

      <Section title="pending actions">
        <Command
          onAction={(value) => {
            setPending(`${value} running`);
            return new Promise<void>((resolve, reject) =>
              setTimeout(() => {
                if (value === "sync") {
                  setPending("sync failed, try again");
                  reject(new Error("Offline"));
                } else {
                  setPending(`${value} done`);
                  resolve();
                }
              }, 1500),
            );
          }}
        >
          <CommandInput aria-label="Search actions" />
          <CommandList>
            <CommandItem value="deploy">
              <CommandItemText>Deploy to production</CommandItemText>
            </CommandItem>
            <CommandItem value="sync">
              <CommandItemText>Sync with server (fails)</CommandItemText>
            </CommandItem>
          </CommandList>
        </Command>
        <p className="text-sm text-muted-foreground">Status: {pending}</p>
      </Section>

      <Section title="controlled, and a controller">
        <div className="flex flex-wrap gap-2">
          <Button size="sm" variant="outline" onClick={() => controller.setQuery("bil")}>
            Search &ldquo;bil&rdquo;
          </Button>
          <Button size="sm" variant="outline" onClick={() => controller.setValue("settings")}>
            Highlight Settings
          </Button>
          <Button size="sm" variant="outline" onClick={() => controller.run()}>
            Run highlighted
          </Button>
          <Button size="sm" variant="ghost" onClick={() => controller.setQuery("")}>
            Clear
          </Button>
        </div>
        <Command
          controller={controller}
          onValueChange={setHighlighted}
          onPagesChange={setPages}
          onAction={setRan}
        >
          <CommandInput aria-label="Search commands" />
          <CommandEmpty />
          <CommandList className="max-h-56">
            <Commands />
          </CommandList>
        </Command>
        <p className="text-sm text-muted-foreground">
          Highlighted: {highlighted ?? "none"}, pages: [{pages.join(", ")}], ran: {ran}
        </p>
      </Section>
    </section>
  );
}
