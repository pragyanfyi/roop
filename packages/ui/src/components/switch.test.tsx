import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { checkPattern } from "@ui-sdk/core/testing";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { Field, FieldDescription, FieldError, FieldLabel, FieldLegend, FieldSet } from "./field";
import { Label } from "./label";
import { Switch } from "./switch";

describe("Switch", () => {
  it("follows the switch pattern", async () => {
    render(<Switch aria-label="Wi-Fi" />);
    await checkPattern(screen.getByRole("switch", { name: "Wi-Fi" }), "switch");
  });

  it("toggles when clicked", async () => {
    const onCheckedChange = vi.fn();
    render(<Switch aria-label="Wi-Fi" onCheckedChange={onCheckedChange} />);
    const control = screen.getByRole("switch", { name: "Wi-Fi" });
    expect(control).toHaveAttribute("aria-checked", "false");
    await userEvent.click(control);
    expect(control).toHaveAttribute("aria-checked", "true");
    expect(control).toHaveAttribute("data-checked");
    expect(onCheckedChange).toHaveBeenLastCalledWith(
      true,
      expect.objectContaining({ reason: "press" }),
    );
    await userEvent.click(control);
    expect(control).toHaveAttribute("aria-checked", "false");
  });

  it("toggles with Space", async () => {
    render(<Switch aria-label="Wi-Fi" />);
    const control = screen.getByRole("switch", { name: "Wi-Fi" });
    await userEvent.tab();
    expect(control).toHaveFocus();
    await userEvent.keyboard(" ");
    expect(control).toHaveAttribute("aria-checked", "true");
    await userEvent.keyboard(" ");
    expect(control).toHaveAttribute("aria-checked", "false");
  });

  it("starts from defaultChecked when uncontrolled", async () => {
    render(<Switch aria-label="Wi-Fi" defaultChecked />);
    const control = screen.getByRole("switch", { name: "Wi-Fi" });
    expect(control).toHaveAttribute("aria-checked", "true");
    await userEvent.click(control);
    expect(control).toHaveAttribute("aria-checked", "false");
  });

  it("follows checked when controlled", async () => {
    function Controlled() {
      const [checked, setChecked] = useState(false);
      return (
        <>
          <Switch aria-label="Wi-Fi" checked={checked} onCheckedChange={setChecked} />
          <output>{checked ? "on" : "off"}</output>
        </>
      );
    }
    render(<Controlled />);
    await userEvent.click(screen.getByRole("switch", { name: "Wi-Fi" }));
    expect(screen.getByRole("status")).toHaveTextContent("on");
  });

  it("keeps a controlled value the parent doesn't update", async () => {
    render(<Switch aria-label="Wi-Fi" checked={false} onCheckedChange={() => {}} />);
    const control = screen.getByRole("switch", { name: "Wi-Fi" });
    await userEvent.click(control);
    expect(control).toHaveAttribute("aria-checked", "false");
  });

  it("slides its thumb to the end while checked", async () => {
    render(<Switch aria-label="Wi-Fi" />);
    const control = screen.getByRole("switch", { name: "Wi-Fi" });
    const thumb = control.querySelector("[data-slot=switch-thumb]");
    expect(thumb).toHaveClass("translate-x-0", "data-checked:translate-x-4");
    expect(thumb).not.toHaveAttribute("data-checked");
    await userEvent.click(control);
    expect(thumb).toHaveAttribute("data-checked");
  });

  it("comes in two sizes, md by default", () => {
    const { rerender } = render(<Switch aria-label="Wi-Fi" />);
    const control = screen.getByRole("switch", { name: "Wi-Fi" });
    expect(control).toHaveAttribute("data-size", "md");
    expect(control).toHaveClass("data-[size=md]:w-9");
    rerender(<Switch aria-label="Wi-Fi" size="sm" />);
    expect(control).toHaveAttribute("data-size", "sm");
    expect(control).toHaveClass("data-[size=sm]:w-7");
  });

  it("can't be toggled or focused when disabled", async () => {
    render(<Switch aria-label="Wi-Fi" disabled />);
    const control = screen.getByRole("switch", { name: "Wi-Fi" });
    await userEvent.click(control);
    expect(control).toHaveAttribute("aria-checked", "false");
    await userEvent.tab();
    expect(control).not.toHaveFocus();
    expect(control).toHaveAttribute("data-disabled");
    expect(control).toHaveClass("data-disabled:opacity-50");
  });

  it("submits its value under its name while checked", async () => {
    let data: FormData | undefined;
    render(
      <form
        onSubmit={(event) => {
          event.preventDefault();
          data = new FormData(event.currentTarget);
        }}
      >
        <Switch aria-label="Wi-Fi" name="wifi" value="enabled" />
        <button type="submit">Send</button>
      </form>,
    );
    const send = screen.getByRole("button", { name: "Send" });
    await userEvent.click(send);
    expect(data?.has("wifi")).toBe(false);
    await userEvent.click(screen.getByRole("switch", { name: "Wi-Fi" }));
    await userEvent.click(send);
    expect(data?.get("wifi")).toBe("enabled");
  });

  it("merges className", () => {
    render(<Switch aria-label="Wi-Fi" className="mt-1" />);
    expect(screen.getByRole("switch", { name: "Wi-Fi" })).toHaveClass("bg-input", "mt-1");
  });

  describe("with a Label", () => {
    it("is named and toggled by a Label pointing at it", async () => {
      render(
        <div>
          <Switch id="wifi" />
          <Label htmlFor="wifi">Wi-Fi</Label>
        </div>,
      );
      const control = screen.getByRole("switch", { name: "Wi-Fi" });
      await userEvent.click(screen.getByText("Wi-Fi"));
      expect(control).toHaveAttribute("aria-checked", "true");
      await userEvent.click(screen.getByText("Wi-Fi"));
      expect(control).toHaveAttribute("aria-checked", "false");
    });

    it("is named and toggled by a Label wrapping it", async () => {
      render(
        <Label>
          Airplane mode
          <Switch />
        </Label>,
      );
      const control = screen.getByRole("switch", { name: "Airplane mode" });
      await userEvent.click(screen.getByText("Airplane mode"));
      expect(control).toHaveAttribute("aria-checked", "true");
    });
  });

  describe("in a Field", () => {
    it("is labelled and described by it, and toggled by its label", async () => {
      render(
        <Field orientation="horizontal">
          <Switch />
          <FieldLabel>Wi-Fi</FieldLabel>
          <FieldDescription>Join known networks automatically.</FieldDescription>
        </Field>,
      );
      const control = screen.getByRole("switch", { name: "Wi-Fi" });
      expect(control).toHaveAccessibleDescription("Join known networks automatically.");
      expect(control).not.toHaveAttribute("aria-invalid");
      await userEvent.click(screen.getByText("Wi-Fi"));
      expect(control).toHaveAttribute("aria-checked", "true");
    });

    it("works with its label first, as a settings row", async () => {
      render(
        <Field orientation="horizontal">
          <FieldLabel>Notifications</FieldLabel>
          <Switch />
          <FieldDescription>Alerts on this device.</FieldDescription>
        </Field>,
      );
      const control = screen.getByRole("switch", { name: "Notifications" });
      expect(control).toHaveAccessibleDescription("Alerts on this device.");
      await userEvent.click(screen.getByText("Notifications"));
      expect(control).toHaveAttribute("aria-checked", "true");
    });

    it("works in a vertical field", () => {
      render(
        <Field>
          <FieldLabel>Wi-Fi</FieldLabel>
          <Switch />
          <FieldDescription>Join known networks automatically.</FieldDescription>
        </Field>,
      );
      expect(screen.getByRole("switch", { name: "Wi-Fi" })).toHaveAccessibleDescription(
        "Join known networks automatically.",
      );
    });

    it("is marked invalid with its field", () => {
      render(
        <Field invalid orientation="horizontal">
          <Switch />
          <FieldLabel>Accept terms</FieldLabel>
          <FieldError>You must accept the terms.</FieldError>
        </Field>,
      );
      const control = screen.getByRole("switch", { name: "Accept terms" });
      expect(control).toHaveAttribute("aria-invalid", "true");
      expect(control).toHaveClass("aria-invalid:border-destructive");
      expect(control).toHaveAccessibleDescription("You must accept the terms.");
    });

    it("is disabled with its field", async () => {
      render(
        <Field disabled orientation="horizontal">
          <Switch />
          <FieldLabel>Wi-Fi</FieldLabel>
        </Field>,
      );
      const control = screen.getByRole("switch", { name: "Wi-Fi" });
      expect(control).toHaveAttribute("data-disabled");
      await userEvent.click(control);
      expect(control).toHaveAttribute("aria-checked", "false");
    });

    it("is disabled with its field set", async () => {
      render(
        <FieldSet disabled>
          <FieldLegend variant="label">Connectivity</FieldLegend>
          <Field orientation="horizontal">
            <Switch />
            <FieldLabel>Wi-Fi</FieldLabel>
          </Field>
        </FieldSet>,
      );
      const control = screen.getByRole("switch", { name: "Wi-Fi" });
      expect(control).toHaveAttribute("data-disabled");
      await userEvent.click(control);
      expect(control).toHaveAttribute("aria-checked", "false");
    });

    it("submits under the field's name", async () => {
      let data: FormData | undefined;
      render(
        <form
          onSubmit={(event) => {
            event.preventDefault();
            data = new FormData(event.currentTarget);
          }}
        >
          <Field name="wifi" orientation="horizontal">
            <Switch defaultChecked />
            <FieldLabel>Wi-Fi</FieldLabel>
          </Field>
          <button type="submit">Send</button>
        </form>,
      );
      await userEvent.click(screen.getByRole("button", { name: "Send" }));
      expect(data?.get("wifi")).toBe("on");
    });
  });
});
