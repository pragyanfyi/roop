import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { settle } from "@ui-sdk/core/testing";
import * as React from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  Carousel,
  CarouselContent,
  CarouselIndicator,
  CarouselIndicatorGroup,
  CarouselItem,
  CarouselNext,
  CarouselPlayToggle,
  CarouselPrevious,
  type CarouselProps,
  CarouselViewport,
  createCarouselController,
} from "./carousel";

// jsdom lays nothing out, so give the viewport a size and the slides a place in the row, `perView`
// at a time, or the carousel would merge them all into one page. Reduced motion makes each move
// land at once. Real scrolling, dragging and looping are checked in a browser.
const viewportSize = 300;

function layOut({ perView = 1, reducedMotion = true } = {}) {
  const slot = (el: Element) => el.getAttribute("data-slot");
  const slideSize = viewportSize / perView;
  const mock = (target: object, property: string, get: (el: Element) => number) =>
    vi.spyOn(target as never, property as never, "get" as never).mockImplementation(function (
      this: Element,
    ) {
      return get(this);
    } as never);
  const client = (el: Element) => (slot(el) === "carousel-viewport" ? viewportSize : 0);
  const scroll = (el: Element) =>
    slideSize * el.querySelectorAll("[data-slot=carousel-item]").length;
  const offset = (el: Element) => (slot(el) === "carousel-item" ? slideSize : client(el));
  const start = (el: Element) => {
    if (slot(el) !== "carousel-item") return 0;
    const at = slideSize * [...(el.parentElement?.children ?? [])].indexOf(el);
    return el.closest("[dir=rtl]") ? viewportSize - slideSize - at : at;
  };
  for (const side of ["Width", "Height"]) {
    mock(Element.prototype, `client${side}`, client);
    mock(Element.prototype, `scroll${side}`, scroll);
    mock(HTMLElement.prototype, `offset${side}`, offset);
  }
  for (const side of ["Left", "Top"]) mock(HTMLElement.prototype, `offset${side}`, start);
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: reducedMotion && query.includes("reduced-motion"),
    addEventListener() {},
    removeEventListener() {},
  }));
}

const names = ["Dunes", "Forest", "Glacier", "Canyon"];

function Places({ children, ...props }: Partial<CarouselProps>) {
  return (
    <Carousel aria-label="Places" {...props}>
      <CarouselPlayToggle />
      <CarouselViewport>
        <CarouselContent>
          {names.map((name) => (
            <CarouselItem key={name}>
              <button type="button">{name}</button>
            </CarouselItem>
          ))}
        </CarouselContent>
      </CarouselViewport>
      <CarouselPrevious />
      <CarouselNext />
      <CarouselIndicatorGroup />
      {children as React.ReactNode}
    </Carousel>
  );
}

async function show(ui: React.ReactElement) {
  const view = render(ui);
  await act(settle);
  return view;
}

async function press(el: Element) {
  fireEvent.click(el);
  await act(settle);
}

const region = () => screen.getByRole("region", { name: "Places" });
const viewport = () => region().querySelector("[data-slot=carousel-viewport]") as HTMLElement;
const previous = () => screen.getByRole("button", { name: "Previous slide" });
const next = () => screen.getByRole("button", { name: "Next slide" });
const dots = () => screen.getAllByRole("tab");
const page = () => dots().findIndex((dot) => dot.getAttribute("aria-selected") === "true") + 1;

