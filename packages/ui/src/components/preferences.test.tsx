import { act, render, screen } from "@testing-library/react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  colorSchemeOf,
  createColorScheme,
  createCookieStorage,
  createLocalStorage,
  createPreference,
  createSessionStorage,
  type PreferenceLike,
  Preferences,
  usePreference,
} from "./preferences";

const html = document.documentElement;

// jsdom has no matchMedia. This one answers `prefers-color-scheme: dark` and can change its mind.
const system = {
  dark: false,
  listeners: new Set<() => void>(),
  set(dark: boolean) {
    system.dark = dark;
    for (const listener of [...system.listeners]) listener();
  },
};

beforeEach(() => {
  system.dark = false;
  window.matchMedia = ((media: string) => ({
    media,
    get matches() {
      return system.dark;
    },
    addEventListener: (_: string, listener: () => void) => system.listeners.add(listener),
    removeEventListener: (_: string, listener: () => void) => system.listeners.delete(listener),
  })) as unknown as typeof window.matchMedia;
});

afterEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  document.cookie = "align=; max-age=0; path=/";
  // ui-sdk's inline script reads each saved value once per page load. Every test is a new page.
  delete (window as { __uiSdkStorage?: unknown }).__uiSdkStorage;
  for (const { name } of [...html.attributes]) html.removeAttribute(name);
  document.body.replaceChildren();
});

const createDensity = (options?: { global?: boolean; onValueChange?: () => void }) =>
  createPreference({
    values: ["comfortable", "compact"],
    defaultValue: "comfortable",
    attribute: "data-density",
    storage: createLocalStorage("density"),
    ...options,
  });

const wrapper = () => document.querySelector("[data-slot=preferences]") as HTMLElement;

function Value({
  preference,
}: {
  preference: Parameters<typeof usePreference<{ value: string }>>[0];
}) {
  return <output>{usePreference(preference).value}</output>;
}

// Puts server HTML in the page the way a page load does, so its inline scripts run.
function load(markup: string) {
  const container = document.createElement("div");
  document.body.append(container);
  container.append(document.createRange().createContextualFragment(markup));
  return container;
}

describe("Preferences", () => {
  it("shows a scoped preference on its own element, which adds no box", () => {
    const density = createDensity();
    render(<Preferences preferences={[density]}>content</Preferences>);
    expect(wrapper()).toHaveAttribute("data-density", "comfortable");
    expect(wrapper()).toHaveStyle({ display: "contents" });
    expect(html).not.toHaveAttribute("data-density");

    act(() => void density.set("compact"));
    expect(wrapper()).toHaveAttribute("data-density", "compact");
  });

  it("shows a global preference on <html>", () => {
    const density = createDensity({ global: true });
    render(<Preferences preferences={[density]} />);
    act(() => void density.set("compact"));
    expect(html).toHaveAttribute("data-density", "compact");
    expect(wrapper()).not.toHaveAttribute("data-density");
  });

  it("passes props and the ref to its element", () => {
    const ref = { current: null as HTMLDivElement | null };
    render(<Preferences preferences={[]} ref={ref} id="prefs" className="contents" />);
    expect(ref.current).toBe(wrapper());
    expect(wrapper()).toHaveAttribute("id", "prefs");
    expect(wrapper()).toHaveClass("contents");
  });

  it("saves a choice, and reads it back on the next visit", () => {
    createDensity().set("compact");
    expect(localStorage.getItem("density")).toBe("compact");

    const nextVisit = createDensity();
    render(
      <Preferences preferences={[nextVisit]}>
        <Value preference={nextVisit} />
      </Preferences>,
    );
    expect(wrapper()).toHaveAttribute("data-density", "compact");
    expect(screen.getByRole("status")).toHaveTextContent("compact");
  });

  it("ignores a saved value that isn't allowed", () => {
    localStorage.setItem("density", "huge");
    render(<Preferences preferences={[createDensity()]} />);
    expect(wrapper()).toHaveAttribute("data-density", "comfortable");
  });

  it("follows a change from another tab", () => {
    const density = createDensity();
    render(
      <Preferences preferences={[density]}>
        <Value preference={density} />
      </Preferences>,
    );
    act(() => {
      localStorage.setItem("density", "compact");
      window.dispatchEvent(
        new StorageEvent("storage", {
          key: "density",
          newValue: "compact",
          storageArea: localStorage,
        }),
      );
    });
    expect(wrapper()).toHaveAttribute("data-density", "compact");
    expect(screen.getByRole("status")).toHaveTextContent("compact");
  });

  it("saves in session storage and cookies too", () => {
    const options = { values: ["start", "end"], defaultValue: "start" } as const;
    createPreference({
      ...options,
      attribute: "data-size",
      storage: createSessionStorage("size"),
    }).set("end");
    createPreference({
      ...options,
      attribute: "data-align",
      storage: createCookieStorage("align"),
    }).set("end");
    expect(sessionStorage.getItem("size")).toBe("end");
    expect(document.cookie).toContain("align=end");
  });
});

