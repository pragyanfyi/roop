import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { checkPattern, settle } from "@ui-sdk/core/testing";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { Field, FieldDescription, FieldError, FieldLabel, FieldLegend, FieldSet } from "./field";
import { Rating, RatingItem } from "./rating";

const star = (name: string) => screen.getByRole("radio", { name });
const items = () => [...document.querySelectorAll("[data-slot=rating-item]")];
const fills = () =>
  items().map((item) => (item as HTMLElement).style.getPropertyValue("--rating-fill"));

describe("Rating", () => {
  // The APG radio group wraps at the ends; a rating stops there unless `loop` is set.
  it("follows the radio group pattern with loop", async () => {
    render(<Rating aria-label="Rating" defaultValue={3} loop />);
    await checkPattern(screen.getByRole("radiogroup", { name: "Rating" }), "radio-group");
  });

  it("renders five stars by default, each a named radio with a star icon", () => {
    render(<Rating aria-label="Rating" />);
    expect(screen.getAllByRole("radio").map((radio) => radio.getAttribute("aria-label"))).toEqual([
      "1 star",
      "2 stars",
      "3 stars",
      "4 stars",
      "5 stars",
    ]);
    for (const item of items()) {
      expect(item.querySelectorAll("svg")).toHaveLength(2);
      for (const svg of item.querySelectorAll("svg"))
        expect(svg).toHaveAttribute("aria-hidden", "true");
    }
  });

  it("fills the stars up to the default score and checks the last", () => {
    render(<Rating aria-label="Rating" defaultValue={3} />);
    expect(star("3 stars")).toHaveAttribute("aria-checked", "true");
    expect(fills()).toEqual(["1", "1", "1", "0", "0"]);
    expect(items()[2]).toHaveAttribute("data-checked");
    expect(items()[2]).toHaveAttribute("data-filled");
    expect(items()[3]).not.toHaveAttribute("data-filled");
  });

  it("picks the clicked score and says why", async () => {
    const onValueChange = vi.fn();
    render(<Rating aria-label="Rating" onValueChange={onValueChange} />);
    await userEvent.click(star("4 stars"));
    expect(star("4 stars")).toHaveAttribute("aria-checked", "true");
    expect(onValueChange).toHaveBeenLastCalledWith(
      4,
      expect.objectContaining({ reason: "item-press" }),
    );
    expect(fills()).toEqual(["1", "1", "1", "1", "0"]);
  });

  it("is one tab stop, and arrow keys change the score, stopping at the ends", async () => {
    render(
      <>
        <Rating aria-label="Rating" defaultValue={2} />
        <button type="button">After</button>
      </>,
    );
    await userEvent.tab();
    expect(star("2 stars")).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    expect(star("3 stars")).toHaveFocus();
    expect(star("3 stars")).toHaveAttribute("aria-checked", "true");
    await userEvent.keyboard("{ArrowLeft}{ArrowLeft}{ArrowLeft}");
    expect(star("1 star")).toHaveFocus();
    expect(star("1 star")).toHaveAttribute("aria-checked", "true");
    await userEvent.keyboard("{ArrowDown}{ArrowDown}{ArrowDown}{ArrowDown}{ArrowDown}");
    expect(star("5 stars")).toHaveAttribute("aria-checked", "true");
    await userEvent.tab();
    expect(screen.getByRole("button", { name: "After" })).toHaveFocus();
  });

  it("previews the score under the pointer, and shows the score again when it leaves", async () => {
    render(<Rating aria-label="Rating" defaultValue={2} />);
    fireEvent.pointerMove(star("4 stars"), { pointerType: "mouse" });
    await act(settle);
    expect(fills()).toEqual(["1", "1", "1", "1", "0"]);
    expect(items()[3]).toHaveAttribute("data-highlighted");
    expect(star("2 stars")).toHaveAttribute("aria-checked", "true");
    fireEvent.pointerLeave(screen.getByRole("radiogroup"), { pointerType: "mouse" });
    await act(settle);
    expect(fills()).toEqual(["1", "1", "0", "0", "0"]);
    expect(items()[3]).not.toHaveAttribute("data-highlighted");
  });

  it("splits each star in two with step 0.5, and fills half a star", async () => {
    render(<Rating aria-label="Rating" step={0.5} defaultValue={2.5} />);
    expect(screen.getAllByRole("radio")).toHaveLength(10);
    expect(star("2.5 stars")).toHaveAttribute("aria-checked", "true");
    expect(fills()).toEqual(["1", "1", "0.5", "0", "0"]);
    expect(items()[2]).toHaveAttribute("data-partial");
    await userEvent.click(star("3.5 stars"));
    expect(fills()).toEqual(["1", "1", "1", "0.5", "0"]);
  });

  it("paints the filled copy of the icon only as wide as the fill", () => {
    render(<Rating aria-label="Rating" defaultValue={1} />);
    const [empty, filled] = items()[0]?.querySelectorAll("[aria-hidden=true]:not(svg)") ?? [];
    expect(empty).toHaveClass("text-muted-foreground/30");
    expect(filled).toHaveClass("rating-fill", "overflow-hidden", "text-primary", "absolute");
  });

  it("takes a custom icon, drawn once empty and once filled", () => {
    render(
      <Rating aria-label="Rating" max={3}>
        <RatingItem>
          <svg data-testid="heart" aria-hidden="true" />
        </RatingItem>
      </Rating>,
    );
    expect(items()).toHaveLength(3);
    expect(screen.getAllByTestId("heart")).toHaveLength(6);
  });

  it("draws an icon from the star's state", () => {
    render(
      <Rating aria-label="Rating" defaultValue={2}>
        <RatingItem>{({ index }) => <span data-testid={`icon-${index}`} />}</RatingItem>
      </Rating>,
    );
    expect(screen.getAllByTestId("icon-5")).toHaveLength(2);
  });

  it("sizes its stars", () => {
    const { rerender } = render(<Rating aria-label="Rating" />);
    expect(items()[0]).toHaveClass("size-5");
    rerender(<Rating aria-label="Rating" size="sm" />);
    expect(items()[0]).toHaveClass("size-4");
    rerender(<Rating aria-label="Rating" size="lg" />);
    expect(items()[0]).toHaveClass("size-6");
  });

  it("merges className on the rating and on a star", () => {
    render(
      <Rating aria-label="Rating" className="gap-2">
        <RatingItem className="mx-1" />
      </Rating>,
    );
    expect(screen.getByRole("radiogroup")).toHaveClass("inline-flex", "gap-2");
    expect(items()[0]).toHaveClass("relative", "mx-1");
  });

  it("follows value when controlled", async () => {
    function Controlled() {
      const [value, setValue] = useState<number | null>(1);
      return (
        <>
          <Rating aria-label="Rating" value={value} onValueChange={setValue} />
          <output>{value}</output>
        </>
      );
    }
    render(<Controlled />);
    await userEvent.click(star("5 stars"));
    expect(screen.getByRole("status")).toHaveTextContent("5");
    expect(star("5 stars")).toHaveAttribute("aria-checked", "true");
  });

  it("clears the score on a press of the checked star when deselectable", async () => {
    render(<Rating aria-label="Rating" defaultValue={3} deselectable />);
    await userEvent.click(star("3 stars"));
    expect(screen.queryByRole("radio", { checked: true })).toBeNull();
    fireEvent.pointerLeave(screen.getByRole("radiogroup"), { pointerType: "mouse" });
    await act(settle);
    expect(fills()).toEqual(["0", "0", "0", "0", "0"]);
  });

  it("shows any score as one named image when read-only", () => {
    render(
      <Rating
        value={4.2}
        readOnly
        getValueLabel={(value, max) => `Rated ${value} out of ${max}`}
      />,
    );
    const image = screen.getByRole("img", { name: "Rated 4.2 out of 5" });
    expect(image).toHaveAttribute("data-readonly");
    expect(screen.queryAllByRole("radio")).toHaveLength(0);
    expect(fills()).toEqual(["1", "1", "1", "1", "0.2"]);
  });

  it("doesn't preview or change when read-only", async () => {
    render(<Rating aria-label="Rating" defaultValue={2} readOnly />);
    const radios = document.querySelectorAll<HTMLElement>("[role=radio]");
    fireEvent.pointerMove(radios[4] as HTMLElement, { pointerType: "mouse" });
    await act(settle);
    expect(fills()).toEqual(["1", "1", "0", "0", "0"]);
    await userEvent.tab();
    expect(document.body).toHaveFocus();
  });

  it("can't be changed or focused when disabled", async () => {
    render(<Rating aria-label="Rating" defaultValue={2} disabled />);
    const group = screen.getByRole("radiogroup", { name: "Rating" });
    expect(group).toHaveAttribute("data-disabled");
    expect(group).toHaveClass("data-disabled:opacity-50");
    await userEvent.click(star("4 stars"));
    expect(star("2 stars")).toHaveAttribute("aria-checked", "true");
    await userEvent.tab();
    expect(document.body).toHaveFocus();
  });

  it("turns its stars destructive when invalid", () => {
    render(<Rating aria-label="Rating" defaultValue={2} aria-invalid />);
    expect(screen.getByRole("radiogroup")).toHaveAttribute("aria-invalid", "true");
    const [empty, filled] = items()[0]?.querySelectorAll("[aria-hidden=true]:not(svg)") ?? [];
    expect(empty).toHaveClass("in-aria-invalid:text-destructive/30");
    expect(filled).toHaveClass("in-aria-invalid:text-destructive");
  });

  describe("in a form", () => {
    function Review(props: React.ComponentProps<typeof Rating>) {
      return <Rating aria-label="Rating" name="stay" {...props} />;
    }

    it("submits the score under its name", async () => {
      let data: FormData | undefined;
      render(
        <form
          onSubmit={(event) => {
            event.preventDefault();
            data = new FormData(event.currentTarget);
          }}
        >
          <Review step={0.5} />
          <button type="submit">Send</button>
        </form>,
      );
      const send = screen.getByRole("button", { name: "Send" });
      await userEvent.click(send);
      expect(data?.has("stay")).toBe(false);
      await userEvent.click(star("3.5 stars"));
      await userEvent.click(send);
      expect(data?.getAll("stay")).toEqual(["3.5"]);
    });

    it("blocks submission until there's a score when required", async () => {
      const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault());
      render(
        <form onSubmit={onSubmit}>
          <Review required />
          <button type="submit">Send</button>
        </form>,
      );
      const send = screen.getByRole("button", { name: "Send" });
      await userEvent.click(send);
      expect(onSubmit).not.toHaveBeenCalled();
      await userEvent.click(star("4 stars"));
      await userEvent.click(send);
      expect(onSubmit).toHaveBeenCalledOnce();
    });

    it("returns to its default score on reset", async () => {
      render(
        <form>
          <Review defaultValue={2} />
          <button type="reset">Reset</button>
        </form>,
      );
      await userEvent.click(star("5 stars"));
      await userEvent.click(screen.getByRole("button", { name: "Reset" }));
      await act(settle);
      expect(star("2 stars")).toHaveAttribute("aria-checked", "true");
    });

    it("submits nothing when disabled", async () => {
      let data: FormData | undefined;
      render(
        <form
          onSubmit={(event) => {
            event.preventDefault();
            data = new FormData(event.currentTarget);
          }}
        >
          <Review defaultValue={3} disabled />
          <button type="submit">Send</button>
        </form>,
      );
      await userEvent.click(screen.getByRole("button", { name: "Send" }));
      expect(data?.has("stay")).toBe(false);
    });
  });

  describe("in a Field", () => {
    it("takes the field's label, description and name", async () => {
      let data: FormData | undefined;
      render(
        <form
          onSubmit={(event) => {
            event.preventDefault();
            data = new FormData(event.currentTarget);
          }}
        >
          <Field name="stay">
            <FieldLabel>Rate your stay</FieldLabel>
            <Rating />
            <FieldDescription>Your host sees this.</FieldDescription>
          </Field>
          <button type="submit">Send</button>
        </form>,
      );
      const group = screen.getByRole("radiogroup", { name: "Rate your stay" });
      expect(group).toHaveAccessibleDescription("Your host sees this.");
      await userEvent.click(star("4 stars"));
      await userEvent.click(screen.getByRole("button", { name: "Send" }));
      expect(data?.get("stay")).toBe("4");
    });

    it("is marked invalid by the field, and described by its error", () => {
      render(
        <Field invalid>
          <FieldLabel>Rate your stay</FieldLabel>
          <Rating defaultValue={1} />
          <FieldError>Tell us how it went.</FieldError>
        </Field>,
      );
      const group = screen.getByRole("radiogroup", { name: "Rate your stay" });
      expect(group).toHaveAttribute("aria-invalid", "true");
      expect(group).toHaveAccessibleDescription("Tell us how it went.");
    });

    it("is disabled with the field", async () => {
      render(
        <Field disabled>
          <FieldLabel>Rate your stay</FieldLabel>
          <Rating defaultValue={1} />
        </Field>,
      );
      expect(screen.getByRole("radiogroup")).toHaveAttribute("data-disabled");
      await userEvent.click(star("3 stars"));
      expect(star("1 star")).toHaveAttribute("aria-checked", "true");
    });

    it("is named by a FieldSet's legend", () => {
      render(
        <FieldSet>
          <FieldLegend variant="label">Cleanliness</FieldLegend>
          <FieldDescription>How clean was the place?</FieldDescription>
          <Rating />
        </FieldSet>,
      );
      const group = screen.getByRole("radiogroup", { name: "Cleanliness" });
      expect(group).toHaveAccessibleDescription("How clean was the place?");
    });
  });
});
