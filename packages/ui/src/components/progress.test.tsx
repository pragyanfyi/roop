import { act, render, screen } from "@testing-library/react";
import { settle } from "@ui-sdk/core/testing";
import { describe, expect, it } from "vitest";
import {
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
} from "./progress";

function Upload({ value, ...props }: React.ComponentProps<typeof Progress>) {
  return (
    <Progress value={value} {...props}>
      <ProgressLabel>Uploading photos</ProgressLabel>
      <ProgressValue />
      <ProgressTrack>
        <ProgressIndicator />
      </ProgressTrack>
    </Progress>
  );
}

// ui-sdk's `checkPattern` has no progressbar pattern, so these check the role and its values.
describe("Progress", () => {
  it("is a progressbar named by its label that reads its value", async () => {
    render(<Upload value={40} />);
    await act(settle);
    const bar = screen.getByRole("progressbar", { name: "Uploading photos" });
    expect(bar).toHaveAttribute("aria-valuenow", "40");
    expect(bar).toHaveAttribute("aria-valuemin", "0");
    expect(bar).toHaveAttribute("aria-valuemax", "100");
    expect(bar).toHaveAttribute("aria-valuetext", "40%");
  });

  it("can be named with aria-label instead", () => {
    render(<Progress value={10} aria-label="Export" />);
    expect(screen.getByRole("progressbar", { name: "Export" })).toBeInTheDocument();
  });

  it("draws the track and indicator without children", () => {
    const { container } = render(<Progress value={25} aria-label="Export" />);
    const slot = (name: string) => container.querySelectorAll(`[data-slot=${name}]`);
    expect(slot("progress")).toHaveLength(1);
    expect(slot("progress-track")).toHaveLength(1);
    expect(slot("progress-indicator")).toHaveLength(1);
    expect(slot("progress")[0]).toHaveClass("group/progress");
    expect(slot("progress-track")[0]).toHaveClass("bg-input", "h-1.5");
    expect(slot("progress-indicator")[0]).toHaveClass("bg-primary");
  });

  it("shows the formatted value, hidden from screen readers", async () => {
    const { container } = render(<Upload value={0.875} max={1} format={{ style: "percent" }} />);
    await act(settle);
    const value = container.querySelector("[data-slot=progress-value]");
    expect(value).toHaveTextContent("88%");
    expect(value).toHaveAttribute("aria-hidden", "true");
    expect(value).toHaveClass("tabular-nums");
  });

  it("fills the indicator as far as the value, within min and max", () => {
    const { container, rerender } = render(<Upload value={3} min={1} max={5} />);
    const indicator = () => container.querySelector<HTMLElement>("[data-slot=progress-indicator]");
    expect(indicator()?.style.width).toBe("50%");
    rerender(<Upload value={9} min={1} max={5} />);
    expect(indicator()?.style.width).toBe("100%");
  });

  it("marks every part progressing, then complete", () => {
    const { container, rerender } = render(<Upload value={60} />);
    for (const part of container.querySelectorAll("[data-slot^=progress]")) {
      expect(part).toHaveAttribute("data-progressing");
    }
    rerender(<Upload value={100} />);
    for (const part of container.querySelectorAll("[data-slot^=progress]")) {
      expect(part).toHaveAttribute("data-complete");
      expect(part).not.toHaveAttribute("data-progressing");
    }
  });

  it("is indeterminate without a value, with a sweeping fill that holds still for reduced motion", () => {
    const { container } = render(<Upload value={null} />);
    const bar = screen.getByRole("progressbar", { name: "Uploading photos" });
    expect(bar).not.toHaveAttribute("aria-valuenow");
    expect(bar).toHaveAttribute("data-indeterminate");
    const indicator = container.querySelector<HTMLElement>("[data-slot=progress-indicator]");
    expect(indicator).toHaveAttribute("data-indeterminate");
    expect(indicator?.style.width).toBe("");
    expect(indicator).toHaveClass(
      "data-indeterminate:progress-indeterminate",
      "data-indeterminate:motion-reduce:animate-none",
      "data-indeterminate:motion-reduce:w-full",
    );
    expect(container.querySelector("[data-slot=progress-value]")).toHaveClass(
      "data-indeterminate:hidden",
    );
  });

  it("eases the fill with a motion token that reduced motion turns off", () => {
    const { container } = render(<Upload value={20} />);
    expect(container.querySelector("[data-slot=progress-indicator]")).toHaveClass(
      "duration-(--duration-slow)",
      "motion-reduce:transition-none",
    );
  });

  it("sizes the track", () => {
    const { container } = render(
      <>
        <Progress value={10} size="sm" aria-label="Small" />
        <Progress value={10} aria-label="Medium" />
        <Progress value={10} size="lg" aria-label="Large" />
      </>,
    );
    const tracks = container.querySelectorAll("[data-slot=progress-track]");
    expect(tracks[0]).toHaveClass("h-1");
    expect(tracks[1]).toHaveClass("h-1.5");
    expect(tracks[2]).toHaveClass("h-2.5");
  });

  it("reads a value label to screen readers instead of the formatted value", () => {
    render(
      <Progress
        value={3}
        max={12}
        aria-label="Copying files"
        getValueLabel={(value, details) => `${value} of ${details.max} files`}
      />,
    );
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuetext", "3 of 12 files");
  });

  it("merges className on every part", () => {
    const { container } = render(
      <Progress value={50} className="mt-1">
        <ProgressLabel className="mt-2">Export</ProgressLabel>
        <ProgressValue className="mt-3" />
        <ProgressTrack className="mt-4">
          <ProgressIndicator className="mt-5" />
        </ProgressTrack>
      </Progress>,
    );
    const slot = (name: string) => container.querySelector(`[data-slot=${name}]`);
    expect(slot("progress")).toHaveClass("group/progress", "mt-1");
    expect(slot("progress-label")).toHaveClass("font-medium", "mt-2");
    expect(slot("progress-value")).toHaveClass("tabular-nums", "mt-3");
    expect(slot("progress-track")).toHaveClass("bg-input", "mt-4");
    expect(slot("progress-indicator")).toHaveClass("bg-primary", "mt-5");
  });
});
