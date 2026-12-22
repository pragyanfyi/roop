import { act, fireEvent, render, screen } from "@testing-library/react";
import { settle } from "@ui-sdk/core/testing";
import { describe, expect, it, vi } from "vitest";
import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage } from "./avatar";

const avatar = () => document.querySelector("[data-slot=avatar]") as HTMLElement;
const image = () => document.querySelector("[data-slot=avatar-image]") as HTMLImageElement;
const fallback = () => document.querySelector("[data-slot=avatar-fallback]");

function Ada(props: React.ComponentProps<typeof Avatar>) {
  return (
    <Avatar {...props}>
      <AvatarImage src="/ada.png" alt="Ada Lovelace" />
      <AvatarFallback>AL</AvatarFallback>
    </Avatar>
  );
}

describe("Avatar", () => {
  it("shows the fallback while the image loads, then the image once it has", async () => {
    render(<Ada />);
    expect(avatar()).toHaveAttribute("data-loading-status", "loading");
    expect(fallback()).toHaveTextContent("AL");
    expect(image()).toHaveAttribute("aria-hidden", "true");
    fireEvent.load(image());
    await act(settle);
    expect(avatar()).toHaveAttribute("data-loading-status", "loaded");
    expect(fallback()).toBeNull();
    expect(screen.getByRole("img", { name: "Ada Lovelace" })).toHaveClass("object-cover");
  });

  it("keeps the fallback when the image fails, and reports it", async () => {
    const onLoadingStatusChange = vi.fn();
    render(<Ada onLoadingStatusChange={onLoadingStatusChange} />);
    fireEvent.error(image());
    await act(settle);
    expect(avatar()).toHaveAttribute("data-loading-status", "error");
    expect(fallback()).toHaveTextContent("AL");
    expect(onLoadingStatusChange).toHaveBeenLastCalledWith(
      "error",
      expect.objectContaining({ reason: "image-error" }),
    );
  });

  it("shows a person icon when the fallback has no children", () => {
    render(
      <Avatar>
        <AvatarFallback />
      </Avatar>,
    );
    const icon = fallback()?.querySelector("svg");
    expect(icon).toHaveAttribute("aria-hidden", "true");
  });

  it("waits before showing a fallback with a delay", async () => {
    vi.useFakeTimers();
    try {
      render(
        <Avatar>
          <AvatarImage src="/ada.png" alt="Ada Lovelace" />
          <AvatarFallback delay={600}>AL</AvatarFallback>
        </Avatar>,
      );
      expect(fallback()).toBeNull();
      await act(() => vi.advanceTimersByTimeAsync(600));
      expect(fallback()).toHaveTextContent("AL");
    } finally {
      vi.useRealTimers();
    }
  });

  it("sizes the avatar", () => {
    const { rerender } = render(<Ada />);
    expect(avatar()).toHaveClass("size-8", "text-sm");
    rerender(<Ada size="sm" />);
    expect(avatar()).toHaveClass("size-6", "text-xs");
    rerender(<Ada size="lg" />);
    expect(avatar()).toHaveClass("size-10", "text-base");
  });

  it("is round by default, and square with corners that follow its size", () => {
    const { rerender } = render(<Ada />);
    expect(avatar()).toHaveClass("rounded-full");
    rerender(<Ada shape="square" />);
    expect(avatar()).toHaveClass("rounded-md");
    expect(avatar()).not.toHaveClass("rounded-full");
    rerender(<Ada shape="square" size="sm" />);
    expect(avatar()).toHaveClass("rounded-sm");
    rerender(<Ada shape="square" size="lg" />);
    expect(avatar()).toHaveClass("rounded-lg");
  });

  it("merges className on each part", () => {
    render(
      <Avatar className="ms-2">
        <AvatarImage src="/ada.png" alt="" className="grayscale" />
        <AvatarFallback className="bg-primary">AL</AvatarFallback>
      </Avatar>,
    );
    expect(avatar()).toHaveClass("relative", "ms-2");
    expect(image()).toHaveClass("size-full", "grayscale");
    expect(fallback()).toHaveClass("bg-primary");
    expect(fallback()).not.toHaveClass("bg-muted");
  });
});

describe("AvatarGroup", () => {
  function Members(props: React.ComponentProps<typeof AvatarGroup>) {
    return (
      <AvatarGroup aria-label="Project members" {...props}>
        <Ada />
        <Avatar size="lg">
          <AvatarFallback>GH</AvatarFallback>
        </Avatar>
        <AvatarGroupCount aria-label="3 more">+3</AvatarGroupCount>
      </AvatarGroup>
    );
  }

  it("is a named group of overlapping avatars, ringed in the background", () => {
    render(<Members />);
    const group = screen.getByRole("group", { name: "Project members" });
    expect(group).toHaveAttribute("data-slot", "avatar-group");
    expect(group).toHaveClass("-space-x-2", "*:data-[slot=avatar]:ring-background");
    expect(group.querySelectorAll("[data-slot=avatar]")).toHaveLength(2);
  });

  it("passes its size and shape to the avatars and the count, unless one sets its own", () => {
    render(<Members size="sm" shape="square" />);
    const [first, second] = document.querySelectorAll("[data-slot=avatar]");
    expect(first).toHaveClass("size-6", "rounded-sm");
    expect(second).toHaveClass("size-10", "rounded-lg");
    expect(screen.getByRole("group")).toHaveClass("-space-x-1.5");
    expect(screen.getByLabelText("3 more")).toHaveClass("size-6", "rounded-sm", "bg-muted");
  });

  it("shows how many more there are as an avatar-shaped count", () => {
    render(<Members />);
    const count = screen.getByLabelText("3 more");
    expect(count).toHaveAttribute("data-slot", "avatar-group-count");
    expect(count).toHaveTextContent("+3");
    expect(count).toHaveClass("size-8", "rounded-full");
  });
});
