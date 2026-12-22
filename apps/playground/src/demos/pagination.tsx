import {
  Button,
  createPaginationController,
  Pagination,
  PaginationEllipsis,
  PaginationFirst,
  PaginationItem,
  PaginationLast,
  PaginationLink,
  PaginationList,
  PaginationNext,
  PaginationPrevious,
  type PaginationProps,
  SegmentedControl,
  SegmentedControlIndicator,
  SegmentedControlItem,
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

// The usual composition, spelled out: every step and page, with a chevron-only Previous and Next.
function IconSteps(props: PaginationProps) {
  return (
    <Pagination aria-label="Pagination" {...props}>
      <PaginationList>
        {({ items }) => (
          <>
            <PaginationItem>
              <PaginationFirst />
            </PaginationItem>
            <PaginationItem>
              <PaginationPrevious size="icon" aria-label="Previous page">
                <Chevron />
              </PaginationPrevious>
            </PaginationItem>
            {items.map((item) => (
              <PaginationItem key={item}>
                {typeof item === "number" ? <PaginationLink page={item} /> : <PaginationEllipsis />}
              </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationNext size="icon" aria-label="Next page">
                <Chevron end />
              </PaginationNext>
            </PaginationItem>
            <PaginationItem>
              <PaginationLast />
            </PaginationItem>
          </>
        )}
      </PaginationList>
    </Pagination>
  );
}

function Chevron({ end }: { end?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="rtl:-scale-x-100"
    >
      <path d={end ? "m9 18 6-6-6-6" : "m15 18-6-6 6-6"} />
    </svg>
  );
}

const pageSizes = ["10", "20", "50"] as const;
const total = 95;

function Results() {
  const [page, setPage] = useState(2);
  const [pageSize, setPageSize] = useState<(typeof pageSizes)[number]>("20");
  const size = Number(pageSize);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
        <span>
          Showing {(page - 1) * size + 1}–{Math.min(page * size, total)} of {total}
        </span>
        <SegmentedControl
          aria-label="Rows per page"
          value={pageSize}
          onValueChange={(value) => {
            setPageSize(value as (typeof pageSizes)[number]);
            setPage(1);
          }}
        >
          <SegmentedControlIndicator />
          {pageSizes.map((value) => (
            <SegmentedControlItem key={value} value={value}>
              {value}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      </div>
      <Pagination
        aria-label="Results"
        total={total}
        pageSize={size}
        page={page}
        onPageChange={setPage}
      >
        <PaginationList />
      </Pagination>
    </div>
  );
}

// Buttons outside the pagination page it through this controller.
const controller = createPaginationController();

function urlPage() {
  const value = Number(new URLSearchParams(window.location.search).get("page"));
  return Number.isInteger(value) && value > 0 ? value : 1;
}

export function PaginationDemo() {
  const [log, setLog] = useState("Choose a page.");
  const [guarded, setGuarded] = useState(3);

  return (
    <section className="flex flex-col gap-8">
      <Section title="default">
        <Note>
          Previous, the pages with an ellipsis for each gap, and Next. The current page is an
          outline button and the rest are ghost buttons. Previous says it's disabled on the first
          page and stays focusable.
        </Note>
        <Pagination
          aria-label="Pagination"
          pageCount={10}
          onPageChange={(page, details) => setLog(`Page ${page} (${details.reason})`)}
        >
          <PaginationList />
        </Pagination>
        <Note>{log}</Note>
      </Section>

      <Section title="first and last">
        <IconSteps pageCount={20} defaultPage={10} />
      </Section>

      <Section title="siblings and boundaries">
        <Note>Two pages beside the current one, and two at each end.</Note>
        <Pagination
          aria-label="Siblings and boundaries"
          pageCount={30}
          defaultPage={15}
          siblings={2}
          boundaries={2}
        >
          <PaginationList />
        </Pagination>
        <Note>No siblings: just the ends and the current page.</Note>
        <Pagination aria-label="No siblings" pageCount={30} defaultPage={15} siblings={0}>
          <PaginationList />
        </Pagination>
      </Section>

      <Section title="few pages">
        <Note>With only a few pages there are no gaps, so the pages can be written out.</Note>
        <Pagination aria-label="Few pages" pageCount={3}>
          <PaginationList>
            {[1, 2, 3].map((page) => (
              <PaginationItem key={page}>
                <PaginationLink page={page} />
              </PaginationItem>
            ))}
          </PaginationList>
        </Pagination>
      </Section>

      <Section title="controlled, with total and page size">
        <Results />
      </Section>

      <Section title="cancel a change">
        <Note>Page 5 is off limits: its change is canceled, so the page stays where it is.</Note>
        <Pagination
          aria-label="Guarded"
          pageCount={10}
          page={guarded}
          onPageChange={(page, details) => {
            if (page === 5) details.cancel();
            else setGuarded(page);
          }}
        >
          <PaginationList />
        </Pagination>
      </Section>

      <Section title="controller">
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" onClick={() => controller.first()}>
            First
          </Button>
          <Button variant="outline" size="sm" onClick={() => controller.setPage(7)}>
            Page 7
          </Button>
          <Button variant="outline" size="sm" onClick={() => controller.last()}>
            Last
          </Button>
        </div>
        <Pagination aria-label="Paged from outside" pageCount={12} controller={controller}>
          <PaginationList />
        </Pagination>
      </Section>

      <Section title="links">
        <Note>
          With getHref, pages and steps are real links that work before JavaScript loads and open in
          a new tab with a modifier. These reload this page with ?page= in the URL, which sets the
          current page.
        </Note>
        <Pagination
          aria-label="Links"
          pageCount={10}
          page={urlPage()}
          getHref={(page) => `?page=${page}${window.location.hash}`}
        >
          <PaginationList />
        </Pagination>
      </Section>

      <Section title="disabled">
        <Note>Every page and step does nothing, like while results load.</Note>
        <Pagination aria-label="Disabled" pageCount={10} defaultPage={4} disabled>
          <PaginationList />
        </Pagination>
      </Section>

      <Section title="sizes">
        <Pagination aria-label="Small" pageCount={5}>
          <PaginationList>
            {({ items }) => (
              <>
                <PaginationItem>
                  <PaginationPrevious size="sm" />
                </PaginationItem>
                {items.map((item) => (
                  <PaginationItem key={item}>
                    {typeof item === "number" ? (
                      <PaginationLink page={item} size="sm" />
                    ) : (
                      <PaginationEllipsis />
                    )}
                  </PaginationItem>
                ))}
                <PaginationItem>
                  <PaginationNext size="sm" />
                </PaginationItem>
              </>
            )}
          </PaginationList>
        </Pagination>
      </Section>

      <Section title="right to left">
        <div dir="rtl">
          <IconSteps pageCount={10} defaultPage={3} />
        </div>
      </Section>
    </section>
  );
}
