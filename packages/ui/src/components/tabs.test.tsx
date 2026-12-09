import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { checkPattern, settle } from "@ui-sdk/core/testing";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import {
  createTabsController,
  Tabs,
  TabsList,
  type TabsListProps,
  TabsPanel,
  type TabsProps,
  TabsTab,
  TabsTabIcon,
} from "./tabs";

function Settings({
  variant,
  ...props
}: Omit<TabsProps, "children"> & Pick<TabsListProps, "variant">) {
  return (
    <Tabs defaultValue="account" {...props}>
      <TabsList aria-label="Settings" variant={variant}>
        <TabsTab value="account">Account</TabsTab>
        <TabsTab value="password">Password</TabsTab>
        <TabsTab value="billing" disabled>
          Billing
        </TabsTab>
      </TabsList>
      <TabsPanel value="account">Manage your profile.</TabsPanel>
      <TabsPanel value="password">Choose a new password.</TabsPanel>
      <TabsPanel value="billing">Update your card.</TabsPanel>
    </Tabs>
  );
}

function indicator() {
  return screen.getByRole("tablist").querySelector("[data-slot=tabs-indicator]");
}

describe("Tabs", () => {
  it("follows the tabs pattern", async () => {
    const { container } = render(<Settings />);
    await act(settle);
    await checkPattern(container, "tabs");
  });

  it("follows the tabs pattern when vertical", async () => {
    const { container } = render(<Settings orientation="vertical" />);
    await act(settle);
    expect(screen.getByRole("tablist")).toHaveAttribute("aria-orientation", "vertical");
    await checkPattern(container, "tabs");
  });

  it("shows the panel of the selected tab, named by that tab", async () => {
    render(<Settings />);
    await act(settle);
    const account = screen.getByRole("tab", { name: "Account" });
    expect(account).toHaveAttribute("aria-selected", "true");
    expect(account).toHaveAttribute("data-selected");
    expect(screen.getByRole("tabpanel")).toHaveAccessibleName("Account");
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Manage your profile.");
    expect(screen.queryByText("Choose a new password.")).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole("tab", { name: "Password" }));
    await act(settle);
    expect(screen.getByRole("tab", { name: "Password" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Choose a new password.");
    expect(screen.queryByText("Manage your profile.")).not.toBeInTheDocument();
  });

  it("draws a muted track with a raised pill by default", async () => {
    render(<Settings />);
    await act(settle);
    const list = screen.getByRole("tablist");
    expect(list).toHaveAttribute("data-variant", "default");
    expect(list).toHaveClass("bg-muted", "rounded-lg", "relative");
    expect(indicator()).toHaveClass("bg-background", "shadow-xs", "duration-(--duration-normal)");
    expect(indicator()).toHaveAttribute("role", "presentation");
    expect(screen.getByRole("tab", { name: "Account" })).toHaveClass(
      "text-muted-foreground",
      "data-selected:text-foreground",
    );
  });

  it("draws an underline with the line variant", async () => {
    render(<Settings variant="line" />);
    await act(settle);
    const list = screen.getByRole("tablist");
    expect(list).toHaveAttribute("data-variant", "line");
    expect(list).not.toHaveClass("bg-muted");
    expect(list).toHaveClass("data-[orientation=horizontal]:border-b");
    expect(indicator()).toHaveClass("bg-foreground", "data-[orientation=horizontal]:h-0.5");
    expect(screen.getByRole("tab", { name: "Account" })).toHaveClass(
      "data-[orientation=horizontal]:px-2",
    );
  });

  it("lays out the list beside the panels when vertical", async () => {
    render(<Settings orientation="vertical" />);
    await act(settle);
    const list = screen.getByRole("tablist");
    expect(list).toHaveAttribute("data-orientation", "vertical");
    expect(list.parentElement).toHaveAttribute("data-orientation", "vertical");
    expect(list.parentElement).toHaveClass("data-[orientation=horizontal]:flex-col");
    expect(indicator()).toHaveAttribute("data-orientation", "vertical");
  });

  it("moves with the arrow keys, skipping the selection of a disabled tab", async () => {
    render(<Settings />);
    await act(settle);
    await userEvent.tab();
    expect(screen.getByRole("tab", { name: "Account" })).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    await act(settle);
    expect(screen.getByRole("tab", { name: "Password" })).toHaveFocus();
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Choose a new password.");

    const billing = screen.getByRole("tab", { name: "Billing" });
    expect(billing).toHaveAttribute("data-disabled");
    await userEvent.click(billing);
    await act(settle);
    expect(billing).toHaveAttribute("aria-selected", "false");
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Choose a new password.");
  });

  it("only moves focus with manual activation, until Enter selects", async () => {
    render(<Settings activation="manual" />);
    await act(settle);
    await userEvent.tab();
    await userEvent.keyboard("{ArrowRight}");
    await act(settle);
    const password = screen.getByRole("tab", { name: "Password" });
    expect(password).toHaveFocus();
    expect(password).toHaveAttribute("aria-selected", "false");
    await userEvent.keyboard("{Enter}");
    await act(settle);
    expect(password).toHaveAttribute("aria-selected", "true");
  });

  it("is controlled with value and onValueChange, which hears the reason", async () => {
    const onValueChange = vi.fn();
    function Controlled() {
      const [value, setValue] = useState<string | null>("account");
      return (
        <Settings
          value={value}
          onValueChange={(next, details) => {
            onValueChange(next, details.reason);
            setValue(next);
          }}
        />
      );
    }
    render(<Controlled />);
    await act(settle);
    await userEvent.click(screen.getByRole("tab", { name: "Password" }));
    await act(settle);
    expect(onValueChange).toHaveBeenLastCalledWith("password", "item-press");
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Choose a new password.");
  });

  it("selects a tab from a controller", async () => {
    const controller = createTabsController();
    render(<Settings controller={controller} />);
    await act(settle);
    act(() => {
      controller.select("password");
    });
    await act(settle);
    expect(screen.getByRole("tab", { name: "Password" })).toHaveAttribute("aria-selected", "true");
  });

  it("keeps a keepMounted panel's content while another tab is selected", async () => {
    render(
      <Tabs defaultValue="reply">
        <TabsList aria-label="Compose">
          <TabsTab value="reply">Reply</TabsTab>
          <TabsTab value="format">Formatting</TabsTab>
        </TabsList>
        <TabsPanel value="reply" keepMounted>
          <input aria-label="Message" />
        </TabsPanel>
        <TabsPanel value="format">Bold, italic.</TabsPanel>
      </Tabs>,
    );
    await act(settle);
    await userEvent.type(screen.getByRole("textbox", { name: "Message" }), "Hello");
    await userEvent.click(screen.getByRole("tab", { name: "Formatting" }));
    await act(settle);
    await userEvent.click(screen.getByRole("tab", { name: "Reply" }));
    await act(settle);
    expect(screen.getByRole("textbox", { name: "Message" })).toHaveValue("Hello");
  });

  it("keeps a tab icon out of the tab's name", async () => {
    render(
      <Tabs defaultValue="inbox">
        <TabsList aria-label="Mail">
          <TabsTab value="inbox">
            <TabsTabIcon>
              <svg viewBox="0 0 24 24" />
            </TabsTabIcon>
            Inbox
          </TabsTab>
          <TabsTab value="sent">Sent</TabsTab>
        </TabsList>
        <TabsPanel value="inbox">3 unread.</TabsPanel>
        <TabsPanel value="sent">Nothing sent.</TabsPanel>
      </Tabs>,
    );
    await act(settle);
    const inbox = screen.getByRole("tab", { name: "Inbox" });
    expect(inbox).toHaveAttribute("data-has-icon");
    expect(inbox.querySelector("[data-slot=tabs-tab-icon]")).toHaveAttribute("aria-hidden", "true");
  });
});
