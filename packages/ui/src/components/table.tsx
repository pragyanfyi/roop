"use client";

import * as React from "react";
import { cn } from "#/lib/utils";

type TableProps = React.ComponentProps<"table">;

// A native table, styled. Every part renders its own element, so screen readers read rows,
// columns and headers as usual, and it carries no sorting, filtering or selection of its own; for
// those, render TanStack Table's rows with these parts.
//
// The table sits in a container that scrolls sideways when the table is wider than the space it
// has, so a wide table never widens the page; cells don't wrap, so columns keep their width. While
// it scrolls, the container is a tab stop, ringed inside its edge, so arrow keys can scroll it.
// Props and `ref` go to the `<table>`.
function Table({ className, ...props }: TableProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const update = () => {
      if (container.scrollWidth > container.clientWidth) container.tabIndex = 0;
      else container.removeAttribute("tabindex");
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(container);
    if (container.firstElementChild) observer.observe(container.firstElementChild);
    return () => observer.disconnect();
  }, []);
  return (
    <div
      ref={containerRef}
      data-slot="table-container"
      className={cn(
        "relative w-full overflow-x-auto outline-none",
        "transition-shadow duration-(--duration-fast) focus-visible:-outline-offset-1 focus-visible:outline-1 focus-visible:outline-solid focus-visible:outline-ring focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset",
      )}
    >
      <table
        data-slot="table"
        className={cn("w-full caption-bottom text-sm", className)}
        {...props}
      />
    </div>
  );
}

type TableHeaderProps = React.ComponentProps<"thead">;

// The `<thead>`, ruled off from the body. Its rows don't highlight under the pointer.
function TableHeader({ className, ...props }: TableHeaderProps) {
  return (
    <thead
      data-slot="table-header"
      className={cn("[&_tr]:border-b [&_tr]:hover:bg-transparent", className)}
      {...props}
    />
  );
}

type TableBodyProps = React.ComponentProps<"tbody">;

// The `<tbody>`. Its last row has no border, so the table doesn't end in a rule.
function TableBody({ className, ...props }: TableBodyProps) {
  return (
    <tbody
      data-slot="table-body"
      className={cn("[&_tr:last-child]:border-0", className)}
      {...props}
    />
  );
}

type TableFooterProps = React.ComponentProps<"tfoot">;

// The `<tfoot>`, for totals: a muted band with a rule above it and medium-weight text.
function TableFooter({ className, ...props }: TableFooterProps) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn(
        "border-t bg-muted/50 font-medium [&_tr]:hover:bg-transparent [&>tr]:last:border-b-0",
        className,
      )}
      {...props}
    />
  );
}

type TableRowProps = React.ComponentProps<"tr">;

// A `<tr>` with a rule below it that highlights under the pointer. Mark a selected row with
// `data-selected`, like `data-selected={row.getIsSelected() || undefined}` from TanStack Table;
// shadcn's `data-state="selected"` works too. A row holding an Empty, for a table with no rows,
// doesn't highlight.
function TableRow({ className, ...props }: TableRowProps) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        "border-b transition-colors duration-(--duration-fast) hover:bg-muted/50",
        "has-data-[slot=empty]:hover:bg-transparent",
        "data-selected:bg-muted data-[state=selected]:bg-muted",
        className,
      )}
      {...props}
    />
  );
}

// Shared by heads and cells, so a column lines up. `numeric` aligns to the end (the right, or the
// left in right-to-left text) with tabular figures, so digits line up down the column. A cell
// whose child is a Checkbox shrinks to it and drops its end padding, so the checkbox sits close to
// the next column, centered on the row. A cell holding an Empty wraps its text.
const cellClasses = [
  "px-2 text-start align-middle whitespace-nowrap has-data-[slot=empty]:whitespace-normal",
  "data-numeric:text-end data-numeric:tabular-nums",
  "has-[>[role=checkbox]]:w-px has-[>[role=checkbox]]:pe-0 [&>[role=checkbox]]:flex",
];

type TableHeadProps = React.ComponentProps<"th"> & {
  /** Aligns the column's header to the end with tabular figures, to sit over numbers. */
  numeric?: boolean;
};

// A `<th>`, medium weight. In the header row it heads a column; give it `scope="row"` to head a
// row instead.
function TableHead({ className, numeric, ...props }: TableHeadProps) {
  return (
    <th
      data-slot="table-head"
      data-numeric={numeric || undefined}
      className={cn(cellClasses, "h-10 font-medium text-foreground", className)}
      {...props}
    />
  );
}

type TableCellProps = React.ComponentProps<"td"> & {
  /** Aligns the cell to the end with tabular figures, so numbers line up down the column. */
  numeric?: boolean;
};

// A `<td>`. Pass `numeric` to the cells of a number column and to its TableHead.
function TableCell({ className, numeric, ...props }: TableCellProps) {
  return (
    <td
      data-slot="table-cell"
      data-numeric={numeric || undefined}
      className={cn(cellClasses, "py-2", className)}
      {...props}
    />
  );
}

type TableCaptionProps = React.ComponentProps<"caption">;

// The `<caption>`, which names the table for screen readers. It shows below the table, muted, at
// its start in line with the first column, so it stays in view while a wide table is scrolled to its start.
function TableCaption({ className, ...props }: TableCaptionProps) {
  return (
    <caption
      data-slot="table-caption"
      className={cn("mt-4 px-2 text-start text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

export type {
  TableBodyProps,
  TableCaptionProps,
  TableCellProps,
  TableFooterProps,
  TableHeaderProps,
  TableHeadProps,
  TableProps,
  TableRowProps,
};
export { Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow };
