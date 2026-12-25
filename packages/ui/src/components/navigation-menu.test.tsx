import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { checkPattern, settle } from "@ui-sdk/core/testing";
import { describe, expect, it, vi } from "vitest";
import {
  createNavigationMenuController,
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuLinkDescription,
  NavigationMenuLinkIcon,
  NavigationMenuList,
  type NavigationMenuProps,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "./navigation-menu";

function App(props: Omit<NavigationMenuProps, "children">) {
  return (
    <NavigationMenu aria-label="Main" {...props}>
      <NavigationMenuList>
        <NavigationMenuItem value="getting-started">
          <NavigationMenuTrigger>Getting started</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul>
              <li>
                <NavigationMenuLink href="#introduction" current>
                  Introduction
                  <NavigationMenuLinkDescription>Where to begin.</NavigationMenuLinkDescription>
                </NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink href="#installation">Installation</NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem value="components">
          <NavigationMenuTrigger>Components</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul>
              <li>
                <NavigationMenuLink href="#button">
                  <NavigationMenuLinkIcon>
                    <svg aria-hidden="true" />
                  </NavigationMenuLinkIcon>
                  Button
                </NavigationMenuLink>
              </li>
              <li>
                <NavigationMenu orientation="vertical">
                  <NavigationMenuList>
                    <NavigationMenuItem value="overlays">
                      <NavigationMenuTrigger>Overlays</NavigationMenuTrigger>
                      <NavigationMenuContent>
                        <NavigationMenuLink href="#dialog">Dialog</NavigationMenuLink>
                      </NavigationMenuContent>
                    </NavigationMenuItem>
                  </NavigationMenuList>
                </NavigationMenu>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem value="pricing">
          <NavigationMenuTrigger disabled>Pricing</NavigationMenuTrigger>
          <NavigationMenuContent>Plans</NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#docs">Docs</NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
      <NavigationMenuIndicator />
      <NavigationMenuViewport />
    </NavigationMenu>
  );
}

const trigger = (name: string) => screen.getByRole("button", { name });
const viewport = () => document.querySelector("[data-slot=navigation-menu-viewport]");

describe("NavigationMenu", () => {
  it("is a named navigation landmark whose triggers follow the disclosure pattern", async () => {
    render(<App />);
    const nav = screen.getByRole("navigation", { name: "Main" });
    expect(nav).toHaveAttribute("data-slot", "navigation-menu");
    await checkPattern(nav, "disclosure");
  });

  it("draws flat, content-wide triggers and top-level links with a chevron on each trigger", () => {
    render(<App />);
    const gettingStarted = trigger("Getting started");
    expect(gettingStarted).toHaveClass("inline-flex", "w-max", "h-9", "rounded-md", "text-sm");
    expect(gettingStarted).not.toHaveClass("w-full");
    expect(
      gettingStarted.querySelector("[data-slot=navigation-menu-trigger-icon]"),
    ).toHaveAttribute("aria-hidden", "true");
    const docs = screen.getByRole("link", { name: "Docs" });
    expect(docs).toHaveClass("not-in-data-[slot=navigation-menu-content]:w-max");
  });

  it("opens a trigger's panel in the viewport on click, and closes it on a second click", async () => {
    render(<App />);
    const gettingStarted = trigger("Getting started");
    await userEvent.click(gettingStarted);
    await act(settle);
    expect(gettingStarted).toHaveAttribute("aria-expanded", "true");
    expect(gettingStarted).toHaveAttribute("data-open");
    const link = screen.getByRole("link", { name: /Introduction/ });
    expect(viewport()).toContainElement(link);
    expect(viewport()).toHaveClass("bg-popover", "border", "rounded-xl", "shadow-edge-md");
    await userEvent.click(gettingStarted);
    await act(settle);
    expect(gettingStarted).toHaveAttribute("aria-expanded", "false");
  });

  it("opens on hover after its delay", async () => {
    render(<App delay={0} />);
    await userEvent.hover(trigger("Components"));
    await act(settle);
    expect(trigger("Components")).toHaveAttribute("aria-expanded", "true");
  });

  it("stays shut on hover with openOnHover off", async () => {
    render(<App openOnHover={false} />);
    await userEvent.hover(trigger("Components"));
    await act(settle);
    expect(trigger("Components")).toHaveAttribute("aria-expanded", "false");
  });

  // Moving focus into a panel needs layout, which jsdom lacks; the playground covers it.
  it("moves between items with the arrows, opens a panel with Down, and Escape closes it", async () => {
    render(<App />);
    trigger("Getting started").focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(trigger("Components")).toHaveFocus();
    await userEvent.keyboard("{End}");
    expect(screen.getByRole("link", { name: "Docs" })).toHaveFocus();
    await userEvent.keyboard("{Home}{ArrowDown}");
    await act(settle);
    expect(trigger("Getting started")).toHaveAttribute("aria-expanded", "true");
    trigger("Getting started").focus();
    await userEvent.keyboard("{Escape}");
    await act(settle);
    expect(trigger("Getting started")).toHaveAttribute("aria-expanded", "false");
    expect(trigger("Getting started")).toHaveFocus();
  });

  it("marks the current link, its description and links with icons", async () => {
    render(<App defaultValue="getting-started" />);
    await act(settle);
    const introduction = screen.getByRole("link", { name: /Introduction/ });
    expect(introduction).toHaveAttribute("aria-current", "page");
    expect(introduction).toHaveClass("data-current:bg-accent/50");
    expect(screen.getByText("Where to begin.")).toHaveAttribute(
      "data-slot",
      "navigation-menu-link-description",
    );
  });

  it("marks links with an icon", async () => {
    render(<App defaultValue="components" />);
    await act(settle);
    expect(screen.getByRole("link", { name: "Button" })).toHaveAttribute("data-has-icon");
  });

  it("closes after a link in a panel is pressed", async () => {
    const onValueChange = vi.fn();
    render(<App defaultValue="getting-started" onValueChange={onValueChange} />);
    await act(settle);
    await userEvent.click(screen.getByRole("link", { name: "Installation" }));
    await act(settle);
    expect(onValueChange).toHaveBeenLastCalledWith(
      null,
      expect.objectContaining({ reason: "link-press" }),
    );
    expect(trigger("Getting started")).toHaveAttribute("aria-expanded", "false");
  });

  it("doesn't open a disabled trigger", async () => {
    render(<App />);
    await userEvent.click(trigger("Pricing"));
    await act(settle);
    expect(trigger("Pricing")).toHaveAttribute("data-disabled");
    expect(trigger("Pricing")).not.toHaveAttribute("aria-expanded", "true");
  });

  it("opens a nested menu's panel as its own popup, with no second landmark", async () => {
    render(<App defaultValue="components" />);
    await act(settle);
    expect(screen.getAllByRole("navigation")).toHaveLength(1);
    const overlays = trigger("Overlays");
    await userEvent.click(overlays);
    await act(settle);
    expect(overlays).toHaveAttribute("aria-expanded", "true");
    const dialog = screen.getByRole("link", { name: "Dialog" });
    const panel = dialog.closest("[data-slot=navigation-menu-content]");
    expect(panel).toHaveAttribute("popover");
    expect(panel).toHaveClass("[&[popover]]:bg-popover");
  });

  it("stacks a vertical menu and moves between its items with Up and Down", async () => {
    render(<App orientation="vertical" />);
    const nav = screen.getByRole("navigation");
    expect(nav).toHaveAttribute("data-orientation", "vertical");
    expect(nav).toHaveClass("data-[orientation=vertical]:flex-col");
    trigger("Getting started").focus();
    await userEvent.keyboard("{ArrowDown}");
    expect(trigger("Components")).toHaveFocus();
  });

  it("shows the indicator while a panel is open", async () => {
    render(<App />);
    const indicator = document.querySelector("[data-slot=navigation-menu-indicator]");
    expect(indicator).toHaveAttribute("aria-hidden", "true");
    await userEvent.click(trigger("Components"));
    await act(settle);
    expect(indicator).toHaveAttribute("data-visible");
  });

  it("opens and closes from a controller", async () => {
    const controller = createNavigationMenuController();
    render(<App controller={controller} />);
    act(() => {
      controller.setValue("components");
    });
    await act(settle);
    expect(trigger("Components")).toHaveAttribute("aria-expanded", "true");
    act(() => {
      controller.close();
    });
    await act(settle);
    expect(trigger("Components")).toHaveAttribute("aria-expanded", "false");
  });
});
