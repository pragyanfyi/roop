import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef, useState } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Checkbox } from "./checkbox";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "./table";

const invoices = [
  { id: "INV001", status: "Paid", amount: "$250.00" },
  { id: "INV002", status: "Pending", amount: "$150.00" },
  { id: "INV003", status: "Unpaid", amount: "$1,350.00" },
];

function Invoices() {
  return (
    <Table>
      <TableCaption>Recent invoices</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead>Status</TableHead>
          <TableHead numeric>Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((invoice) => (
          <TableRow key={invoice.id}>
            <TableCell>{invoice.id}</TableCell>
            <TableCell>{invoice.status}</TableCell>
            <TableCell numeric>{invoice.amount}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={2}>Total</TableCell>
          <TableCell numeric>$1,750.00</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
}

const parts = [
  ["table", "TABLE"],
  ["table-caption", "CAPTION"],
  ["table-header", "THEAD"],
  ["table-body", "TBODY"],
  ["table-footer", "TFOOT"],
  ["table-row", "TR"],
  ["table-head", "TH"],
  ["table-cell", "TD"],
] as const;

describe("Table", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders every part as its native element with its data-slot", () => {
    const { container } = render(<Invoices />);
    for (const [slot, tag] of parts) {
      const element = container.querySelector(`[data-slot=${slot}]`);
      expect(element?.tagName, slot).toBe(tag);
    }
    const wrapper = container.querySelector("[data-slot=table-container]");
    expect(wrapper).toHaveClass("overflow-x-auto", "w-full");
    expect(wrapper?.firstElementChild).toHaveAttribute("data-slot", "table");
  });

  it("exposes rows, column headers and cells, named by its caption", () => {
    render(<Invoices />);
    const table = screen.getByRole("table", { name: "Recent invoices" });
    expect(within(table).getAllByRole("row")).toHaveLength(5);
    expect(
      within(table)
        .getAllByRole("columnheader")
        .map((head) => head.textContent),
    ).toEqual(["Invoice", "Status", "Amount"]);
    expect(within(table).getByRole("cell", { name: "$1,750.00" })).toBeInTheDocument();
  });

  it("aligns numeric heads and cells to the end with tabular figures", () => {
    render(<Invoices />);
    const head = screen.getByRole("columnheader", { name: "Amount" });
    const cell = screen.getByRole("cell", { name: "$250.00" });
    for (const element of [head, cell]) {
      expect(element).toHaveAttribute("data-numeric");
      expect(element).toHaveClass("data-numeric:text-end", "data-numeric:tabular-nums");
      expect(element).not.toHaveAttribute("numeric");
    }
    expect(screen.getByRole("cell", { name: "INV001" })).not.toHaveAttribute("data-numeric");
    expect(screen.getByRole("cell", { name: "INV001" })).toHaveClass("text-start");
  });

  it("styles the footer as a muted band and keeps header rows from highlighting", () => {
    const { container } = render(<Invoices />);
    expect(container.querySelector("tfoot")).toHaveClass("border-t", "bg-muted/50", "font-medium");
    expect(container.querySelector("thead")).toHaveClass("[&_tr]:hover:bg-transparent");
    expect(container.querySelector("tbody tr")).toHaveClass(
      "hover:bg-muted/50",
      "data-selected:bg-muted",
      "data-[state=selected]:bg-muted",
    );
  });

  it.each([
    ["table", Table],
    ["table-row", TableRow],
    ["table-head", TableHead],
    ["table-cell", TableCell],
  ] as const)("%s merges className and forwards props and ref", (slot, Part) => {
    const ref = createRef<HTMLElement>();
    const element = <Part ref={ref as never} id={`${slot}-id`} className="mt-2" title={slot} />;
    const tree =
      slot === "table" ? (
        element
      ) : slot === "table-row" ? (
        <table>
          <tbody>{element}</tbody>
        </table>
      ) : (
        <table>
          <tbody>
            <tr>{element}</tr>
          </tbody>
        </table>
      );
    render(tree);
    expect(ref.current).toHaveAttribute("data-slot", slot);
    expect(ref.current).toHaveAttribute("id", `${slot}-id`);
    expect(ref.current).toHaveAttribute("title", slot);
    expect(ref.current).toHaveClass("mt-2");
  });

  it("lets className override a cell's own classes", () => {
    render(
      <table>
        <tbody>
          <tr>
            <TableCell className="whitespace-normal px-4">Long text</TableCell>
          </tr>
        </tbody>
      </table>,
    );
    const cell = screen.getByRole("cell");
    expect(cell).toHaveClass("whitespace-normal", "px-4");
    expect(cell).not.toHaveClass("whitespace-nowrap", "px-2");
  });

  it("is a tab stop only while it scrolls sideways", () => {
    const { container, unmount } = render(<Invoices />);
    expect(container.querySelector("[data-slot=table-container]")).not.toHaveAttribute("tabindex");
    unmount();

    vi.spyOn(HTMLElement.prototype, "scrollWidth", "get").mockReturnValue(800);
    vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockReturnValue(320);
    const scrolling = render(<Invoices />);
    const wrapper = scrolling.container.querySelector("[data-slot=table-container]");
    expect(wrapper).toHaveAttribute("tabindex", "0");
    expect(wrapper).toHaveClass("focus-visible:ring-inset");
  });

  it("marks selected rows from checkboxes in a shrunk first column", async () => {
    const user = userEvent.setup();
    function Selectable() {
      const [selected, setSelected] = useState<string[]>(["INV002"]);
      return (
        <Table>
          <TableBody>
            {invoices.map((invoice) => {
              const checked = selected.includes(invoice.id);
              return (
                <TableRow key={invoice.id} data-selected={checked || undefined}>
                  <TableCell>
                    <Checkbox
                      aria-label={`Select ${invoice.id}`}
                      checked={checked}
                      onCheckedChange={(next) =>
                        setSelected((ids) =>
                          next === true
                            ? [...ids, invoice.id]
                            : ids.filter((id) => id !== invoice.id),
                        )
                      }
                    />
                  </TableCell>
                  <TableCell>{invoice.id}</TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      );
    }
    render(<Selectable />);
    const row = (id: string) => screen.getByRole("cell", { name: id }).closest("tr");
    expect(row("INV002")).toHaveAttribute("data-selected");
    expect(row("INV001")).not.toHaveAttribute("data-selected");

    await user.click(screen.getByRole("checkbox", { name: "Select INV001" }));
    expect(row("INV001")).toHaveAttribute("data-selected");
    const cell = screen.getByRole("checkbox", { name: "Select INV001" }).closest("td");
    expect(cell).toHaveClass("has-[>[role=checkbox]]:w-px", "has-[>[role=checkbox]]:pe-0");
  });
});
