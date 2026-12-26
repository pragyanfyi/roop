"use client";

import { createHoverCardController, HoverCard, HoverCardContent, HoverCardTrigger } from "@roop/ui";

type Page = { name: string; href: string; description: string };

const pages: Page[] = [
  {
    name: "Dialog",
    href: "/docs/components/dialog",
    description:
      "A window over the page with a title, description, close button, scrolling body and footer actions.",
  },
  {
    name: "Popover",
    href: "/docs/components/popover",
    description: "A small panel beside its trigger, for a short form, details or a few actions.",
  },
  {
    name: "Tooltip",
    href: "/docs/components/tooltip",
    description: "A short label or hint that appears when a control is hovered or focused.",
  },
];

const preview = createHoverCardController<Page>();

export default function HoverCardController() {
  return (
    <>
      <ul className="flex flex-col gap-2 text-sm">
        {pages.map((page) => (
          <li key={page.name}>
            <HoverCardTrigger controller={preview} payload={page} href={page.href}>
              {page.name}
            </HoverCardTrigger>
          </li>
        ))}
      </ul>
      <HoverCard controller={preview}>
        <HoverCardContent<Page> side="right" align="start">
          {({ payload }) => (
            <div className="flex flex-col gap-1">
              <p className="font-medium">{payload?.name}</p>
              <p className="text-muted-foreground">{payload?.description}</p>
            </div>
          )}
        </HoverCardContent>
      </HoverCard>
    </>
  );
}
