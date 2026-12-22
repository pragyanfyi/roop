import {
  Button,
  createMenuController,
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuContextTrigger,
  type MenuData,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuItemIcon,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
} from "@roop/ui";
import { type ReactNode, useState } from "react";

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
  user: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
  card: "M2 7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2zM2 10h20",
  settings:
    "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z",
  users:
    "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8",
  mail: "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 6l-10 7L2 6",
  link: "M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7",
  logout: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9",
  trash: "M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",
  more: "M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM19 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM5 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z",
};

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-sm font-medium text-muted-foreground">{title}</h2>
      {children}
    </div>
  );
}

const fileMenu: MenuData = [
  { value: "new", label: "New file", shortcut: "mod+alt+n" },
  { value: "open", label: "Open…", shortcut: "mod+alt+o" },
  { type: "separator" },
  { type: "checkbox", value: "autosave", label: "Autosave", defaultChecked: true },
  {
    type: "radio-group",
    name: "sort",
    label: "Sort by",
    defaultValue: "name",
    items: [
      { value: "name", label: "Name" },
      { value: "modified", label: "Date modified" },
    ],
  },
  { type: "separator" },
  { type: "submenu", label: "Share", items: ["Copy link", "Email"] },
  { value: "delete", label: "Delete", destructive: true },
];

type File = { name: string; size: string };

const files: File[] = [
  { name: "Roadmap.pdf", size: "2.4 MB" },
  { name: "Budget.xlsx", size: "860 KB" },
  { name: "Team photo.jpg", size: "5.1 MB" },
];

// Rows outside the menu open it through one controller, each passing its file as the payload.
const fileActions = createMenuController<File>();

