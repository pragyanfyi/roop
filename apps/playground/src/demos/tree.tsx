import {
  Button,
  createTreeController,
  Input,
  Tree,
  TreeGroup,
  TreeItem,
  TreeItemCheckbox,
  type TreeItemData,
  TreeItemIndicator,
  TreeItemLabel,
  treeFromPaths,
  visibleTreeRows,
} from "@roop/ui";
import { type CSSProperties, type ReactNode, useMemo, useRef, useState } from "react";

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

function Frame({ children }: { children: ReactNode }) {
  return <div className="w-full max-w-sm rounded-xl border p-1">{children}</div>;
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

const icons = {
  file: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6",
  folder: "M4 4h5l2 3h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z",
  open: "m6 14 1.5-2.9A2 2 0 0 1 9.2 10H20a2 2 0 0 1 1.9 2.5l-1.5 6a2 2 0 0 1-2 1.5H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h4l2 3h8a2 2 0 0 1 2 2v1",
};

const paths = [
  "src/components/button.tsx",
  "src/components/dialog.tsx",
  "src/components/a-component-with-a-very-long-file-name-that-gets-cut-off.tsx",
  "src/lib/utils.ts",
  "src/index.ts",
  "tests/",
  "package.json",
  "README.md",
];
const files = treeFromPaths(paths);

function FileItems({ items }: { items: TreeItemData[] }) {
  return items.map((item) => (
    <TreeItem key={item.value} value={item.value} disabled={item.disabled}>
      <TreeItemLabel>
        {(state) => (
          <>
            <TreeItemIndicator />
            <Icon d={state.branch ? (state.expanded ? icons.open : icons.folder) : icons.file} />
            <span className="min-w-0 truncate">{item.label}</span>
            {state.pending && (
              <span className="ms-auto text-xs text-muted-foreground">Opening…</span>
            )}
          </>
        )}
      </TreeItemLabel>
      {item.children && (
        <TreeGroup>
          <FileItems items={item.children} />
        </TreeGroup>
      )}
    </TreeItem>
  ));
}

const folders: TreeItemData[] = [
  {
    value: "inbox",
    label: "Inbox",
    children: [
      { value: "updates", label: "Updates" },
      { value: "forums", label: "Forums" },
      { value: "promotions", label: "Promotions" },
    ],
  },
  {
    value: "projects",
    label: "Projects",
    children: [
      { value: "website", label: "Website" },
      { value: "mobile", label: "Mobile app" },
    ],
  },
  { value: "archive", label: "Archive" },
];

const permissions: TreeItemData[] = [
  {
    value: "content",
    label: "Content",
    children: [
      { value: "read", label: "Read" },
      { value: "write", label: "Write" },
      {
        value: "media",
        label: "Media",
        children: [
          { value: "upload", label: "Upload" },
          { value: "delete", label: "Delete", disabled: true },
        ],
      },
    ],
  },
  {
    value: "billing",
    label: "Billing",
    children: [
      { value: "invoices", label: "Invoices" },
      { value: "refunds", label: "Refunds" },
    ],
  },
];

const plans: TreeItemData[] = [
  {
    value: "plans",
    label: "Plans",
    children: [
      { value: "free", label: "Free" },
      { value: "pro", label: "Pro" },
      { value: "enterprise", label: "Enterprise", disabled: true },
    ],
  },
  {
    value: "legacy",
    label: "Legacy plans",
    disabled: true,
    children: [{ value: "starter", label: "Starter" }],
  },
  { value: "custom", label: "Custom" },
];

const docs: TreeItemData[] = [
  {
    value: "start",
    label: "Getting started",
    children: [
      { value: "introduction", label: "Introduction", href: "#introduction" },
      { value: "installation", label: "Installation", href: "#installation" },
    ],
  },
  {
    value: "components",
    label: "Components",
    children: [
      { value: "menu", label: "Menu", href: "#menu" },
      { value: "tree", label: "Tree", href: "#tree" },
    ],
  },
];

function DocsNav() {
  const [current, setCurrent] = useState("tree");
  return (
    <Tree
      aria-label="Docs"
      items={docs}
      mode="none"
      current={current}
      onAction={(value, { event }) => {
        // The page stays here instead of following the link.
        event?.preventDefault();
        if (!docs.some((section) => section.value === value)) setCurrent(value);
      }}
    />
  );
}

function Controlled() {
  const [controller] = useState(() => createTreeController());
  const [expanded, setExpanded] = useState<string[]>(["src"]);
  const [value, setValue] = useState<string | null>("src/index.ts");
  return (
    <>
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" size="sm" onClick={() => controller.expandAll()}>
          Expand all
        </Button>
        <Button variant="outline" size="sm" onClick={() => controller.collapseAll()}>
          Collapse all
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            controller.setValue("src/lib/utils.ts");
            controller.reveal("src/lib/utils.ts");
          }}
        >
          Find utils.ts
        </Button>
      </div>
      <Frame>
        <Tree
          aria-label="Controlled files"
          items={files}
          controller={controller}
          expanded={expanded}
          onExpandedChange={setExpanded}
          value={value}
          onValueChange={setValue}
        />
      </Frame>
      <Note>
        Selected: {value ?? "none"}. Expanded: {expanded.join(", ") || "none"}.
      </Note>
    </>
  );
}

