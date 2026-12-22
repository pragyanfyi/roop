import {
  Button,
  createToolbarController,
  Menu,
  MenuContent,
  MenuItem,
  MenuSeparator,
  MenuTrigger,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  Toggle,
  ToggleGroup,
  ToggleIcon,
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarInput,
  ToolbarSeparator,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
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

const icons = {
  bold: <path d="M6 12h9a4 4 0 0 1 0 8H6V4h8a4 4 0 0 1 0 8" />,
  italic: <path d="M19 4h-9M14 20H5M15 4 9 20" />,
  underline: <path d="M6 4v6a6 6 0 0 0 12 0V4M4 20h16" />,
  alignStart: <path d="M21 6H3M15 12H3M17 18H3" />,
  alignCenter: <path d="M21 6H3M17 12H7M19 18H5" />,
  alignEnd: <path d="M21 6H3M21 12H9M21 18H7" />,
  link: (
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  chevron: <path d="m6 9 6 6 6-6" />,
  undo: <path d="M9 14 4 9l5-5M4 9h10.5a5.5 5.5 0 0 1 0 11H11" />,
  redo: <path d="m15 14 5-5-5-5M20 9H9.5a5.5 5.5 0 0 0 0 11H13" />,
  comment: <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />,
  pointer: <path d="m4 4 7.07 17 2.51-7.39L21 11.07z" />,
  pencil: <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />,
  square: <path d="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />,
  type: <path d="M4 7V4h16v3M9 20h6M12 4v16" />,
  trash: (
    <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
  ),
};

const styles = [
  { value: "bold", label: "Bold", icon: icons.bold },
  { value: "italic", label: "Italic", icon: icons.italic },
  { value: "underline", label: "Underline", icon: icons.underline },
];

const alignments = [
  { value: "start", label: "Align start", icon: icons.alignStart, mirror: true },
  { value: "center", label: "Align center", icon: icons.alignCenter, mirror: false },
  { value: "end", label: "Align end", icon: icons.alignEnd, mirror: true },
];

const blocks = [
  { value: "paragraph", label: "Paragraph" },
  { value: "heading-1", label: "Heading 1" },
  { value: "heading-2", label: "Heading 2" },
  { value: "quote", label: "Quote" },
];

const tools = [
  { value: "select", label: "Select", icon: icons.pointer },
  { value: "draw", label: "Draw", icon: icons.pencil },
  { value: "shape", label: "Shape", icon: icons.square },
  { value: "text", label: "Text", icon: icons.type },
];

const editor = createToolbarController();

export function ToolbarDemo() {
  const [log, setLog] = useState("Nothing yet");
  const [marks, setMarks] = useState<string[]>(["bold"]);
  const [align, setAlign] = useState("start");
  const [block, setBlock] = useState("paragraph");
  const [tool, setTool] = useState("select");
  return (
    <section className="flex max-w-2xl flex-col gap-10">
      <Section title="a text editor's formatting bar">
        <div className="flex flex-col overflow-hidden rounded-xl border bg-card">
          <div className="border-b bg-muted p-2">
            <Toolbar aria-label="Formatting" controller={editor} className="w-full flex-wrap">
              <Select
                value={block}
                onValueChange={(value) => {
                  if (!value) return;
                  setBlock(value);
                  setLog(`Turned into ${blocks.find((b) => b.value === value)?.label}`);
                }}
              >
                <ToolbarButton
                  render={<SelectTrigger />}
                  aria-label="Block type"
                  size="sm"
                  className="w-32 justify-start"
                />
                <SelectContent>
                  {blocks.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <ToolbarSeparator />
              <ToggleGroup
                multiple
                size="sm"
                aria-label="Text style"
                value={marks}
                onValueChange={(next) => {
                  setMarks(next);
                  setLog(next.length ? `Styles: ${next.join(", ")}` : "No styles");
                }}
              >
                {styles.map((style) => (
                  <Toggle key={style.value} value={style.value} aria-label={style.label}>
                    <ToggleIcon>
                      <Icon>{style.icon}</Icon>
                    </ToggleIcon>
                  </Toggle>
                ))}
              </ToggleGroup>
              <ToolbarSeparator />
              <ToggleGroup
                size="sm"
                aria-label="Alignment"
                value={[align]}
                deselectable={false}
                onValueChange={([next]) => {
                  if (!next) return;
                  setAlign(next);
                  setLog(alignments.find((a) => a.value === next)?.label ?? next);
                }}
              >
                {alignments.map((alignment) => (
                  <Toggle
                    key={alignment.value}
                    value={alignment.value}
                    aria-label={alignment.label}
                  >
                    <ToggleIcon mirror={alignment.mirror}>
                      <Icon>{alignment.icon}</Icon>
                    </ToggleIcon>
                  </Toggle>
                ))}
              </ToggleGroup>
              <ToolbarSeparator />
              <Menu onAction={(value) => setLog(`Inserted ${value}`)}>
                <ToolbarButton render={<MenuTrigger variant="ghost" />} size="sm">
                  <Icon>{icons.plus}</Icon>
                  Insert
                  <Icon>{icons.chevron}</Icon>
                </ToolbarButton>
                <MenuContent>
                  <MenuItem value="an image">Image…</MenuItem>
                  <MenuItem value="a table">Table</MenuItem>
                  <MenuItem value="a code block">Code block</MenuItem>
                  <MenuSeparator />
                  <MenuItem value="a divider">Divider</MenuItem>
                </MenuContent>
              </Menu>
              <Tooltip>
                <ToolbarButton
                  render={<TooltipTrigger />}
                  size="sm"
                  aria-label="Insert link"
                  onClick={() => setLog("Inserted a link")}
                >
                  <Icon>{icons.link}</Icon>
                </ToolbarButton>
                <TooltipContent>Insert link</TooltipContent>
              </Tooltip>
            </Toolbar>
          </div>
          <div className="flex min-h-32 flex-col gap-2 p-4 text-sm">
            <p className="font-medium">Launch notes</p>
            <p className="text-muted-foreground">
              Tab into the bar once, then use Left and Right to move between every control. Arrows
              never press a toggle; Space and Enter do. Down opens Block type and Insert.
            </p>
            <p className="mt-auto text-xs text-muted-foreground">
              {blocks.find((b) => b.value === block)?.label} · {marks.join(", ") || "plain"} ·{" "}
              {align}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="outline" size="sm" onClick={() => editor.focus()}>
            Focus toolbar
          </Button>
          <p className="text-sm text-muted-foreground">{log}</p>
        </div>
      </Section>

      <Section title="vertical">
        <div className="flex items-start gap-4">
          <Toolbar aria-label="Canvas" orientation="vertical">
            <ToggleGroup
              orientation="vertical"
              aria-label="Tool"
              value={[tool]}
              deselectable={false}
              onValueChange={([next]) => next && setTool(next)}
            >
              {tools.map((item) => (
                <Toggle key={item.value} value={item.value} aria-label={item.label}>
                  <ToggleIcon>
                    <Icon>{item.icon}</Icon>
                  </ToggleIcon>
                </Toggle>
              ))}
            </ToggleGroup>
            <ToolbarSeparator />
            <ToolbarButton aria-label="Delete" onClick={() => setLog("Deleted the selection")}>
              <Icon>{icons.trash}</Icon>
            </ToolbarButton>
          </Toolbar>
          <p className="text-sm text-muted-foreground">
            {tools.find((item) => item.value === tool)?.label} tool. Up and Down move between the
            tools and Delete.
          </p>
        </div>
      </Section>

      <Section title="disabled items">
        <Toolbar aria-label="Review">
          <ToolbarGroup aria-label="History" disabled>
            <ToolbarButton size="sm" aria-label="Undo">
              <Icon>{icons.undo}</Icon>
            </ToolbarButton>
            <ToolbarButton size="sm" aria-label="Redo">
              <Icon>{icons.redo}</Icon>
            </ToolbarButton>
          </ToolbarGroup>
          <ToolbarSeparator />
          <Toggle size="sm" aria-label="Bold" disabled>
            <ToggleIcon>
              <Icon>{icons.bold}</Icon>
            </ToggleIcon>
          </Toggle>
          <ToolbarButton size="sm" onClick={() => setLog("Commented")}>
            <Icon>{icons.comment}</Icon>
            Comment
          </ToolbarButton>
          <ToolbarButton size="sm" disabled focusableWhenDisabled={false}>
            Resolve
          </ToolbarButton>
        </Toolbar>
        <p className="text-sm text-muted-foreground">
          Undo, Redo and Bold are disabled but reachable with the arrows; Resolve is skipped.
        </p>
        <Toolbar aria-label="Locked formatting" disabled>
          <ToolbarButton size="sm" aria-label="Bold">
            <Icon>{icons.bold}</Icon>
          </ToolbarButton>
          <ToolbarButton size="sm" aria-label="Italic">
            <Icon>{icons.italic}</Icon>
          </ToolbarButton>
          <ToolbarSeparator />
          <ToolbarInput aria-label="Find" placeholder="Find…" className="h-8" />
        </Toolbar>
        <p className="text-sm text-muted-foreground">
          A disabled toolbar keeps one tab stop, and every item says it's disabled.
        </p>
      </Section>

      <Section title="sizes and outline">
        {(["sm", "md", "lg"] as const).map((size) => (
          <Toolbar key={size} aria-label={`Formatting, ${size}`}>
            {styles.map((style) => (
              <Toggle key={style.value} size={size} aria-label={style.label}>
                <ToggleIcon>
                  <Icon>{style.icon}</Icon>
                </ToggleIcon>
              </Toggle>
            ))}
            <ToolbarSeparator />
            <ToolbarButton size={size} variant="outline">
              <Icon>{icons.link}</Icon>
              Link
            </ToolbarButton>
          </Toolbar>
        ))}
      </Section>
    </section>
  );
}
