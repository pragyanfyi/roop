import { useEffect } from "react";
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
    <main className="mx-auto flex max-w-3xl flex-col gap-10 p-8">
      <ThemeSwitcher />
      {page ? <ComponentPage page={page} /> : <Home />}
    </main>
  );
}

function Home() {
  return (
    <>
      <h1 className="text-3xl font-semibold tracking-tight">Components</h1>
      {groups.map((group) => (
        <section
          key={group.title}
          aria-labelledby={`group-${group.title}`}
          className="flex flex-col gap-3"
        >
          <h2 id={`group-${group.title}`} className="text-sm font-medium text-muted-foreground">
            {group.title}
          </h2>
          <ul className="flex flex-col gap-2">
            {group.pages.map((item) => (
              <li key={item.slug}>
                <a href={href(item.slug)} className="underline-offset-4 hover:underline">
                  {item.title}
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}

function ComponentPage({ page }: { page: Page }) {
  const index = pages.indexOf(page);
  const previous = pages[index - 1];
  const next = pages[index + 1];
  const { Demo } = page;

  return (
    <>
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
    </>
  );
}