describe("usePreference", () => {
  it("updates every reader, inside or outside Preferences", () => {
    const density = createDensity();
    render(
      <>
        <Preferences preferences={[density]}>
          <Value preference={density} />
        </Preferences>
        <Value preference={density} />
      </>,
    );
    act(() => void density.set("compact"));
    for (const reader of screen.getAllByRole("status")) expect(reader).toHaveTextContent("compact");
  });

  it("keeps the value when onValueChange cancels", () => {
    const onValueChange = vi.fn((_: string, details: { cancel: () => void }) => details.cancel());
    const density = createPreference({
      values: ["comfortable", "compact"],
      defaultValue: "comfortable",
      attribute: "data-density",
      storage: createLocalStorage("density"),
      onValueChange,
    });
    render(<Value preference={density} />);
    act(() => void density.set("compact", { reason: "press" }));
    expect(onValueChange).toHaveBeenCalledWith(
      "compact",
      expect.objectContaining({ reason: "press" }),
    );
    expect(screen.getByRole("status")).toHaveTextContent("comfortable");
    expect(localStorage.getItem("density")).toBeNull();
  });
});

describe("color scheme", () => {
  it("sets the theme's dark class on <html>, and removes it", () => {
    const scheme = createColorScheme({ global: true });
    render(<Preferences preferences={[scheme]} />);
    expect(html).not.toHaveClass("dark");

    act(() => void scheme.set("dark"));
    expect(html).toHaveClass("dark");
    expect(html).toHaveAttribute("data-color-scheme", "dark");
    expect(html.style.colorScheme).toBe("dark");

    act(() => void scheme.set("light"));
    expect(html).not.toHaveClass("dark");
    expect(html.style.colorScheme).toBe("light");
  });

  it("follows the OS on system, and stops on an explicit choice", () => {
    const scheme = createColorScheme({ global: true });
    render(<Preferences preferences={[scheme]} />);
    act(() => system.set(true));
    expect(html).toHaveClass("dark");
    expect(html).toHaveAttribute("data-color-scheme", "system");

    act(() => void scheme.set("light"));
    act(() => system.set(false));
    act(() => system.set(true));
    expect(html).not.toHaveClass("dark");
  });

  it("keeps other classes on <html>", () => {
    html.className = "font-sans";
    const scheme = createColorScheme({ global: true, defaultValue: "dark" });
    render(<Preferences preferences={[scheme]} />);
    expect(html).toHaveClass("font-sans", "dark");
  });

  it("scopes dark to its own element, and lets it inherit otherwise", () => {
    const scheme = createColorScheme({ defaultValue: "dark" });
    const { rerender } = render(<Preferences preferences={[scheme]} className="font-sans" />);
    expect(wrapper()).toHaveClass("font-sans", "dark");
    expect(html).not.toHaveClass("dark");

    // React rewrites the class. The scheme has to survive it.
    rerender(<Preferences preferences={[scheme]} className="font-mono" />);
    expect(wrapper()).toHaveClass("font-mono", "dark");

    act(() => void scheme.set("light"));
    expect(wrapper()).not.toHaveClass("dark");
    expect(wrapper().style.colorScheme).toBe("");

    act(() => void scheme.set("dark"));
    rerender(<Preferences preferences={[]} className="font-mono" />);
    expect(wrapper()).not.toHaveClass("dark");
  });

  it("leaves the class alone without a color scheme", () => {
    html.className = "dark";
    render(<Preferences preferences={[createDensity({ global: true })]} />);
    expect(html).toHaveClass("dark");
    expect(html.style.colorScheme).toBe("");
  });

  it("reads the browser's preference from a request header", () => {
    expect(colorSchemeOf('"dark"')).toBe("dark");
    expect(colorSchemeOf(null)).toBe("unknown");
  });
});

