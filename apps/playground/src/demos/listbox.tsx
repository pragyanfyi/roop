import {
  Button,
  createListboxController,
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  Input,
  Label,
  Listbox,
  type ListboxData,
  ListboxGroup,
  ListboxGroupLabel,
  ListboxItem,
  ListboxItemContent,
  ListboxItemDescription,
  ListboxItemIcon,
  ListboxSeparator,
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

function Note({ children }: { children: ReactNode }) {
  return <p className="text-sm text-muted-foreground">{children}</p>;
}

function Icon({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d={path} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const toppings = [
  { value: "basil", label: "Basil" },
  { value: "cheese", label: "Extra cheese" },
  { value: "mushroom", label: "Mushroom" },
  { value: "olive", label: "Olive" },
  { value: "onion", label: "Onion" },
];

const mailboxes = [
  { value: "inbox", label: "Inbox", path: "M4 4h16v16H4zM4 14h5l1 2h4l1-2h5" },
  { value: "drafts", label: "Drafts", path: "M4 20h4L20 8l-4-4L4 16z" },
  { value: "sent", label: "Sent", path: "M4 12h16M14 6l6 6-6 6", mirror: true },
  { value: "other", label: "Everything else" },
];

const plans = [
  { value: "hobby", label: "Hobby", description: "One project, for trying things out" },
  { value: "pro", label: "Pro", description: "Unlimited projects and a custom domain" },
  { value: "team", label: "Team", description: "Shared projects, roles and a longer history" },
  { value: "enterprise", label: "Enterprise", description: "Contact sales", disabled: true },
];

const planIcon = "M12 3 3 8l9 5 9-5zM3 16l9 5 9-5";

const timezones = Array.from({ length: 27 }, (_, index) => {
  const offset = index - 12;
  const hours = String(Math.abs(offset)).padStart(2, "0");
  return { value: `utc${offset}`, label: `UTC${offset < 0 ? "−" : "+"}${hours}:00` };
});

type Region = { id: string; latency: number };

const regions: ListboxData<Region> = [
  { value: { id: "fra", latency: 18 }, label: "Frankfurt" },
  { value: { id: "bom", latency: 96 }, label: "Mumbai" },
  { type: "separator" },
  {
    type: "group",
    label: "Coming soon",
    items: [{ value: { id: "gru", latency: 0 }, label: "São Paulo", disabled: true }],
  },
];

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// ui-sdk's listbox has no dragging, so buttons beside it move the selected option. The option
// keeps its selection, and keys follow the new order.
function Reorder() {
  const [columns, setColumns] = useState(["Name", "Status", "Owner", "Due date"]);
  const [value, setValue] = useState<string | null>("Status");
  const index = value === null ? -1 : columns.indexOf(value);

  function move(step: number) {
    if (value === null) return;
    const next = columns.filter((column) => column !== value);
    next.splice(index + step, 0, value);
    setColumns(next);
  }

  return (
    <>
      <Listbox aria-label="Columns" items={columns} value={value} onValueChange={setValue} />
      <div className="flex gap-2">
        <Button variant="outline" size="sm" disabled={index < 1} onClick={() => move(-1)}>
          Move up
        </Button>
        <Button
          variant="outline"
          size="sm"
          disabled={index === -1 || index === columns.length - 1}
          onClick={() => move(1)}
        >
          Move down
        </Button>
      </div>
    </>
  );
}

// A listbox may only hold options, so the message takes the list's place when nothing matches.
function Filtered() {
  const [query, setQuery] = useState("");
  const [value, setValue] = useState<string | null>(null);
  const matches = toppings.filter(({ label }) => label.toLowerCase().includes(query.toLowerCase()));

  return (
    <>
      <div className="flex flex-col gap-2">
        <Label htmlFor="listbox-filter">Find a topping</Label>
        <Input
          id="listbox-filter"
          placeholder="Try “pineapple”"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>
      {matches.length > 0 && (
        <Listbox aria-label="Toppings" items={matches} value={value} onValueChange={setValue} />
      )}
      <div role="status" className="text-center text-sm text-muted-foreground">
        {matches.length === 0 && (
          <p className="rounded-lg border border-dashed p-6">No toppings found.</p>
        )}
      </div>
    </>
  );
}

// Buttons outside the list drive it through this controller.
const controller = createListboxController<string, true>();

export function ListboxDemo() {
  const [log, setLog] = useState("Nothing selected yet.");
  const [frequency, setFrequency] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState("");

  return (
    <section className="flex max-w-sm flex-col gap-10">
      <Section title="default">
        <Field>
          <FieldLabel>Theme</FieldLabel>
          <Listbox defaultValue="System" items={["Light", "Dark", "System"]} />
          <FieldDescription>Arrow keys select as they move.</FieldDescription>
        </Field>
      </Section>

      <Section title="multiple, with a controller">
        <Field>
          <FieldLabel>Toppings</FieldLabel>
          <Listbox
            multiple
            defaultValue={["cheese"]}
            items={toppings}
            controller={controller}
            onValueChange={(value, details) =>
              setLog(`${value.join(", ") || "Nothing"} (${details.reason})`)
            }
          />
          <FieldDescription>
            Press or Space toggles, Shift selects a range, and Ctrl or ⌘ with A selects all.
          </FieldDescription>
        </Field>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => controller.selectAll()}>
            Select all
          </Button>
          <Button variant="outline" size="sm" onClick={() => controller.clear()}>
            Clear
          </Button>
          <Button variant="outline" size="sm" onClick={() => controller.focus()}>
            Focus
          </Button>
        </div>
        <Note>{log}</Note>
      </Section>

      <Section title="groups, separator and disabled options">
        <Listbox aria-label="Produce" defaultValue="banana">
          <ListboxGroup>
            <ListboxGroupLabel>Fruits</ListboxGroupLabel>
            <ListboxItem value="apple">Apple</ListboxItem>
            <ListboxItem value="banana">Banana</ListboxItem>
            <ListboxItem value="cherry" disabled>
              Cherry (out of season)
            </ListboxItem>
          </ListboxGroup>
          <ListboxSeparator />
          <ListboxGroup>
            <ListboxGroupLabel>Vegetables</ListboxGroupLabel>
            <ListboxItem value="carrot">Carrot</ListboxItem>
            <ListboxItem value="spinach">Spinach</ListboxItem>
          </ListboxGroup>
        </Listbox>
      </Section>

      <Section title="icons">
        <Note>An option without an icon lines up with the others.</Note>
        <Listbox aria-label="Mailbox" defaultValue="inbox">
          {mailboxes.map(({ value, label, path, mirror }) => (
            <ListboxItem key={value} value={value}>
              {path && (
                <ListboxItemIcon mirror={mirror}>
                  <Icon path={path} />
                </ListboxItemIcon>
              )}
              {label}
            </ListboxItem>
          ))}
        </Listbox>
      </Section>

      <Section title="descriptions, manual activation">
        <Note>Arrow keys only move. Space, Enter or a press selects, and again clears.</Note>
        <Listbox aria-label="Plan" activation="manual" deselectable defaultValue="pro">
          {plans.map(({ value, label, description, disabled }) => (
            <ListboxItem key={value} value={value} label={label} disabled={disabled}>
              <ListboxItemIcon>
                <Icon path={planIcon} />
              </ListboxItemIcon>
              <ListboxItemContent>
                {label}
                <ListboxItemDescription>{description}</ListboxItemDescription>
              </ListboxItemContent>
            </ListboxItem>
          ))}
        </Listbox>
      </Section>

      <Section title="long list, focus on the list">
        <Note>
          It starts scrolled to the selected option. With virtualFocus the list keeps focus and
          points at the highlighted option.
        </Note>
        <Listbox aria-label="Time zone" virtualFocus defaultValue="utc9" items={timezones} />
      </Section>

      <Section title="horizontal">
        <Note>
          Left and Right move between options, and the row wraps when it runs out of room.
        </Note>
        <Listbox
          aria-label="Size"
          orientation="horizontal"
          loop={false}
          defaultValue="M"
          items={["XS", "S", "M", "L", { value: "XL", label: "XL", disabled: true }]}
        />
        <Listbox aria-label="Drink" orientation="horizontal" defaultValue="tea">
          <ListboxGroup>
            <ListboxGroupLabel>Hot</ListboxGroupLabel>
            <ListboxItem value="tea">Tea</ListboxItem>
            <ListboxItem value="coffee">Coffee</ListboxItem>
          </ListboxGroup>
          <ListboxSeparator />
          <ListboxItem value="water">Water</ListboxItem>
        </Listbox>
      </Section>

      <Section title="horizontal in a grid">
        <Note>Left and Right go through the months in order; Up and Down do nothing.</Note>
        <Listbox
          aria-label="Months"
          multiple
          orientation="horizontal"
          defaultValue={["Mar", "Apr"]}
          items={months}
          className="grid grid-cols-3"
        />
      </Section>

      <Section title="reordering">
        <Reorder />
      </Section>

      <Section title="filter and empty state">
        <Filtered />
      </Section>

      <Section title="invalid, controlled, in a form">
        <form
          className="flex flex-col gap-3"
          onSubmit={(event) => {
            event.preventDefault();
            setSubmitted(String(new FormData(event.currentTarget).get("frequency")));
          }}
          onReset={() => {
            setFrequency(null);
            setSubmitted("");
          }}
        >
          <Field invalid={frequency === null}>
            <FieldLabel>Email me</FieldLabel>
            <Listbox
              name="frequency"
              value={frequency}
              onValueChange={setFrequency}
              items={["Daily", "Weekly", "Never"]}
            />
            <FieldError>Pick how often.</FieldError>
          </Field>
          <div className="flex gap-2">
            <Button type="submit" size="sm" disabled={frequency === null}>
              Save
            </Button>
            <Button type="reset" size="sm" variant="outline">
              Reset
            </Button>
          </div>
          {submitted && <Note>Submitted: {submitted}</Note>}
        </form>
      </Section>

      <Section title="object values as data">
        <Listbox
          aria-label="Region"
          items={regions}
          itemToValue={(region) => region.id}
          defaultValue={{ id: "fra", latency: 18 }}
        />
      </Section>

      <Section title="states">
        <Field disabled>
          <FieldLabel>Channel</FieldLabel>
          <Listbox defaultValue="Stable" items={["Stable", "Beta"]} />
          <FieldDescription>Set by your organization.</FieldDescription>
        </Field>
        <Field>
          <FieldLabel>Workspace</FieldLabel>
          <Listbox readOnly defaultValue="Acme" items={["Acme", "Globex"]} />
          <FieldDescription>Read-only: focusable and submitted, but fixed.</FieldDescription>
        </Field>
      </Section>

      <Section title="right to left">
        <div dir="rtl" className="flex flex-col gap-3">
          <Listbox aria-label="Right to left" defaultValue="sent">
            {mailboxes.map(({ value, label, path, mirror }) => (
              <ListboxItem key={value} value={value}>
                {path && (
                  <ListboxItemIcon mirror={mirror}>
                    <Icon path={path} />
                  </ListboxItemIcon>
                )}
                {label}
              </ListboxItem>
            ))}
          </Listbox>
          <Listbox
            aria-label="Right to left, horizontal"
            orientation="horizontal"
            defaultValue="S"
            items={["S", "M", "L"]}
          />
        </div>
      </Section>
    </section>
  );
}