type Row = { value: string; label: string; branch?: boolean };

const tables: Row[] = [
  { value: "users", label: "users", branch: true },
  { value: "orders", label: "orders", branch: true },
  { value: "archive", label: "archive (fails once)", branch: true },
];

function LazyItems({ items, loaded }: { items: Row[]; loaded: Record<string, Row[]> }) {
  return items.map((item) => (
    <TreeItem key={item.value} value={item.value} branch={item.branch}>
      <TreeItemLabel>
        <TreeItemIndicator />
        {item.label}
      </TreeItemLabel>
      {loaded[item.value] && (
        <TreeGroup>
          <LazyItems items={loaded[item.value] ?? []} loaded={loaded} />
        </TreeGroup>
      )}
    </TreeItem>
  ));
}

function Lazy() {
  const [loaded, setLoaded] = useState<Record<string, Row[]>>({});
  const failed = useRef(false);
  return (
    <Tree
      aria-label="Database"
      guides
      loadChildren={async (value, { signal }) => {
        await new Promise((resolve) => setTimeout(resolve, 800));
        if (signal.aborted) return;
        if (value === "archive" && !failed.current) {
          failed.current = true;
          throw new Error("Network error");
        }
        setLoaded((before) => ({
          ...before,
          [value]: [1, 2, 3].map((n) => ({ value: `${value}/${n}`, label: `${value}_${n}.json` })),
        }));
      }}
    >
      <LazyItems items={tables} loaded={loaded} />
    </Tree>
  );
}

const initialNames = [
  { value: "drafts", label: "Drafts" },
  { value: "published", label: "Published" },
  { value: "ideas", label: "Ideas" },
];

function Rename() {
  const [controller] = useState(() => createTreeController());
  const [items, setItems] = useState(initialNames);
  const [editing, setEditing] = useState<string | null>(null);
  const finish = (value: string, label: string) => {
    if (label.trim())
      setItems((before) =>
        before.map((item) => (item.value === value ? { ...item, label: label.trim() } : item)),
      );
    setEditing(null);
  };
  return (
    <Tree aria-label="Notes" items={items} controller={controller}>
      {items.map((item) => (
        <TreeItem
          key={item.value}
          value={item.value}
          onDoubleClick={() => setEditing(item.value)}
          onKeyDown={(event) => {
            if (event.key === "F2") setEditing(item.value);
          }}
        >
          <TreeItemLabel>
            <TreeItemIndicator />
            <Icon d={icons.file} />
            {editing === item.value ? (
              <Input
                aria-label={`Rename ${item.label}`}
                className="-my-1 h-7"
                defaultValue={item.label}
                autoFocus
                onFocus={(event) => event.currentTarget.select()}
                onBlur={(event) => finish(item.value, event.currentTarget.value)}
                onKeyDown={(event) => {
                  // Typing stays in the field instead of moving through the tree.
                  event.stopPropagation();
                  if (event.key === "Escape") event.currentTarget.value = item.label;
                  else if (event.key !== "Enter") return;
                  // Moving focus back to the item blurs the field, which saves it.
                  controller.focus(item.value);
                }}
              />
            ) : (
              item.label
            )}
          </TreeItemLabel>
        </TreeItem>
      ))}
    </Tree>
  );
}

