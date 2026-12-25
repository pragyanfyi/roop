import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { settle } from "@ui-sdk/core/testing";
import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import {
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
} from "./pagination";

function Pages(props: Partial<PaginationProps>) {
  return (
    <Pagination aria-label="Pagination" pageCount={10} {...props}>
      <PaginationList />
    </Pagination>
  );
}

const nav = () => screen.getByRole("navigation", { name: "Pagination" });
const page = (name: string) => screen.getByRole("button", { name });
const pages = () =>
  within(nav())
    .getAllByRole("button")
    .filter((button) => button.dataset.slot === "pagination-link")
    .map((button) => button.textContent);
const current = () => nav().querySelector("[aria-current=page]");

describe("Pagination", () => {
  it("is a named navigation landmark with a list of pages, Previous and Next", () => {
    render(<Pages />);
    expect(within(nav()).getByRole("list")).toBeInTheDocument();
    expect(page("Previous")).toHaveAttribute("data-slot", "pagination-previous");
    expect(page("Next")).toHaveAttribute("data-slot", "pagination-next");
    expect(pages()).toEqual(["1", "2", "3", "4", "5", "10"]);
    expect(current()).toHaveTextContent("1");
  });

  it("draws pages as ghost buttons and the current page as an outline button", () => {
    render(<Pages />);
    expect(page("2")).toHaveClass("bg-transparent", "hover:bg-accent", "size-9");
    expect(page("2")).not.toHaveClass("border-input");
    expect(page("1")).toHaveClass("border", "border-input");
  });

  it("goes to a pressed page and moves the range around it", async () => {
    const onPageChange = vi.fn();
    render(<Pages onPageChange={onPageChange} />);
    fireEvent.click(page("5"));
    await act(settle);
    expect(current()).toHaveTextContent("5");
    expect(page("5")).toHaveClass("border");
    expect(pages()).toEqual(["1", "4", "5", "6", "10"]);
    expect(nav().querySelectorAll("[data-slot=pagination-ellipsis]")).toHaveLength(2);
    expect(onPageChange).toHaveBeenLastCalledWith(
      5,
      expect.objectContaining({ reason: "item-press" }),
    );
  });

  it("steps with Previous and Next, which say they're disabled at the ends", async () => {
    render(<Pages pageCount={2} />);
    expect(page("Previous")).toHaveAttribute("aria-disabled", "true");
    expect(page("Previous")).toHaveClass("data-disabled:opacity-50");
    fireEvent.click(page("Next"));
    await act(settle);
    expect(current()).toHaveTextContent("2");
    expect(page("Next")).toHaveAttribute("aria-disabled", "true");
    fireEvent.click(page("Next"));
    await act(settle);
    expect(current()).toHaveTextContent("2");
    fireEvent.click(page("Previous"));
    await act(settle);
    expect(current()).toHaveTextContent("1");
  });

  it("goes to the ends with First and Last", async () => {
    render(
      <Pagination aria-label="Pagination" pageCount={20} defaultPage={10}>
        <PaginationList>
          {({ items }) => (
            <>
              <PaginationItem>
                <PaginationFirst />
              </PaginationItem>
              {items.map((item) => (
                <PaginationItem key={item}>
                  {typeof item === "number" ? (
                    <PaginationLink page={item} />
                  ) : (
                    <PaginationEllipsis />
                  )}
                </PaginationItem>
              ))}
              <PaginationItem>
                <PaginationLast />
              </PaginationItem>
            </>
          )}
        </PaginationList>
      </Pagination>,
    );
    fireEvent.click(page("Last page"));
    await act(settle);
    expect(current()).toHaveTextContent("20");
    expect(page("Last page")).toHaveAttribute("aria-disabled", "true");
    fireEvent.click(page("First page"));
    await act(settle);
    expect(current()).toHaveTextContent("1");
    expect(page("First page")).toHaveAttribute("aria-disabled", "true");
  });

  it("widens the range with siblings and boundaries", () => {
    render(<Pages pageCount={20} defaultPage={10} siblings={2} boundaries={2} />);
    expect(pages()).toEqual(["1", "2", "8", "9", "10", "11", "12", "19", "20"]);
  });

  it("hides the ellipsis from screen readers", () => {
    render(<Pages />);
    const ellipsis = nav().querySelector("[data-slot=pagination-ellipsis]");
    expect(ellipsis).toHaveAttribute("aria-hidden", "true");
    expect(ellipsis?.querySelector("svg")).toBeInTheDocument();
  });

  it("follows its owner when controlled", async () => {
    function Controlled() {
      const [value, setValue] = React.useState(3);
      return (
        <>
          <output>{value}</output>
          <Pages page={value} onPageChange={setValue} />
        </>
      );
    }
    render(<Controlled />);
    expect(current()).toHaveTextContent("3");
    fireEvent.click(page("Next"));
    await act(settle);
    expect(screen.getByRole("status")).toHaveTextContent("4");
    expect(current()).toHaveTextContent("4");
  });

  it("works out the page count from total and pageSize", () => {
    render(<Pages pageCount={undefined} total={45} pageSize={10} />);
    expect(pages()).toEqual(["1", "2", "3", "4", "5"]);
  });

  it("does nothing when disabled", async () => {
    const onPageChange = vi.fn();
    render(<Pages disabled onPageChange={onPageChange} />);
    expect(page("2")).toHaveAttribute("aria-disabled", "true");
    expect(page("Next")).toHaveAttribute("aria-disabled", "true");
    fireEvent.click(page("2"));
    fireEvent.click(page("Next"));
    await act(settle);
    expect(onPageChange).not.toHaveBeenCalled();
    expect(current()).toHaveTextContent("1");
  });

  it("renders links to each page with getHref", () => {
    render(<Pages defaultPage={2} getHref={(value) => `/posts?page=${value}`} />);
    expect(screen.getByRole("link", { name: "3" })).toHaveAttribute("href", "/posts?page=3");
    expect(screen.getByRole("link", { name: "Next" })).toHaveAttribute("href", "/posts?page=3");
    expect(screen.getByRole("link", { name: "Previous" })).toHaveAttribute("href", "/posts?page=1");
    expect(screen.getByRole("link", { name: "2" })).toHaveAttribute("aria-current", "page");
  });

  it("pages from a controller", async () => {
    const controller = createPaginationController();
    render(<Pages controller={controller} />);
    act(() => {
      controller.last();
    });
    await act(settle);
    expect(current()).toHaveTextContent("10");
  });

  it("takes Button's sizes and custom step content", () => {
    render(
      <Pagination aria-label="Pagination" pageCount={3}>
        <PaginationList>
          <PaginationItem>
            <PaginationPrevious size="icon" aria-label="Previous page">
              ‹
            </PaginationPrevious>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink page={1} size="sm" />
          </PaginationItem>
        </PaginationList>
      </Pagination>,
    );
    expect(page("Previous page")).toHaveClass("size-9");
    expect(page("1")).toHaveClass("h-8");
  });
});
