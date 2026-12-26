import {
  Button,
  Checkbox,
  createMenuController,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  Menu,
  MenuContent,
  MenuItem,
  MenuSeparator,
  MenuTrigger,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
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

const more =
  "M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM19 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM5 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z";
const inbox =
  "M22 12h-6l-2 3h-4l-2-3H2M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z";

const invoices = [
  { id: "INV001", status: "Paid", method: "Credit card", amount: 250 },
  { id: "INV002", status: "Pending", method: "PayPal", amount: 150 },
  { id: "INV003", status: "Unpaid", method: "Bank transfer", amount: 1350 },
  { id: "INV004", status: "Paid", method: "Credit card", amount: 450 },
  { id: "INV005", status: "Paid", method: "PayPal", amount: 87.5 },
];

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const total = invoices.reduce((sum, invoice) => sum + invoice.amount, 0);

type Member = { name: string; email: string; role: string };

const members: Member[] = [
  { name: "Ada Lovelace", email: "ada@example.com", role: "Owner" },
  { name: "Grace Hopper", email: "grace@example.com", role: "Editor" },
  { name: "Alan Turing", email: "alan@example.com", role: "Viewer" },
  { name: "Katherine Johnson", email: "katherine@example.com", role: "Editor" },
];

const memberActions = createMenuController<Member>();

const releases = [
  {
    version: "0.4.0",
    date: "2026-12-01",
    author: "Ada Lovelace",
    commits: 128,
    files: 342,
    additions: 12480,
    deletions: 3214,
    size: "48.2 kB",
  },
  {
    version: "0.3.2",
    date: "2026-11-14",
    author: "Grace Hopper",
    commits: 12,
    files: 18,
    additions: 240,
    deletions: 96,
    size: "45.9 kB",
  },
  {
    version: "0.3.1",
    date: "2026-11-02",
    author: "Alan Turing",
    commits: 7,
    files: 9,
    additions: 88,
    deletions: 41,
    size: "45.7 kB",
  },
];

const count = new Intl.NumberFormat("en-US");

function Selectable() {
  const [selected, setSelected] = useState<string[]>(["grace@example.com"]);
  const [log, setLog] = useState("");
  const all = selected.length === members.length;
  return (
    <>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>
              <Checkbox
                aria-label="Select all"
                checked={all ? true : selected.length > 0 ? "indeterminate" : false}
                onCheckedChange={() => setSelected(all ? [] : members.map((m) => m.email))}
              />
            </TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {members.map((member) => {
            const checked = selected.includes(member.email);
            return (
              <TableRow key={member.email} data-selected={checked || undefined}>
                <TableCell>
                  <Checkbox
                    aria-label={`Select ${member.name}`}
                    checked={checked}
                    onCheckedChange={(next) =>
                      setSelected((emails) =>
                        next === true
                          ? [...emails, member.email]
                          : emails.filter((email) => email !== member.email),
                      )
                    }
                  />
                </TableCell>
                <TableCell>{member.name}</TableCell>
                <TableCell>{member.email}</TableCell>
                <TableCell>{member.role}</TableCell>
                <TableCell className="w-px">
                  <MenuTrigger
                    controller={memberActions}
                    payload={member}
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`Actions for ${member.name}`}
                  >
                    <Icon d={more} />
                  </MenuTrigger>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
      <Menu
        controller={memberActions}
        onAction={(value) => setLog(`${value} ${memberActions.getPayload()?.name}`)}
      >
        <MenuContent align="end">
          <MenuItem value="Edited">Edit</MenuItem>
          <MenuItem value="Copied the email of">Copy email</MenuItem>
          <MenuSeparator />
          <MenuItem value="Removed" destructive>
            Remove
          </MenuItem>
        </MenuContent>
      </Menu>
      <p className="text-sm text-muted-foreground" aria-live="polite">
        {selected.length} of {members.length} selected.{log && ` ${log}.`}
      </p>
    </>
  );
}

export function TableDemo() {
  const [empty, setEmpty] = useState(true);
  return (
    <section className="flex flex-col gap-10">
      <Section title="numbers with a footer total">
        <Table>
          <TableCaption>Invoices from December.</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead>Invoice</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Method</TableHead>
              <TableHead numeric>Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {invoices.map((invoice) => (
              <TableRow key={invoice.id}>
                <TableCell>{invoice.id}</TableCell>
                <TableCell>{invoice.status}</TableCell>
                <TableCell>{invoice.method}</TableCell>
                <TableCell numeric>{money.format(invoice.amount)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableCell colSpan={3}>Total</TableCell>
              <TableCell numeric>{money.format(total)}</TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </Section>

      <Section title="selected rows and row actions">
        <Selectable />
      </Section>

      <Section title="wide, scrolling sideways">
        <div className="max-w-md">
          <Table>
            <TableCaption>Releases. Scroll sideways for every column.</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>Version</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Author</TableHead>
                <TableHead numeric>Commits</TableHead>
                <TableHead numeric>Files</TableHead>
                <TableHead numeric>Additions</TableHead>
                <TableHead numeric>Deletions</TableHead>
                <TableHead numeric>Bundle size</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {releases.map((release) => (
                <TableRow key={release.version}>
                  <TableCell>{release.version}</TableCell>
                  <TableCell>{release.date}</TableCell>
                  <TableCell>{release.author}</TableCell>
                  <TableCell numeric>{count.format(release.commits)}</TableCell>
                  <TableCell numeric>{count.format(release.files)}</TableCell>
                  <TableCell numeric>+{count.format(release.additions)}</TableCell>
                  <TableCell numeric>−{count.format(release.deletions)}</TableCell>
                  <TableCell numeric>{release.size}</TableCell>
                  <TableCell>
                    <Button variant="outline" size="sm">
                      Notes
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Section>

      <Section title="empty">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Invoice</TableHead>
              <TableHead>Status</TableHead>
              <TableHead numeric>Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {empty ? (
              <TableRow>
                <TableCell colSpan={3}>
                  <Empty>
                    <EmptyHeader>
                      <EmptyMedia variant="icon">
                        <Icon d={inbox} />
                      </EmptyMedia>
                      <EmptyTitle>No invoices yet</EmptyTitle>
                      <EmptyDescription>Invoices show up here once you send one.</EmptyDescription>
                    </EmptyHeader>
                    <EmptyContent>
                      <Button size="sm" onClick={() => setEmpty(false)}>
                        Send an invoice
                      </Button>
                    </EmptyContent>
                  </Empty>
                </TableCell>
              </TableRow>
            ) : (
              <TableRow>
                <TableCell>INV001</TableCell>
                <TableCell>Pending</TableCell>
                <TableCell numeric>{money.format(250)}</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
        {!empty && (
          <Button variant="outline" size="sm" className="self-start" onClick={() => setEmpty(true)}>
            Clear
          </Button>
        )}
      </Section>
    </section>
  );
}
