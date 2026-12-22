import {
  Button,
  createMenubarController,
  Menu,
  Menubar,
  MenubarTrigger,
  MenuCheckboxItem,
  MenuContent,
  type MenuData,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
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

const recent = ["Q3 roadmap", "Launch checklist", "Offsite notes"];

const helpMenu: MenuData = [
  { value: "docs", label: "Documentation" },
  { value: "shortcuts", label: "Keyboard shortcuts", shortcut: "mod+/" },
  { type: "separator" },
  { value: "about", label: "About Notes" },
];

const menubar = createMenubarController();

export function MenubarDemo() {
  const [log, setLog] = useState("Nothing yet");
  const [ruler, setRuler] = useState(false);
  const [wordCount, setWordCount] = useState(true);
  const [appearance, setAppearance] = useState("system");
  const chose = (value: string) => setLog(`Chose ${value}`);
  return (
    <section className="flex max-w-2xl flex-col gap-10">
      <Section title="a desktop app's menubar">
        <div className="flex flex-col overflow-hidden rounded-xl border bg-card">
          <div className="border-b bg-muted p-2">
            <Menubar aria-label="Notes" className="w-full">
              <Menu onAction={chose}>
                <MenubarTrigger>File</MenubarTrigger>
                <MenuContent className="w-56">
                  <MenuItem value="new document" shortcut="mod+alt+n">
                    New document
                  </MenuItem>
                  <MenuItem value="new window" shortcut="mod+shift+n">
                    New window
                  </MenuItem>
                  <MenuItem value="open" shortcut="mod+alt+o">
                    Open…
                  </MenuItem>
                  <MenuSub>
                    <MenuSubTrigger>Open recent</MenuSubTrigger>
                    <MenuSubContent>
                      {recent.map((name) => (
                        <MenuItem key={name} value={name}>
                          {name}
                        </MenuItem>
                      ))}
                      <MenuSeparator />
                      <MenuItem value="clear recent">Clear menu</MenuItem>
                    </MenuSubContent>
                  </MenuSub>
                  <MenuSeparator />
                  <MenuSub>
                    <MenuSubTrigger>Export</MenuSubTrigger>
                    <MenuSubContent>
                      <MenuItem value="export as PDF">PDF</MenuItem>
                      <MenuItem value="export as Markdown">Markdown</MenuItem>
                      <MenuItem value="export as HTML">HTML</MenuItem>
                    </MenuSubContent>
                  </MenuSub>
                  <MenuItem value="print" shortcut="mod+alt+p">
                    Print…
                  </MenuItem>
                  <MenuSeparator />
                  <MenuItem value="move to trash" destructive>
                    Move to Trash
                  </MenuItem>
                </MenuContent>
              </Menu>
              <Menu onAction={chose}>
                <MenubarTrigger>Edit</MenubarTrigger>
                <MenuContent className="w-56">
                  <MenuItem value="undo" shortcut="mod+z">
                    Undo
                  </MenuItem>
                  <MenuItem value="redo" shortcut="mod+shift+z" disabled>
                    Redo
                  </MenuItem>
                  <MenuSeparator />
                  <MenuItem value="cut" shortcut="mod+x">
                    Cut
                  </MenuItem>
                  <MenuItem value="copy" shortcut="mod+c">
                    Copy
                  </MenuItem>
                  <MenuItem value="paste" shortcut="mod+v">
                    Paste
                  </MenuItem>
                  <MenuSeparator />
                  <MenuSub>
                    <MenuSubTrigger>Find</MenuSubTrigger>
                    <MenuSubContent>
                      <MenuItem value="find" shortcut="mod+f">
                        Find…
                      </MenuItem>
                      <MenuItem value="find next" shortcut="mod+g">
                        Find next
                      </MenuItem>
                      <MenuItem value="replace" shortcut="mod+alt+f">
                        Replace…
                      </MenuItem>
                    </MenuSubContent>
                  </MenuSub>
                </MenuContent>
              </Menu>
              <Menu>
                <MenubarTrigger>View</MenubarTrigger>
                <MenuContent className="w-56">
                  <MenuCheckboxItem value="ruler" checked={ruler} onCheckedChange={setRuler}>
                    Show ruler
                  </MenuCheckboxItem>
                  <MenuCheckboxItem
                    value="word count"
                    checked={wordCount}
                    onCheckedChange={setWordCount}
                  >
                    Show word count
                  </MenuCheckboxItem>
                  <MenuSeparator />
                  <MenuRadioGroup value={appearance} onValueChange={setAppearance}>
                    <MenuGroupLabel>Appearance</MenuGroupLabel>
                    <MenuRadioItem value="light">Light</MenuRadioItem>
                    <MenuRadioItem value="dark">Dark</MenuRadioItem>
                    <MenuRadioItem value="system">System</MenuRadioItem>
                  </MenuRadioGroup>
                  <MenuSeparator />
                  <MenuItem value="full screen" shortcut="mod+ctrl+f">
                    Enter full screen
                  </MenuItem>
                </MenuContent>
              </Menu>
              <Menu onAction={chose}>
                <MenubarTrigger>Window</MenubarTrigger>
                <MenuContent className="w-48">
                  <MenuItem value="minimize" shortcut="mod+m">
                    Minimize
                  </MenuItem>
                  <MenuItem value="zoom">Zoom</MenuItem>
                  <MenuSeparator />
                  <MenuGroup>
                    <MenuGroupLabel>Open windows</MenuGroupLabel>
                    <MenuItem value="Q3 roadmap">Q3 roadmap</MenuItem>
                    <MenuItem value="Offsite notes">Offsite notes</MenuItem>
                  </MenuGroup>
                </MenuContent>
              </Menu>
              <Menu items={helpMenu} onAction={chose}>
                <MenubarTrigger>Help</MenubarTrigger>
                <MenuContent className="w-56" />
              </Menu>
            </Menubar>
          </div>
          <div className="flex min-h-40 flex-col gap-2 p-4 text-sm">
            <p className="font-medium">Q3 roadmap</p>
            <p className="text-muted-foreground">
              Tab into the bar, then use Left and Right to move between menus and Down to open one.
              Once a menu is open, point at another trigger to switch to it.
            </p>
            <p className="mt-auto text-xs text-muted-foreground">
              {wordCount ? "312 words · " : ""}
              {ruler ? "ruler on · " : ""}
              {appearance} appearance
            </p>
          </div>
        </div>
        <p className="text-sm text-muted-foreground">{log}</p>
      </Section>

      <Section title="disabled trigger and a controller">
        <div className="flex flex-wrap items-center gap-3">
          <Menubar aria-label="Editor" controller={menubar}>
            <Menu onAction={chose}>
              <MenubarTrigger>Format</MenubarTrigger>
              <MenuContent>
                <MenuItem value="bold" shortcut="mod+b">
                  Bold
                </MenuItem>
                <MenuItem value="italic" shortcut="mod+i">
                  Italic
                </MenuItem>
              </MenuContent>
            </Menu>
            <Menu onAction={chose}>
              <MenubarTrigger>Insert</MenubarTrigger>
              <MenuContent>
                <MenuItem value="image">Image…</MenuItem>
                <MenuItem value="table">Table</MenuItem>
              </MenuContent>
            </Menu>
            <Menu>
              <MenubarTrigger disabled>Share</MenubarTrigger>
              <MenuContent>
                <MenuItem>Never shown</MenuItem>
              </MenuContent>
            </Menu>
          </Menubar>
          <Button variant="outline" size="sm" onClick={() => menubar.focus()}>
            Focus menubar
          </Button>
        </div>
      </Section>

      <Section title="vertical">
        <Menubar aria-label="Mailboxes" orientation="vertical" className="w-40">
          {["Inbox", "Drafts", "Archive"].map((label) => (
            <Menu key={label} onAction={chose}>
              <MenubarTrigger>{label}</MenubarTrigger>
              <MenuContent>
                <MenuItem value={`open ${label}`}>Open {label}</MenuItem>
                <MenuItem value={`mark ${label} as read`}>Mark all as read</MenuItem>
              </MenuContent>
            </Menu>
          ))}
        </Menubar>
      </Section>
    </section>
  );
}