const archive: TreeItemData[] = Array.from({ length: 100 }, (_, folder) => ({
  value: `folder-${folder + 1}`,
  label: `Folder ${folder + 1}`,
  children: Array.from({ length: 100 }, (_, file) => ({
    value: `folder-${folder + 1}/file-${file + 1}`,
    label: `File ${file + 1}.txt`,
  })),
}));
const rowHeight = 32;

function Virtualized() {
  const scroller = useRef<HTMLDivElement>(null);
  const [scrollTop, setScrollTop] = useState(0);
  const [expanded, setExpanded] = useState(["folder-1"]);
  const rows = useMemo(() => visibleTreeRows(archive, expanded), [expanded]);
  const start = Math.max(0, Math.floor(scrollTop / rowHeight) - 4);
  return (
    <div
      ref={scroller}
      className="h-72 w-full max-w-sm overflow-y-auto rounded-xl border"
      onScroll={(event) => setScrollTop(event.currentTarget.scrollTop)}
    >
      <Tree
        aria-label="Archive"
        guides
        items={archive}
        expanded={expanded}
        onExpandedChange={setExpanded}
        onHighlight={(_, { index }) => {
          const el = scroller.current;
          if (!el) return;
          const top = index * rowHeight;
          if (top < el.scrollTop) el.scrollTop = top;
          else if (top + rowHeight > el.scrollTop + el.clientHeight)
            el.scrollTop = top + rowHeight - el.clientHeight;
          setScrollTop(el.scrollTop);
        }}
        className="relative h-(--rows-height)"
        style={{ "--rows-height": `${rows.length * rowHeight}px` } as CSSProperties}
      >
        {rows.slice(start, start + 18).map(({ item, index }) => (
          <TreeItem
            key={item.value}
            value={item.value}
            className="absolute inset-x-1 top-(--row-top)"
            style={{ "--row-top": `${index * rowHeight}px` } as CSSProperties}
          >
            <TreeItemLabel>
              <TreeItemIndicator />
              {item.label}
            </TreeItemLabel>
          </TreeItem>
        ))}
      </Tree>
    </div>
  );
}

