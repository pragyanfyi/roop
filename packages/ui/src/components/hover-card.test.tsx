import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { settle } from "@ui-sdk/core/testing";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import {
  createHoverCardController,
  HoverCard,
  HoverCardArrow,
  HoverCardContent,
  type HoverCardProps,
  HoverCardTrigger,
} from "./hover-card";

function Profile(props: HoverCardProps) {
  return (
    <HoverCard delay={0} closeDelay={0} {...props}>
      <HoverCardTrigger href="/people/hollis">@hollis</HoverCardTrigger>
      <HoverCardContent sideOffset={10}>
        <HoverCardArrow />
        <p>Hollis Grant</p>
        <a href="/people/hollis/posts">Posts</a>
      </HoverCardContent>
    </HoverCard>
  );
}

function link() {
  return screen.getByRole("link", { name: "@hollis" });
}

function content() {
  return document.querySelector("[data-slot=hover-card-content]") as HTMLElement | null;
}

describe("HoverCard", () => {
  it("keeps the trigger a plain link with an href, drawn as an inline link", async () => {
    render(<Profile />);
    await act(settle);
    expect(link()).toHaveAttribute("href", "/people/hollis");
    expect(link()).toHaveClass("font-medium", "underline-offset-4", "hover:underline");
    expect(content()).not.toBeInTheDocument();
  });

  it("opens on hover as a Popover-styled card and leaves focus where it was", async () => {
    render(<Profile />);
    await userEvent.hover(link());
    await act(settle);
    const card = content();
    expect(card).toHaveAttribute("data-open");
    expect(card).toHaveTextContent("Hollis Grant");
    expect(card).toHaveClass("bg-popover", "text-popover-foreground", "border", "shadow-edge-md");
    expect(card).toHaveClass("rounded-xl", "w-64", "origin-(--transform-origin)");
    expect(card).toHaveAttribute("data-side", "bottom");
    expect(link()).toHaveAttribute("data-open");
    expect(document.body).toHaveFocus();
  });

  it("draws an arrow that shares the card's fill", async () => {
    render(<Profile defaultOpen />);
    await act(settle);
    const arrow = document.querySelector("[data-slot=hover-card-arrow]");
    expect(arrow).toHaveClass("bg-popover", "rotate-45");
    expect(arrow).toHaveAttribute("data-side", "bottom");
  });

  it("opens from keyboard focus, and Escape closes it with focus left on the link", async () => {
    render(<Profile />);
    await userEvent.tab();
    await act(settle);
    expect(link()).toHaveFocus();
    expect(content()).toHaveAttribute("data-open");
    await userEvent.keyboard("{Escape}");
    await act(settle);
    expect(content()).not.toBeInTheDocument();
    expect(link()).toHaveFocus();
  });

  it("stays closed while disabled, leaving a plain link", async () => {
    render(<Profile disabled />);
    await userEvent.hover(link());
    await userEvent.tab();
    await act(settle);
    expect(content()).not.toBeInTheDocument();
    expect(link()).toHaveAttribute("href", "/people/hollis");
  });

  it("is controlled with open and onOpenChange, which hears the reason", async () => {
    const onOpenChange = vi.fn();
    function Controlled() {
      const [open, setOpen] = useState(false);
      return (
        <Profile
          open={open}
          onOpenChange={(next, details) => {
            onOpenChange(next, details);
            setOpen(next);
          }}
        />
      );
    }
    render(<Controlled />);
    await userEvent.tab();
    await act(settle);
    expect(onOpenChange).toHaveBeenCalledWith(
      true,
      expect.objectContaining({ reason: "trigger-focus" }),
    );
    expect(content()).toHaveAttribute("data-open");
    await userEvent.keyboard("{Escape}");
    await act(settle);
    expect(onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: "escape-key" }),
    );
    expect(content()).not.toBeInTheDocument();
  });

  it("shares one card between many links through a controller, showing each link's payload", async () => {
    type Person = { handle: string; name: string };
    const people: Person[] = [
      { handle: "hollis", name: "Hollis Grant" },
      { handle: "ines", name: "Inès Moreau" },
    ];
    const profile = createHoverCardController<Person>();
    render(
      <>
        {people.map((person) => (
          <HoverCardTrigger
            key={person.handle}
            controller={profile}
            payload={person}
            href={`/people/${person.handle}`}
          >
            @{person.handle}
          </HoverCardTrigger>
        ))}
        <HoverCard controller={profile} delay={0} closeDelay={0}>
          <HoverCardContent<Person>>{(state) => <p>{state.payload?.name}</p>}</HoverCardContent>
        </HoverCard>
      </>,
    );
    await act(settle);
    await act(async () => {
      void profile.open({ payload: people[1] });
      await settle();
    });
    expect(content()).toHaveAttribute("data-open");
    expect(content()).toHaveTextContent("Inès Moreau");
    expect(profile.getPayload()).toBe(people[1]);
  });

  it("merges a className with its own", async () => {
    render(
      <HoverCard defaultOpen>
        <HoverCardTrigger href="/" className="text-primary">
          Home
        </HoverCardTrigger>
        <HoverCardContent className="w-80">Preview</HoverCardContent>
      </HoverCard>,
    );
    await act(settle);
    expect(screen.getByRole("link", { name: "Home" })).toHaveClass("text-primary");
    expect(content()).toHaveClass("w-80", "bg-popover");
    expect(content()).not.toHaveClass("w-64");
  });
});
