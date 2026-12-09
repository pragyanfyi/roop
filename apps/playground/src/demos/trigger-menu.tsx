import {
  Button,
  createTriggerMenuController,
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  type TriggerDefinition,
  TriggerMenu,
  TriggerMenuContent,
  type TriggerMenuDataItem,
  TriggerMenuEmpty,
  TriggerMenuGroup,
  TriggerMenuGroupLabel,
  TriggerMenuHint,
  TriggerMenuInput,
  TriggerMenuItem,
  TriggerMenuItemIcon,
  TriggerMenuList,
  TriggerMenuSeparator,
  TriggerMenuStatus,
} from "@roop/ui";
import { type ReactNode, useState } from "react";

const people = [
  { value: "hollis", label: "Hollis Grant" },
  { value: "ines", label: "Inès Moreau" },
  { value: "kofi", label: "Kofi Mensah" },
  { value: "wren", label: "Wren Takahashi" },
  { value: "tomasz", label: "Tomasz Wójcik" },
];

const channels = [
  "announcements",
  "design",
  "design-reviews",
  "engineering",
  "general",
  "launches",
  "support",
];

// A stand-in for a server search: channels whose name holds the query, after a pause. A newer
// query aborts the older one, so only its results land.
function searchChannels(query: string, { signal }: { signal: AbortSignal }) {
  return new Promise<TriggerMenuDataItem[]>((resolve, reject) => {
    const timer = setTimeout(
      () =>
        resolve(
          channels
            .filter((channel) => channel.includes(query.toLowerCase()))
            .map((channel) => ({ value: channel, label: channel })),
        ),
      600,
    );
    signal.addEventListener("abort", () => {
      clearTimeout(timer);
      reject(signal.reason);
    });
  });
}

const statusCommand = {
  value: "status",
  label: "status",
  arguments: [
    { name: "status", hint: "<status>", required: true, items: ["available", "busy", "away"] },
    {
      name: "until",
      hint: "[until]",
      items: ["30m", "1h", "4h", "today"],
      allowCustomValue: false,
    },
  ],
};

const commands: TriggerMenuDataItem[] = [
  statusCommand,
  {
    value: "search",
    label: "search",
    arguments: [{ name: "query", hint: "<query>", required: true }],
  },
  { value: "away", label: "away", after: "submit" },
  { value: "clear", label: "clear" },
];

const everyTrigger: TriggerDefinition[] = [
  { char: "@", items: people },
  { char: "/", boundary: "start", items: commands },
  { char: "#", items: searchChannels },
];

// 10,000 generated teammates. The loader returns the first 50 that match, so the list stays
// short however many there are.
const first = ["Ada", "Bo", "Cyra", "Dev", "Eli", "Femi", "Gus", "Hana", "Ivo", "Jun"];
const last = ["Abara", "Berg", "Costa", "Diaz", "Eze", "Fox", "Gray", "Haas", "Ito", "Jain"];
const crowd = Array.from({ length: 10_000 }, (_, index) => {
  const name = `${first[index % 10]} ${last[Math.floor(index / 10) % 10]} ${Math.floor(index / 100) + 1}`;
  return { value: `user-${index}`, label: name };
});

function searchCrowd(query: string) {
  const needle = query.toLowerCase();
  const matches = crowd.filter((person) => person.label.toLowerCase().includes(needle));
  return { matches: matches.slice(0, 50), total: matches.length };
}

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

const iconCommands = [
  {
    value: "reply",
    mirror: true,
    icon: (
      <Icon>
        <path d="M9 17 4 12l5-5" />
        <path d="M20 18v-2a4 4 0 0 0-4-4H4" />
      </Icon>
    ),
  },
  {
    value: "remind",
    icon: (
      <Icon>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </Icon>
    ),
  },
  {
    value: "search",
    icon: (
      <Icon>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </Icon>
    ),
  },
  {
    value: "share",
    icon: (
      <Icon>
        <path d="M12 3v12" />
        <path d="m7 8 5-5 5 5" />
        <path d="M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5" />
      </Icon>
    ),
  },
  {
    value: "clear",
    icon: (
      <Icon>
        <path d="M4 7h16" />
        <path d="M10 11v6M14 11v6" />
        <path d="M6 7l1 13a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-13" />
        <path d="M9 7V4h6v3" />
      </Icon>
    ),
  },
];

