import { Card, CardContent, CardDescription, CardHeader, CardTitle, Preferences } from "@roop/ui";
import { useEffect, useState } from "react";
import { colorScheme } from "./color-scheme";
import { groups, type Page, pages } from "./pages";
import { href, useSlug } from "./route";
import { ThemeSwitcher } from "./theme-switcher";

export function App() {
  const slug = useSlug();
  const page = pages.find((item) => item.slug === slug);

  useEffect(() => {
    document.title = page ? `${page.title} · roop playground` : "roop playground";
    window.scrollTo(0, 0);
  }, [page]);

  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-10 p-8">
      <Preferences preferences={[colorScheme]} />
      <ThemeSwitcher />
      {page ? <ComponentPage page={page} /> : <Home />}
    </main>
  );
}

function Home() {
  return (
    <>
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold tracking-tight">Components</h1>
        <p className="text-muted-foreground">
          Hover a card to see the real component. Pick a theme above and every card follows it.
        </p>
      </div>
      {groups.map((group) => (
        <section
          key={group.title}
          aria-labelledby={`group-${group.title}`}
          className="flex flex-col gap-4"
        >
          <h2
            id={`group-${group.title}`}
            className="flex items-baseline gap-2 text-lg font-semibold"
          >
            {group.title}
            <span className="text-sm font-normal text-muted-foreground">{group.pages.length}</span>
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {group.pages.map((item) => (
              <li key={item.slug}>
                <Tile page={item} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}

// A card that links to a component's page. Its preview shows a sketch, and the real component
// while the card is hovered or focused.
function Tile({ page }: { page: Page }) {
  const [active, setActive] = useState(false);
  const { Sketch, Live } = page.preview;

  return (
    <a
      href={href(page.slug)}
      data-active={active}
      onPointerEnter={() => setActive(true)}
      onPointerLeave={() => setActive(false)}
      onFocus={() => setActive(true)}
      onBlur={() => setActive(false)}
      className="group/tile block h-full rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <Card size="sm" className="h-full">
        <CardHeader>
          <CardTitle>
            <h3>{page.title}</h3>
          </CardTitle>
          <CardDescription>
            <span className="line-clamp-2">{page.description}</span>
          </CardDescription>
        </CardHeader>
        <CardContent className="mt-auto">
          <div className="grid h-44 place-items-center overflow-hidden rounded-lg bg-muted">
            <div className="col-start-1 row-start-1 transition-opacity duration-(--duration-slow) ease-out group-data-[active=true]/tile:opacity-0">
              <Sketch />
            </div>
            <div className="col-start-1 row-start-1 opacity-0 transition-opacity duration-(--duration-slow) ease-out group-data-[active=true]/tile:opacity-100">
              <Live active={active} />
            </div>
          </div>
        </CardContent>
      </Card>
    </a>
  );
}

function ComponentPage({ page }: { page: Page }) {
  const index = pages.indexOf(page);
  const previous = pages[index - 1];
  const next = pages[index + 1];
  const { Demo } = page;

  return (
    <div className="flex w-full max-w-3xl flex-col gap-10">
      <div className="flex flex-col gap-2">
        <a
          href="#/"
          className="w-fit text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
        >
          ← All components
        </a>
        <h1 className="text-3xl font-semibold tracking-tight">{page.title}</h1>
      </div>
      <Demo />
      <nav aria-label="Components" className="flex justify-between gap-4 border-t pt-6 text-sm">
        {previous ? (
          <a href={href(previous.slug)} className="underline-offset-4 hover:underline">
            ← {previous.title}
          </a>
        ) : (
          <span />
        )}
        {next && (
          <a href={href(next.slug)} className="underline-offset-4 hover:underline">
            {next.title} →
          </a>
        )}
      </nav>
    </div>
  );
}