export function MenuDemo() {
  const [log, setLog] = useState("Nothing yet");
  const [statusBar, setStatusBar] = useState(true);
  const [panel, setPanel] = useState("bottom");
  const [pending, setPending] = useState(false);
  return (
    <section className="flex max-w-xl flex-col gap-10">
      <Section title="icons, shortcuts, groups and a destructive item">
        <Menu onAction={(value) => setLog(`Chose ${value}`)}>
          <MenuTrigger className="self-start">My account</MenuTrigger>
          <MenuContent align="start" className="w-56">
            <MenuGroup>
              <MenuGroupLabel>Ada Lovelace</MenuGroupLabel>
              <MenuItem value="profile" shortcut="mod+shift+p">
                <MenuItemIcon>
                  <Icon d={icons.user} />
                </MenuItemIcon>
                Profile
              </MenuItem>
              <MenuItem value="billing" shortcut="mod+b">
                <MenuItemIcon>
                  <Icon d={icons.card} />
                </MenuItemIcon>
                Billing
              </MenuItem>
              <MenuItem value="settings" shortcut="mod+,">
                <MenuItemIcon>
                  <Icon d={icons.settings} />
                </MenuItemIcon>
                Settings
              </MenuItem>
            </MenuGroup>
            <MenuSeparator />
            <MenuSub>
              <MenuSubTrigger>
                <MenuItemIcon>
                  <Icon d={icons.users} />
                </MenuItemIcon>
                Invite users
              </MenuSubTrigger>
              <MenuSubContent>
                <MenuItem value="invite-email">
                  <MenuItemIcon>
                    <Icon d={icons.mail} />
                  </MenuItemIcon>
                  Email
                </MenuItem>
                <MenuItem value="invite-link">
                  <MenuItemIcon>
                    <Icon d={icons.link} />
                  </MenuItemIcon>
                  Copy invite link
                </MenuItem>
                <MenuSeparator />
                <MenuSub>
                  <MenuSubTrigger>More</MenuSubTrigger>
                  <MenuSubContent>
                    <MenuItem value="invite-slack">Slack</MenuItem>
                    <MenuItem value="invite-teams">Teams</MenuItem>
                  </MenuSubContent>
                </MenuSub>
              </MenuSubContent>
            </MenuSub>
            <MenuItem value="api" disabled>
              API
            </MenuItem>
            <MenuSeparator />
            <MenuItem value="log-out">
              <MenuItemIcon mirror>
                <Icon d={icons.logout} />
              </MenuItemIcon>
              Log out
            </MenuItem>
            <MenuItem value="delete-account" destructive>
              <MenuItemIcon>
                <Icon d={icons.trash} />
              </MenuItemIcon>
              Delete account
            </MenuItem>
          </MenuContent>
        </Menu>
        <p className="text-sm text-muted-foreground">{log}</p>
      </Section>

      <Section title="checkbox and radio items">
        <Menu>
          <MenuTrigger className="self-start">View</MenuTrigger>
          <MenuContent align="start" className="w-52">
            <MenuGroup>
              <MenuGroupLabel>Appearance</MenuGroupLabel>
              <MenuCheckboxItem
                value="status-bar"
                checked={statusBar}
                onCheckedChange={setStatusBar}
              >
                Status bar
              </MenuCheckboxItem>
              <MenuCheckboxItem value="minimap">Minimap</MenuCheckboxItem>
              <MenuCheckboxItem value="activity-bar" defaultChecked disabled>
                Activity bar
              </MenuCheckboxItem>
            </MenuGroup>
            <MenuSeparator />
            <MenuRadioGroup value={panel} onValueChange={setPanel}>
              <MenuGroupLabel>Panel position</MenuGroupLabel>
              <MenuRadioItem value="top">Top</MenuRadioItem>
              <MenuRadioItem value="bottom">Bottom</MenuRadioItem>
              <MenuRadioItem value="right">Right</MenuRadioItem>
            </MenuRadioGroup>
          </MenuContent>
        </Menu>
        <p className="text-sm text-muted-foreground">
          Status bar {statusBar ? "on" : "off"}, panel at the {panel}
        </p>
      </Section>

      <Section title="context menu">
        <div className="flex h-36 rounded-xl border border-dashed text-sm text-muted-foreground">
          <Menu onAction={(value) => setLog(`Chose ${value}`)}>
            <MenuContextTrigger tabIndex={0} className="flex flex-1 items-center justify-center">
              Right-click or long-press here, or focus and press Shift+F10
            </MenuContextTrigger>
            <MenuContent className="w-52">
              <MenuItem value="back" shortcut="alt+arrowleft">
                Back
              </MenuItem>
              <MenuItem value="forward" shortcut="alt+arrowright" disabled>
                Forward
              </MenuItem>
              <MenuItem value="reload" shortcut="mod+r">
                Reload
              </MenuItem>
              <MenuSeparator />
              <MenuItem value="save">Save page as…</MenuItem>
              <MenuItem value="print">Print…</MenuItem>
            </MenuContent>
          </Menu>
        </div>
      </Section>

      <Section title="as data, with shortcuts that work while it's closed">
        <Menu items={fileMenu} onAction={(value) => setLog(`Chose ${value}`)}>
          <MenuTrigger className="self-start">File</MenuTrigger>
          <MenuContent align="start" className="w-56" />
        </Menu>
        <p className="text-sm text-muted-foreground">
          Try the New file shortcut without opening the menu.
        </p>
      </Section>

      <Section title="triggers outside the menu, with a payload">
        <ul className="flex flex-col divide-y rounded-lg border">
          {files.map((file) => (
            <li key={file.name} className="flex items-center gap-3 px-3 py-2">
              <span className="text-sm">{file.name}</span>
              <span className="text-xs text-muted-foreground">{file.size}</span>
              <MenuTrigger
                controller={fileActions}
                payload={file}
                variant="ghost"
                size="icon"
                aria-label={`Actions for ${file.name}`}
                className="ms-auto"
              >
                <Icon d={icons.more} />
              </MenuTrigger>
            </li>
          ))}
        </ul>
        <Menu
          controller={fileActions}
          onAction={(value) => setLog(`${value} ${fileActions.getPayload()?.name}`)}
        >
          <MenuContent<File> align="end">
            {(state) => (
              <>
                <MenuGroup>
                  <MenuGroupLabel>{state.payload?.name}</MenuGroupLabel>
                  <MenuItem value="Opened">Open</MenuItem>
                  <MenuItem value="Renamed">Rename</MenuItem>
                </MenuGroup>
                <MenuSeparator />
                <MenuItem value="Deleted" destructive>
                  Delete
                </MenuItem>
              </>
            )}
          </MenuContent>
        </Menu>
      </Section>

      <Section title="pending action, disabled trigger and sheet">
        <div className="flex flex-wrap gap-3">
          <Menu>
            <MenuTrigger>{pending ? "Exporting…" : "Export"}</MenuTrigger>
            <MenuContent>
              <MenuItem
                onSelect={() => {
                  setPending(true);
                  return new Promise<void>((resolve) => setTimeout(resolve, 1500)).finally(() =>
                    setPending(false),
                  );
                }}
              >
                Export as PDF (slow)
              </MenuItem>
              <MenuItem>Export as Markdown</MenuItem>
            </MenuContent>
          </Menu>
          <Menu>
            <MenuTrigger disabled>Locked</MenuTrigger>
            <MenuContent>
              <MenuItem>Never shown</MenuItem>
            </MenuContent>
          </Menu>
          <Menu presentation="sheet">
            <MenuTrigger>Open as a sheet</MenuTrigger>
            <MenuContent>
              <MenuItem value="share">Share</MenuItem>
              <MenuSub>
                <MenuSubTrigger>Move to</MenuSubTrigger>
                <MenuSubContent>
                  <MenuItem value="inbox">Inbox</MenuItem>
                  <MenuItem value="archive">Archive</MenuItem>
                </MenuSubContent>
              </MenuSub>
              <MenuSeparator />
              <MenuItem value="delete" destructive>
                Delete
              </MenuItem>
            </MenuContent>
          </Menu>
          <Button variant="ghost" onClick={() => setLog("Nothing yet")}>
            Clear log
          </Button>
        </div>
      </Section>
    </section>
  );
}