function PeopleList() {
  return (
    <TriggerMenuContent>
      <TriggerMenuEmpty>No one found.</TriggerMenuEmpty>
      <TriggerMenuList>
        {(state) =>
          (state.items as TriggerMenuDataItem[]).map((item) => (
            <TriggerMenuItem key={item.value} value={item.value} label={item.label}>
              {item.label}
            </TriggerMenuItem>
          ))
        }
      </TriggerMenuList>
    </TriggerMenuContent>
  );
}

// A running list of what the callbacks reported, newest first.
function useLog() {
  const [entries, setEntries] = useState<string[]>([]);
  const log = (entry: string) => setEntries((previous) => [entry, ...previous].slice(0, 4));
  return [entries, log] as const;
}

function Log({ entries, empty }: { entries: string[]; empty: string }) {
  return (
    <ul className="flex flex-col gap-0.5 text-sm text-muted-foreground">
      {entries.length === 0 ? (
        <li>{empty}</li>
      ) : (
        entries.map((entry, index) => <li key={`${index}-${entry}`}>{entry}</li>)
      )}
    </ul>
  );
}

function Commands() {
  const [entries, log] = useLog();
  return (
    <form
      className="flex flex-col gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        log(`Sent “${new FormData(event.currentTarget).get("message")}”`);
      }}
    >
      <TriggerMenu
        triggers={[{ char: "/", boundary: "start", items: commands }]}
        onSelect={(value, details) =>
          log(["Chose", `/${value}`, ...Object.values(details.arguments)].join(" "))
        }
      >
        <Field name="message">
          <FieldLabel>Message</FieldLabel>
          <TriggerMenuInput placeholder="Type / for commands…" />
          <FieldDescription>
            Type /status, Tab to choose a status and an optional time, Enter to finish. /away sends
            at once.
          </FieldDescription>
        </Field>
        <TriggerMenuStatus />
        <TriggerMenuHint />
      </TriggerMenu>
      <Log entries={entries} empty="Choose a command." />
    </form>
  );
}

function LargeList() {
  const [total, setTotal] = useState(crowd.length);
  return (
    <TriggerMenu
      triggers={[
        {
          char: "@",
          items: (query) => {
            const result = searchCrowd(query);
            setTotal(result.total);
            return result.matches;
          },
        },
      ]}
    >
      <Field>
        <FieldLabel>Message</FieldLabel>
        <TriggerMenuInput placeholder="Type @ and part of a name…" />
        <FieldDescription>10,000 teammates. The list shows the first 50 matches.</FieldDescription>
      </Field>
      <TriggerMenuContent>
        <TriggerMenuStatus>
          {(state) =>
            state.loading
              ? "Searching…"
              : state.count
                ? `${state.count} of ${total.toLocaleString("en-US")} teammates`
                : ""
          }
        </TriggerMenuStatus>
        <TriggerMenuEmpty>No one found.</TriggerMenuEmpty>
        <TriggerMenuList />
      </TriggerMenuContent>
    </TriggerMenu>
  );
}

function Positioned() {
  const [field, setField] = useState<HTMLDivElement | null>(null);
  return (
    <TriggerMenu triggers={[{ char: "@", items: people }]}>
      <Field ref={setField}>
        <FieldLabel>Comment</FieldLabel>
        <TriggerMenuInput placeholder="Type @ to mention someone…" />
      </Field>
      <TriggerMenuContent side="top" align="start" sideOffset={8} anchor={field} />
    </TriggerMenu>
  );
}

