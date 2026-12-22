import { act, render, screen } from "@testing-library/react";
import { settle } from "@ui-sdk/core/testing";
import { describe, expect, it } from "vitest";
import { getMeterStatus, Meter, MeterIndicator, MeterLabel, MeterTrack, MeterValue } from "./meter";

function Storage(props: React.ComponentProps<typeof Meter>) {
  return (
    <Meter {...props}>
      <MeterLabel>Storage used</MeterLabel>
      <MeterValue />
      <MeterTrack>
        <MeterIndicator />
      </MeterTrack>
    </Meter>
  );
}

// ui-sdk's `checkPattern` has no meter pattern, so these check the role and its values.
describe("Meter", () => {
  it("is a meter named by its label that reads its value", async () => {
    render(<Storage value={68} />);
    await act(settle);
    const meter = screen.getByRole("meter", { name: "Storage used" });
    expect(meter).toHaveAttribute("aria-valuenow", "68");
    expect(meter).toHaveAttribute("aria-valuemin", "0");
    expect(meter).toHaveAttribute("aria-valuemax", "100");
    expect(meter).toHaveAttribute("aria-valuetext", "68%");
  });

  it("draws the track and indicator without children", () => {
    const { container } = render(<Meter value={25} aria-label="Battery" />);
    const slot = (name: string) => container.querySelectorAll(`[data-slot=${name}]`);
    expect(slot("meter")).toHaveLength(1);
    expect(slot("meter-track")).toHaveLength(1);
    expect(slot("meter-indicator")).toHaveLength(1);
    expect(slot("meter")[0]).toHaveClass("group/meter");
    expect(slot("meter-track")[0]).toHaveClass("bg-input", "h-1.5");
    expect(slot("meter-indicator")[0]).toHaveClass("bg-primary");
  });

  it("shows the formatted value, hidden from screen readers", async () => {
    const { container } = render(
      <Storage value={120} max={250} format={{ style: "unit", unit: "gigabyte" }} locale="en-US" />,
    );
    await act(settle);
    const value = container.querySelector("[data-slot=meter-value]");
    expect(value).toHaveTextContent("120 GB");
    expect(value).toHaveAttribute("aria-hidden", "true");
    expect(screen.getByRole("meter")).toHaveAttribute("aria-valuetext", "120 GB");
  });

  it("fills the indicator as far as the value, within min and max", () => {
    const { container, rerender } = render(<Storage value={575} min={300} max={850} />);
    const indicator = () => container.querySelector<HTMLElement>("[data-slot=meter-indicator]");
    expect(indicator()?.style.width).toBe("50%");
    rerender(<Storage value={900} min={300} max={850} />);
    expect(indicator()?.style.width).toBe("100%");
    expect(screen.getByRole("meter")).toHaveAttribute("aria-valuenow", "850");
  });

  it("is optimum without low, high or optimum", () => {
    render(<Meter value={95} aria-label="Battery" />);
    expect(screen.getByRole("meter")).toHaveAttribute("data-status", "optimum");
  });

  it("works out its status from low, high and optimum like a native meter", () => {
    // Lower is better: the optimum is in the low region.
    const lowIsGood = { low: 60, high: 80, optimum: 0 };
    const { rerender } = render(<Meter value={40} aria-label="Disk" {...lowIsGood} />);
    const meter = screen.getByRole("meter");
    expect(meter).toHaveAttribute("data-status", "optimum");
    rerender(<Meter value={70} aria-label="Disk" {...lowIsGood} />);
    expect(meter).toHaveAttribute("data-status", "suboptimum");
    rerender(<Meter value={90} aria-label="Disk" {...lowIsGood} />);
    expect(meter).toHaveAttribute("data-status", "critical");

    // Higher is better: the optimum is in the high region.
    const highIsGood = { low: 20, high: 50, optimum: 100 };
    rerender(<Meter value={80} aria-label="Disk" {...highIsGood} />);
    expect(meter).toHaveAttribute("data-status", "optimum");
    rerender(<Meter value={30} aria-label="Disk" {...highIsGood} />);
    expect(meter).toHaveAttribute("data-status", "suboptimum");
    rerender(<Meter value={10} aria-label="Disk" {...highIsGood} />);
    expect(meter).toHaveAttribute("data-status", "critical");

    // The middle is best: either end is one region away.
    const middleIsGood = { low: 20, high: 80, optimum: 50 };
    rerender(<Meter value={10} aria-label="Disk" {...middleIsGood} />);
    expect(meter).toHaveAttribute("data-status", "suboptimum");
    rerender(<Meter value={90} aria-label="Disk" {...middleIsGood} />);
    expect(meter).toHaveAttribute("data-status", "suboptimum");
  });

  it("clamps low and high to the range", () => {
    expect(getMeterStatus({ value: 5, low: -10, high: 200, optimum: 50 })).toBe("optimum");
    expect(getMeterStatus({ value: 95, low: 90, high: 10, optimum: 0 })).toBe("critical");
    expect(getMeterStatus({ value: 30, min: 20, max: 40 })).toBe("optimum");
  });

  it("colors the indicator by status with theme tokens", () => {
    const { container } = render(<Meter value={95} aria-label="Disk" high={80} optimum={0} />);
    expect(container.querySelector("[data-slot=meter-indicator]")).toHaveClass(
      "bg-primary",
      "group-data-[status=suboptimum]/meter:bg-destructive/60",
      "group-data-[status=critical]/meter:bg-destructive",
    );
  });

  it("eases the fill with a motion token that reduced motion turns off", () => {
    const { container } = render(<Meter value={20} aria-label="Disk" />);
    expect(container.querySelector("[data-slot=meter-indicator]")).toHaveClass(
      "duration-(--duration-slow)",
      "motion-reduce:transition-none",
    );
  });

  it("sizes the track", () => {
    const { container } = render(
      <>
        <Meter value={10} size="sm" aria-label="Small" />
        <Meter value={10} aria-label="Medium" />
        <Meter value={10} size="lg" aria-label="Large" />
      </>,
    );
    const tracks = container.querySelectorAll("[data-slot=meter-track]");
    expect(tracks[0]).toHaveClass("h-1");
    expect(tracks[1]).toHaveClass("h-1.5");
    expect(tracks[2]).toHaveClass("h-2.5");
  });

  it("reads a value label to screen readers instead of the formatted value", () => {
    render(
      <Meter
        value={750}
        max={1000}
        aria-label="API requests"
        getValueLabel={(value, details) => `${value} of ${details.max} requests`}
      />,
    );
    expect(screen.getByRole("meter")).toHaveAttribute("aria-valuetext", "750 of 1000 requests");
  });

  it("merges className on every part", () => {
    const { container } = render(
      <Meter value={50} className="mt-1">
        <MeterLabel className="mt-2">Battery</MeterLabel>
        <MeterValue className="mt-3" />
        <MeterTrack className="mt-4">
          <MeterIndicator className="mt-5" />
        </MeterTrack>
      </Meter>,
    );
    const slot = (name: string) => container.querySelector(`[data-slot=${name}]`);
    expect(slot("meter")).toHaveClass("group/meter", "mt-1");
    expect(slot("meter-label")).toHaveClass("font-medium", "mt-2");
    expect(slot("meter-value")).toHaveClass("tabular-nums", "mt-3");
    expect(slot("meter-track")).toHaveClass("bg-input", "mt-4");
    expect(slot("meter-indicator")).toHaveClass("bg-primary", "mt-5");
  });
});