beforeEach(() => layOut());
afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("Carousel", () => {
  it("is a named carousel of slides, with only the slide in view reachable", async () => {
    await show(<Places />);
    expect(region()).toHaveAttribute("aria-roledescription", "carousel");
    expect(region()).toHaveAttribute("data-orientation", "horizontal");
    const slides = region().querySelectorAll("[data-slot=carousel-item]");
    expect(slides).toHaveLength(4);
    expect(slides[0]).toHaveAttribute("aria-roledescription", "slide");
    expect(slides[0]).toHaveAccessibleName("1 of 4");
    expect(slides[0]).not.toHaveAttribute("inert");
    expect(slides[1]).toHaveAttribute("inert");
  });

  it("pages with Previous and Next, which stay focusable at the ends", async () => {
    await show(<Places />);
    expect(previous()).toHaveAttribute("aria-disabled", "true");
    await press(next());
    expect(page()).toBe(2);
    expect(viewport().scrollLeft).toBe(viewportSize);
    expect(previous()).not.toHaveAttribute("aria-disabled");
    await press(next());
    await press(next());
    expect(page()).toBe(4);
    expect(next()).toHaveAttribute("aria-disabled", "true");
    expect(next()).toBeEnabled();
    await press(next());
    expect(page()).toBe(4);
    await press(previous());
    expect(page()).toBe(3);
  });

  it("goes round with loop", async () => {
    await show(<Places loop />);
    expect(previous()).not.toHaveAttribute("aria-disabled");
    await press(previous());
    expect(page()).toBe(4);
    await press(next());
    expect(page()).toBe(1);
  });

  it("pages with the arrow keys, Home and End", async () => {
    await show(<Places />);
    const key = async (name: string) => {
      fireEvent.keyDown(viewport(), { key: name });
      await act(settle);
    };
    await key("ArrowRight");
    expect(page()).toBe(2);
    await key("End");
    expect(page()).toBe(4);
    await key("ArrowLeft");
    expect(page()).toBe(3);
    await key("Home");
    expect(page()).toBe(1);
  });

  it("uses the up and down arrows when vertical", async () => {
    await show(<Places orientation="vertical" />);
    expect(region()).toHaveAttribute("data-orientation", "vertical");
    fireEvent.keyDown(viewport(), { key: "ArrowRight" });
    await act(settle);
    expect(page()).toBe(1);
    fireEvent.keyDown(viewport(), { key: "ArrowDown" });
    await act(settle);
    expect(page()).toBe(2);
    expect(viewport().scrollTop).toBe(viewportSize);
  });

  it("swaps the left and right arrows in right-to-left text", async () => {
    await show(
      <div dir="rtl">
        <Places />
      </div>,
    );
    fireEvent.keyDown(viewport(), { key: "ArrowLeft" });
    await act(settle);
    expect(page()).toBe(2);
    expect(viewport().scrollLeft).toBe(-viewportSize);
  });

  it("draws a dot per page as a tablist, each naming and showing its page", async () => {
    await show(<Places />);
    const list = screen.getByRole("tablist", { name: "Choose a slide" });
    expect(within(list).getAllByRole("tab")).toHaveLength(4);
    expect(dots()[2]).toHaveAccessibleName("Page 3");
    await press(dots()[2] as HTMLElement);
    expect(page()).toBe(3);
    // One tab stop, on the page that shows, which arrow keys move. checkPattern's "tabs" doesn't fit:
    // it wants tabpanels, and ui-sdk's slides are groups.
    expect(dots().map((dot) => dot.tabIndex)).toEqual([-1, -1, 0, -1]);
    fireEvent.keyDown(dots()[2] as HTMLElement, { key: "ArrowRight" });
    await act(settle);
    expect(page()).toBe(4);
    expect(dots()[3]).toHaveFocus();
  });

  it("takes your own indicators", async () => {
    await show(
      <Carousel aria-label="Places">
        <CarouselViewport>
          <CarouselContent>
            {names.map((name) => (
              <CarouselItem key={name}>{name}</CarouselItem>
            ))}
          </CarouselContent>
        </CarouselViewport>
        <CarouselIndicatorGroup aria-label="Choose a place">
          {names.map((name) => (
            <CarouselIndicator key={name} aria-label={name} />
          ))}
        </CarouselIndicatorGroup>
      </Carousel>,
    );
    expect(screen.getByRole("tablist", { name: "Choose a place" })).toBeVisible();
    await press(screen.getByRole("tab", { name: "Glacier" }));
    expect(page()).toBe(3);
  });

  it("moves several slides to a page", async () => {
    vi.restoreAllMocks();
    layOut({ perView: 2 });
    await show(<Places slidesPerPage="auto" />);
    expect(dots()).toHaveLength(2);
    await press(next());
    expect(viewport().scrollLeft).toBe(viewportSize);
    expect(next()).toHaveAttribute("aria-disabled", "true");
  });

  it("reports why the page changed, and a change can be canceled", async () => {
    const onPageChange = vi.fn((to: number, details: { cancel: () => void }) => {
      if (to === 3) details.cancel();
    });
    await show(<Places onPageChange={onPageChange} />);
    await press(next());
    expect(onPageChange).toHaveBeenLastCalledWith(
      2,
      expect.objectContaining({ reason: "next-press" }),
    );
    await press(dots()[2] as HTMLElement);
    expect(onPageChange).toHaveBeenLastCalledWith(
      3,
      expect.objectContaining({ reason: "item-press" }),
    );
    expect(page()).toBe(2);
  });

  it("starts on defaultPage, and follows a controlled page", async () => {
    const view = await show(<Places defaultPage={3} />);
    expect(page()).toBe(3);
    view.unmount();

    function Controlled() {
      const [current, setCurrent] = React.useState(2);
      return (
        <>
          <Places page={current} />
          <button type="button" onClick={() => setCurrent(4)}>
            Last
          </button>
        </>
      );
    }
    await show(<Controlled />);
    await press(next());
    expect(page()).toBe(2);
    await press(screen.getByRole("button", { name: "Last" }));
    expect(page()).toBe(4);
  });

  it("moves from anywhere with a controller", async () => {
    const controller = createCarouselController();
    await show(
      <>
        <CarouselNext controller={controller}>Onward</CarouselNext>
        <Places controller={controller} />
      </>,
    );
    expect(controller.getPageCount()).toBe(4);
    await press(screen.getByRole("button", { name: "Onward" }));
    expect(controller.getPage()).toBe(2);
    act(() => void controller.setPage(4));
    await act(settle);
    expect(page()).toBe(4);
    expect(controller.canNext()).toBe(false);
  });

  it("rotates on its own until the play toggle or paging stops it", async () => {
    layOut({ reducedMotion: false });
    vi.useFakeTimers();
    const onPlayingChange = vi.fn();
    render(<Places defaultPlaying interval={1000} onPlayingChange={onPlayingChange} />);
    await act(() => vi.advanceTimersByTimeAsync(0));
    const toggle = screen.getByRole("button", { name: "Stop slide rotation" });
    expect(region()).toHaveAttribute("data-playing");
    await act(() => vi.advanceTimersByTimeAsync(1100));
    expect(page()).toBe(2);
    fireEvent.click(toggle);
    expect(toggle).toHaveAccessibleName("Start slide rotation");
    await act(() => vi.advanceTimersByTimeAsync(3000));
    expect(page()).toBe(2);
    fireEvent.click(toggle);
    fireEvent.click(next());
    expect(onPlayingChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: "next-press" }),
    );
  });

  it("doesn't start rotating with reduced motion until asked", async () => {
    await show(<Places defaultPlaying />);
    expect(region()).not.toHaveAttribute("data-playing");
    await press(screen.getByRole("button", { name: "Start slide rotation" }));
    expect(region()).toHaveAttribute("data-playing");
  });

  it("draws Previous and Next as Buttons, and text names them", async () => {
    await show(
      <Places>
        <CarouselPrevious variant="secondary" size="sm">
          Back
        </CarouselPrevious>
      </Places>,
    );
    expect(next()).toHaveClass("size-9", "rounded-full", "border-input");
    const back = screen.getByRole("button", { name: "Back" });
    expect(back).toHaveClass("bg-secondary", "h-8", "rounded-lg");
    expect(back).not.toHaveClass("rounded-full");
  });

  it("turns off with disabled, leaving every slide reachable and the controls hidden", async () => {
    await show(<Places disabled />);
    expect(screen.queryByRole("region")).toBeNull();
    for (const name of names) expect(screen.getByRole("button", { name })).toBeVisible();
    expect(screen.queryByRole("button", { name: "Next slide" })).toBeNull();
    expect(screen.queryByRole("tablist")).toBeNull();
  });
});