function Controlled() {
  const [open, setOpen] = useState(false);
  const [entries, log] = useLog();
  return (
    <div className="flex flex-col gap-3">
      <TriggerMenu
        triggers={[
          { char: "@", items: people },
          { char: "/", boundary: "start", items: [statusCommand] },
        ]}
        open={open}
        onOpenChange={(next, details) => {
          setOpen(next);
          log(`${next ? "Opening" : "Closing"} (${details.reason})`);
        }}
        onQueryChange={(query, details) =>
          log(`Query “${query}”${details.argument ? ` for ${details.argument}` : ""}`)
        }
        shortcut="ctrl+j"
      >
        <Field>
          <FieldLabel>Message</FieldLabel>
          <TriggerMenuInput placeholder="Type @ or /…" />
          <FieldDescription>
            Open: {String(open)}. Press Escape, then Control+J to reopen.
          </FieldDescription>
        </Field>
      </TriggerMenu>
      <Log entries={entries} empty="Type @ to see the callbacks." />
    </div>
  );
}

function Controller() {
  const [menu] = useState(createTriggerMenuController);
  const [entries, log] = useLog();
  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-2">
        <Button
          variant="outline"
          size="sm"
          onMouseDown={(event) => event.preventDefault()}
          onClick={async () => {
            const closed = await menu.open({ trigger: "@" });
            log(`Closed (${closed.reason})`);
          }}
        >
          Mention
        </Button>
        <Button
          variant="outline"
          size="sm"
          onMouseDown={(event) => event.preventDefault()}
          onClick={() =>
            menu.insert(new Date().toLocaleDateString("en-US", { month: "long", day: "numeric" }))
          }
        >
          Insert Date
        </Button>
      </div>
      <TriggerMenu controller={menu} triggers={[{ char: "@", items: people }]}>
        <Field>
          <FieldLabel>Message</FieldLabel>
          <TriggerMenuInput placeholder="Write a message…" />
        </Field>
        <PeopleList />
      </TriggerMenu>
      <Log entries={entries} empty="Press Mention and choose someone." />
    </div>
  );
}

