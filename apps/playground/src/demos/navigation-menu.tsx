import {
  Button,
  createNavigationMenuController,
  Label,
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuLinkDescription,
  NavigationMenuLinkIcon,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
  Switch,
} from "@roop/ui";
import { type MouseEvent, type ReactNode, useState } from "react";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-sm font-medium text-muted-foreground">{title}</h2>
      {children}
    </div>
  );
}

type Page = { title: string; href: string; description: string };

const gettingStarted: Page[] = [
  {
    title: "Introduction",
    href: "#introduction",
    description: "Copy-in components built on ui-sdk and shadcn's theme tokens.",
  },
  {
    title: "Installation",
    href: "#installation",
    description: "Add roop's registry and install your first component.",
  },
  {
    title: "Theming",
    href: "#theming",
    description: "Re-skin every component with a shadcn preset or a tweakcn theme.",
  },
];

const components: Page[] = [
  {
    title: "Alert Dialog",
    href: "#alert-dialog",
    description: "Asks for a decision before anything else on the page can be used.",
  },
  {
    title: "Hover Card",
    href: "#hover-card",
    description: "A preview of where a link goes, for people who pause on it.",
  },
  {
    title: "Progress",
    href: "#progress",
    description: "Shows how far along a task is, like an upload.",
  },
  {
    title: "Scroll Area",
    href: "#scroll-area",
    description: "Scrolls its content with scrollbars that match the theme.",
  },
  {
    title: "Tabs",
    href: "#tabs",
    description: "Shows one panel at a time, picked from a list of tabs.",
  },
  {
    title: "Tooltip",
    href: "#tooltip",
    description: "A short label for a control, shown on hover or keyboard focus.",
  },
];

function CircleIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
    </svg>
  );
}

function CheckCircleIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="m8.5 12 2.5 2.5 4.5-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M5 12h14m-6-6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const statuses = [
  { title: "To do", href: "#todo", Icon: CircleIcon },
  { title: "Done", href: "#done", Icon: CheckCircleIcon },
  { title: "All issues", href: "#issues", Icon: ArrowRightIcon, mirror: true },
];

type Navigate = (event: MouseEvent<HTMLAnchorElement>) => void;

function PageLinks({
  pages,
  current,
  onNavigate,
}: {
  pages: Page[];
  current?: string;
  onNavigate?: Navigate;
}) {
  return pages.map((page) => (
    <li key={page.title}>
      <NavigationMenuLink href={page.href} current={page.href === current} onClick={onNavigate}>
        {page.title}
        <NavigationMenuLinkDescription>{page.description}</NavigationMenuLinkDescription>
      </NavigationMenuLink>
    </li>
  ));
}

const groups = [
  { value: "overlays", label: "Overlays", links: ["Dialog", "Popover", "Tooltip"] },
  { value: "forms", label: "Forms", links: ["Input", "Select", "Checkbox"] },
];

const site = createNavigationMenuController();

export function NavigationMenuDemo() {
  const [log, setLog] = useState("Nothing yet");
  const [route, setRoute] = useState("#introduction");
  const [hover, setHover] = useState(true);
  // Links route in place, the way a router's do, so the menu closes as it would after navigating.
  const navigate: Navigate = (event) => {
    event.preventDefault();
    const href = event.currentTarget.getAttribute("href") ?? "";
    setRoute(href);
    setLog(`Went to ${href}`);
  };

  return (
    <section className="flex max-w-3xl flex-col gap-10">
      <Section title="a website header">
        <div className="flex flex-col overflow-hidden rounded-xl border bg-card">
          <header className="flex items-center gap-4 border-b px-4 py-2">
            <span className="text-sm font-semibold">roop</span>
            <NavigationMenu
              aria-label="Main"
              controller={site}
              openOnHover={hover}
              onValueChange={(value, details) =>
                setLog(value ? `Opened ${value} (${details.reason})` : `Closed (${details.reason})`)
              }
            >
              <NavigationMenuList>
                <NavigationMenuItem value="getting-started">
                  <NavigationMenuTrigger>Getting started</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-96 gap-1">
                      <PageLinks pages={gettingStarted} current={route} onNavigate={navigate} />
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem value="components">
                  <NavigationMenuTrigger>Components</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-150 grid-cols-2 gap-1">
                      <PageLinks pages={components} current={route} onNavigate={navigate} />
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem value="issues">
                  <NavigationMenuTrigger>Issues</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-48 gap-1">
                      {statuses.map((status) => (
                        <li key={status.title}>
                          <NavigationMenuLink href={status.href} onClick={navigate}>
                            <NavigationMenuLinkIcon mirror={status.mirror}>
                              <status.Icon />
                            </NavigationMenuLinkIcon>
                            {status.title}
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink href="#docs" current={route === "#docs"} onClick={navigate}>
                    Docs
                  </NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
              <NavigationMenuIndicator />
              <NavigationMenuViewport />
            </NavigationMenu>
          </header>
          <div className="flex flex-col gap-2 p-4 text-sm text-muted-foreground">
            <p>Current page: {route}</p>
            <p>Last change: {log}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Button variant="outline" size="sm" onClick={() => site.setValue("components")}>
            Open Components
          </Button>
          <div className="flex items-center gap-2">
            <Switch id="nav-hover" checked={hover} onCheckedChange={setHover} />
            <Label htmlFor="nav-hover">Open on hover</Label>
          </div>
        </div>
      </Section>

      <Section title="submenus">
        <NavigationMenu aria-label="Library">
          <NavigationMenuList>
            <NavigationMenuItem value="guides">
              <NavigationMenuTrigger>Guides</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-80 gap-1">
                  <PageLinks pages={gettingStarted} />
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem value="components">
              <NavigationMenuTrigger>Components</NavigationMenuTrigger>
              <NavigationMenuContent>
                <NavigationMenu orientation="vertical">
                  <NavigationMenuList>
                    {groups.map((group) => (
                      <NavigationMenuItem key={group.value} value={group.value}>
                        <NavigationMenuTrigger>{group.label}</NavigationMenuTrigger>
                        <NavigationMenuContent sideOffset={12} alignOffset={-5}>
                          <ul className="flex w-40 flex-col">
                            {group.links.map((link) => (
                              <li key={link}>
                                <NavigationMenuLink href={`#${link.toLowerCase()}`}>
                                  {link}
                                </NavigationMenuLink>
                              </li>
                            ))}
                          </ul>
                        </NavigationMenuContent>
                      </NavigationMenuItem>
                    ))}
                  </NavigationMenuList>
                </NavigationMenu>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem value="pricing">
              <NavigationMenuTrigger disabled>Pricing</NavigationMenuTrigger>
              <NavigationMenuContent>Plans for teams.</NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
          <NavigationMenuViewport />
        </NavigationMenu>
      </Section>

      <Section title="vertical, for a sidebar, with slower hover delays">
        <div className="flex w-fit rounded-xl border bg-card p-2">
          <NavigationMenu aria-label="Sidebar" orientation="vertical" delay={300} closeDelay={400}>
            <NavigationMenuList>
              <NavigationMenuItem value="getting-started">
                <NavigationMenuTrigger>Getting started</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-80 gap-1">
                    <PageLinks pages={gettingStarted} />
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem value="components">
                <NavigationMenuTrigger>Components</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-80 gap-1">
                    <PageLinks pages={components.slice(0, 4)} />
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink href="#docs">Docs</NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
            <NavigationMenuIndicator />
            <NavigationMenuViewport />
          </NavigationMenu>
        </div>
      </Section>
    </section>
  );
}