describe("server rendering", () => {
  const app = (preferences: PreferenceLike[], nonce?: string) => (
    <Preferences preferences={preferences} nonce={nonce}>
      <p>content</p>
    </Preferences>
  );

  it("applies saved values before hydration", () => {
    localStorage.setItem("density", "compact");
    localStorage.setItem("page", "dark");
    localStorage.setItem("panel", "dark");
    const markup = renderToString(
      app([
        createDensity(),
        createColorScheme({ global: true, storage: createLocalStorage("page") }),
        createColorScheme({ storage: createLocalStorage("panel") }),
      ]),
    );
    expect(markup).toContain('data-density="comfortable"');

    load(markup);
    expect(wrapper()).toHaveAttribute("data-density", "compact");
    expect(wrapper()).toHaveClass("dark");
    expect(html).toHaveClass("dark");
    expect(html.style.colorScheme).toBe("dark");
  });

  it("resolves system in the script", () => {
    system.dark = true;
    load(renderToString(app([createColorScheme({ global: true })])));
    expect(html).toHaveAttribute("data-color-scheme", "system");
    expect(html).toHaveClass("dark");
  });

  it("puts the nonce on every script", () => {
    const container = document.createElement("div");
    container.innerHTML = renderToString(app([createColorScheme({ global: true })], "abc123"));
    const scripts = [...container.querySelectorAll("script")];
    expect(scripts).toHaveLength(2);
    for (const script of scripts) expect(script).toHaveAttribute("nonce", "abc123");
  });

  it("only adds its own script for a color scheme", () => {
    expect(renderToString(app([createDensity()])).match(/<script/g)).toHaveLength(1);
  });

  it("hydrates without a mismatch, then drops the scripts and shows the saved value", async () => {
    localStorage.setItem("density", "compact");
    localStorage.setItem("panel", "dark");
    const make = () => {
      const density = createDensity();
      const scheme = createColorScheme({ storage: createLocalStorage("panel") });
      return (
        <Preferences preferences={[density, scheme]} nonce="abc123">
          <Value preference={density} />
        </Preferences>
      );
    };
    const container = load(renderToString(make()));
    expect(container.querySelector("output")).toHaveTextContent("comfortable");

    const onRecoverableError = vi.fn();
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    const root = await act(async () => hydrateRoot(container, make(), { onRecoverableError }));
    expect(onRecoverableError).not.toHaveBeenCalled();
    expect(error).not.toHaveBeenCalled();
    error.mockRestore();

    expect(container.querySelectorAll("script")).toHaveLength(0);
    expect(container.querySelector("output")).toHaveTextContent("compact");
    expect(wrapper()).toHaveAttribute("data-density", "compact");
    expect(wrapper()).toHaveClass("dark");
    act(() => root.unmount());
  });

  it("renders no script in the browser only", () => {
    render(app([createColorScheme({ global: true })]));
    expect(document.querySelector("script")).toBeNull();
  });
});