export function TriggerMenuDemo() {
  return (
    <section className="flex max-w-md flex-col gap-10">
      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">mentions</h2>
        <TriggerMenu triggers={[{ char: "@", type: "mention", items: people }]}>
          <Field>
            <FieldLabel>Message</FieldLabel>
            <TriggerMenuInput placeholder="Type @ to mention someone…" />
            <FieldDescription>Narrow the list with a name, then press Enter.</FieldDescription>
          </Field>
          <TriggerMenuStatus />
          <PeopleList />
        </TriggerMenu>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">triggers as data</h2>
        <TriggerMenu triggers={everyTrigger}>
          <Field>
            <FieldLabel>Message</FieldLabel>
            <TriggerMenuInput placeholder="Type @, / or #…" />
            <FieldDescription>
              @ for people, / at the start for commands, # to load channels.
            </FieldDescription>
          </Field>
          <TriggerMenuStatus />
        </TriggerMenu>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">commands with arguments</h2>
        <Commands />
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">icons</h2>
        <TriggerMenu triggers={[{ char: "/", boundary: "start", type: "command" }]}>
          <Field>
            <FieldLabel>Message</FieldLabel>
            <TriggerMenuInput placeholder="Type / for commands…" />
          </Field>
          <TriggerMenuStatus />
          <TriggerMenuContent>
            <TriggerMenuList>
              {iconCommands.map((command) => (
                <TriggerMenuItem key={command.value} value={command.value}>
                  <TriggerMenuItemIcon mirror={command.mirror}>{command.icon}</TriggerMenuItemIcon>
                  {command.value}
                </TriggerMenuItem>
              ))}
            </TriggerMenuList>
          </TriggerMenuContent>
        </TriggerMenu>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">loading items</h2>
        <TriggerMenu triggers={[{ char: "#", type: "channel", items: searchChannels }]}>
          <Field>
            <FieldLabel>Message</FieldLabel>
            <TriggerMenuInput placeholder="Type # to link a channel…" />
            <FieldDescription>Channels load after a pause in typing.</FieldDescription>
          </Field>
          <TriggerMenuContent>
            <TriggerMenuStatus>
              {(state) =>
                state.loading
                  ? "Loading channels…"
                  : state.count
                    ? `${state.count} ${state.count === 1 ? "channel" : "channels"}`
                    : ""
              }
            </TriggerMenuStatus>
            <TriggerMenuEmpty>
              {(state) =>
                state.empty && !state.loading ? `No channels match “${state.query}”.` : null
              }
            </TriggerMenuEmpty>
            <TriggerMenuList />
          </TriggerMenuContent>
        </TriggerMenu>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">large list</h2>
        <LargeList />
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">
          groups, separators, disabled items and custom insert
        </h2>
        <TriggerMenu
          triggers={[
            {
              char: "@",
              spaces: 2,
              maxLength: 30,
              filter: "startsWith",
              insert: (item) => `@${item.label.split(" ")[0]} `,
            },
          ]}
        >
          <Field>
            <FieldLabel>Message</FieldLabel>
            <TriggerMenuInput placeholder="Type @ and a first name…" />
            <FieldDescription>
              Inserts the first name. Notify everyone inserts @here; Tomasz is deactivated.
            </FieldDescription>
          </Field>
          <TriggerMenuStatus />
          <TriggerMenuContent>
            <TriggerMenuEmpty>No one found.</TriggerMenuEmpty>
            <TriggerMenuList>
              <TriggerMenuGroup>
                <TriggerMenuGroupLabel>People</TriggerMenuGroupLabel>
                {people.map((person) => (
                  <TriggerMenuItem
                    key={person.value}
                    value={person.value}
                    label={person.label}
                    disabled={person.value === "tomasz"}
                  >
                    <span className="flex-1 truncate">{person.label}</span>
                    <span className="text-xs text-muted-foreground">
                      {person.value === "tomasz" ? "Deactivated" : `@${person.value}`}
                    </span>
                  </TriggerMenuItem>
                ))}
              </TriggerMenuGroup>
              <TriggerMenuSeparator />
              <TriggerMenuItem
                value="here"
                label="here"
                keywords={["everyone", "channel"]}
                onSelect={(_, details) => details.insert("@here ")}
              >
                <TriggerMenuItemIcon>
                  <Icon>
                    <circle cx="9" cy="8" r="4" />
                    <path d="M2 21a7 7 0 0 1 14 0" />
                    <path d="M16 4a4 4 0 0 1 0 8M22 21a7 7 0 0 0-4-6.3" />
                  </Icon>
                </TriggerMenuItemIcon>
                Notify everyone here
              </TriggerMenuItem>
            </TriggerMenuList>
          </TriggerMenuContent>
        </TriggerMenu>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">single line</h2>
        <TriggerMenu triggers={[{ char: "@", items: people }]} autoHighlight={false} loop={false}>
          <Field>
            <FieldLabel>Task</FieldLabel>
            <TriggerMenuInput render={<input />} placeholder="Type @ to assign someone…" />
            <FieldDescription>
              Nothing is highlighted until Down Arrow, so Enter can still submit.
            </FieldDescription>
          </Field>
          <TriggerMenuStatus />
        </TriggerMenu>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">above the field</h2>
        <Positioned />
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">controlled</h2>
        <Controlled />
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">controller</h2>
        <Controller />
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">invalid and disabled</h2>
        <TriggerMenu triggers={[{ char: "@", items: people }]}>
          <Field invalid>
            <FieldLabel>Message</FieldLabel>
            <TriggerMenuInput defaultValue="Can someone review this?" />
            <FieldError>Mention at least one reviewer.</FieldError>
          </Field>
        </TriggerMenu>
        <TriggerMenu triggers={[{ char: "@", items: people }]}>
          <Field disabled>
            <FieldLabel>Message</FieldLabel>
            <TriggerMenuInput defaultValue="Thanks @Kofi Mensah!" />
            <FieldDescription>The thread is locked.</FieldDescription>
          </Field>
        </TriggerMenu>
      </div>
    </section>
  );
}