export function TreeDemo() {
  const [opened, setOpened] = useState("Nothing opened yet.");
  const [picked, setPicked] = useState<string[]>(["updates", "website"]);
  const [checked, setChecked] = useState<string[]>(["read", "invoices", "refunds"]);
  return (
    <section className="flex flex-col gap-10">
      <Section title="file explorer">
        <Note>
          Built from file paths, with icons and guide lines. The arrow keys select, and Enter or a
          press opens the file, which stays pending for a moment. Long names are cut off.
        </Note>
        <Frame>
          <Tree
            aria-label="Project files"
            guides
            paths={paths}
            defaultExpanded={["src", "src/components"]}
            defaultValue="src/index.ts"
            activation="automatic"
            onAction={async (value) => {
              if (!paths.includes(value)) return;
              await new Promise((resolve) => setTimeout(resolve, 800));
              setOpened(`Opened ${value}`);
            }}
          >
            <FileItems items={files} />
          </Tree>
        </Frame>
        <Note>{opened}</Note>
      </Section>

      <Section title="items as data">
        <Note>Pass items and no children, and the tree draws every row itself.</Note>
        <Frame>
          <Tree aria-label="Folders" items={folders} defaultExpanded={["inbox"]} />
        </Frame>
      </Section>

      <Section title="multiple selection">
        <Note>
          A press adds or removes an item, and Shift extends the range. Only the chevron opens a
          folder here, so pressing one just selects it.
        </Note>
        <Frame>
          <Tree
            aria-label="Mail folders"
            mode="multiple"
            items={folders}
            value={picked}
            onValueChange={setPicked}
            expandOnPress={false}
            defaultExpanded={["inbox", "projects"]}
          />
        </Frame>
        <Note>Selected: {picked.join(", ") || "none"}</Note>
      </Section>

      <Section title="checkboxes">
        <Note>
          Checking a branch checks everything in it, and it shows a dash while only some of it is
          checked. Space checks the focused item. Delete is disabled.
        </Note>
        <Frame>
          <Tree
            aria-label="Permissions"
            guides
            checkable
            mode="none"
            items={permissions}
            checked={checked}
            onCheckedChange={setChecked}
            defaultExpanded={["content", "media", "billing"]}
          />
        </Frame>
        <Note>Checked: {checked.join(", ") || "none"}</Note>
      </Section>

      <Section title="checkboxes on their own">
        <Note>With the independent strategy, checking a branch leaves its items alone.</Note>
        <Frame>
          <Tree
            aria-label="Independent"
            checkable
            checkStrategy="independent"
            mode="none"
            defaultChecked={["inbox"]}
            defaultExpanded={["inbox"]}
          >
            {folders.map((folder) => (
              <TreeItem key={folder.value} value={folder.value}>
                <TreeItemLabel>
                  <TreeItemIndicator />
                  <TreeItemCheckbox />
                  <Icon d={icons.folder} />
                  {folder.label}
                </TreeItemLabel>
                {folder.children && (
                  <TreeGroup>
                    {folder.children.map((child) => (
                      <TreeItem key={child.value} value={child.value}>
                        <TreeItemLabel>
                          <TreeItemIndicator />
                          <TreeItemCheckbox />
                          {child.label}
                        </TreeItemLabel>
                      </TreeItem>
                    ))}
                  </TreeGroup>
                )}
              </TreeItem>
            ))}
          </Tree>
        </Frame>
      </Section>

      <Section title="disabled">
        <Note>Disabled items stay in reach of the arrow keys but can't be selected or opened.</Note>
        <Frame>
          <Tree aria-label="Plans" items={plans} defaultExpanded={["plans"]} />
        </Frame>
        <Note>The whole tree disabled:</Note>
        <Frame>
          <Tree aria-label="Disabled plans" items={plans} defaultExpanded={["plans"]} disabled />
        </Frame>
      </Section>

      <Section title="links">
        <Note>
          Items with an href are links. The current page is marked, and its section is open.
        </Note>
        <Frame>
          <DocsNav />
        </Frame>
      </Section>

      <Section title="children loaded on demand">
        <Note>
          The chevron spins while a branch loads. Archive fails the first time and shows a retry
          arrow; open it again.
        </Note>
        <Frame>
          <Lazy />
        </Frame>
      </Section>

      <Section title="controlled, with a controller">
        <Controlled />
      </Section>

      <Section title="find in page">
        <Note>Use the browser's Find for "utils": the closed folders open around the match.</Note>
        <Frame>
          <Tree aria-label="Findable files" items={files} hiddenUntilFound />
        </Frame>
      </Section>

      <Section title="renaming">
        <Note>
          The tree has no renaming of its own. Here F2 or a double-click swaps the text for an
          Input; Enter saves and Escape goes back.
        </Note>
        <Frame>
          <Rename />
        </Frame>
      </Section>

      <Section title="10,100 items">
        <Note>
          Only the rows in view are in the page. The rows are flat and still indent by level.
        </Note>
        <Virtualized />
      </Section>

      <Section title="right to left">
        <div dir="rtl">
          <Frame>
            <Tree
              aria-label="Right to left"
              guides
              checkable
              mode="none"
              items={permissions}
              defaultChecked={["read"]}
              defaultExpanded={["content", "media"]}
            />
          </Frame>
        </div>
      </Section>
    </section>
  );
}
