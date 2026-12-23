"use client";

import type { PreferenceLike } from "@ui-sdk/core";
import {
  Preferences as PreferencesPrimitive,
  type PreferencesProps,
} from "@ui-sdk/react/preferences";
import * as React from "react";

const COLOR_SCHEME = "data-color-scheme";

// roop's theme, like every shadcn one, turns dark under a `dark` class, not `data-color-scheme`.
// Both the script below and `showScheme` put that class next to the attribute. On <html> they also
// set the CSS `color-scheme`, for scrollbars and native controls. A scope only adds dark: with no
// class it looks like the page around it, so its `color-scheme` is left to inherit too.
function showScheme(scheme: PreferenceLike, element: HTMLElement) {
  const state: { value: string; resolved?: string } = scheme.get();
  const dark = (state.resolved ?? state.value) === "dark";
  element.classList.toggle("dark", dark);
  element.style.colorScheme = dark ? "dark" : scheme.global ? "light" : "";
}

// Runs right after ui-sdk's script, which has just put the saved choice on the attribute, and
// before anything below it paints. `global` picks <html> over the Preferences element.
const schemeScript = (global: boolean) =>
  `(function(g){var e=g?document.documentElement:document.currentScript.parentElement,v=e.getAttribute("${COLOR_SCHEME}"),d=v==="dark"||v==="system"&&matchMedia("(prefers-color-scheme: dark)").matches;e.classList.toggle("dark",d);e.style.colorScheme=d?"dark":g?"light":""})(${global})`;

const noSubscribe = () => () => {};

// Puts people's saved choices on `data-*` attributes, so CSS can style by them from the first
// paint. It has no look of its own: it renders a `display: contents` element around its children,
// and you build the controls from other components. Give it `preferences` made with
// `createPreference` or `createColorScheme`. One made with `global: true` goes on <html>, for the
// whole page, and the rest go on this element, for the content inside it.
//
// On the server it renders inline scripts that apply the saved values before hydration, so put it
// at the top of <body>, add `suppressHydrationWarning` to <html> for global preferences, and pass
// `nonce` if your Content Security Policy needs one.
//
// A color scheme also sets the theme's `dark` class, following the OS on "system". A scoped one
// can make its part dark on a light page, but not light on a dark one, because themes have no
// class for light. Give the scoped part its own `bg-background text-foreground`.
function Preferences({ preferences, nonce, children, className, ref, ...props }: PreferencesProps) {
  const element = React.useRef<HTMLDivElement>(null);
  const pageScheme = preferences.find((item) => item.attribute === COLOR_SCHEME && item.global);
  const scopeScheme = preferences.find((item) => item.attribute === COLOR_SCHEME && !item.global);

  // True on the server and while hydrating, when the script is in the HTML. React doesn't run a
  // script it inserts in the browser, and warns about one.
  const fromServer = React.useSyncExternalStore(
    noSubscribe,
    () => false,
    () => true,
  );

  // React replaces the whole class when `className` changes, so show the scheme again after it.
  React.useLayoutEffect(() => {
    const scope = element.current;
    if (pageScheme) showScheme(pageScheme, document.documentElement);
    if (!scopeScheme || !scope) return;
    showScheme(scopeScheme, scope);
    return () => {
      scope.classList.remove("dark");
      scope.style.colorScheme = "";
    };
  }, [pageScheme, scopeScheme, className]);

  React.useEffect(() => {
    const follow = (scheme: PreferenceLike | undefined, target: HTMLElement | null) => {
      if (!scheme || !target) return;
      const show = () => showScheme(scheme, target);
      const stop = scheme.subscribe(show);
      show();
      return stop;
    };
    const stopPage = follow(pageScheme, document.documentElement);
    const stopScope = follow(scopeScheme, element.current);
    return () => {
      stopPage?.();
      stopScope?.();
    };
  }, [pageScheme, scopeScheme]);

  React.useImperativeHandle(ref, () => element.current as HTMLDivElement, []);

  const script = [pageScheme, scopeScheme]
    .filter((scheme) => scheme !== undefined)
    .map((scheme) => schemeScript(scheme.global))
    .join(";");

  return (
    <PreferencesPrimitive
      preferences={preferences}
      nonce={nonce}
      className={className}
      ref={element}
      {...props}
    >
      {fromServer && script ? (
        // Browsers hide a script's nonce from the DOM, so it never matches while hydrating.
        <script
          nonce={nonce}
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: script }}
        />
      ) : null}
      {children}
    </PreferencesPrimitive>
  );
}

export {
  type ColorScheme,
  type ColorSchemeOptions,
  type ColorSchemeState,
  type ColorSchemeValue,
  type CookieStorageOptions,
  colorSchemeOf,
  createColorScheme,
  createCookieStorage,
  createLocalStorage,
  createPreference,
  createSessionStorage,
  type Preference,
  type PreferenceLike,
  type PreferenceOptions,
  type SystemColorScheme,
  type ValueStorage,
} from "@ui-sdk/core";
export { usePreference } from "@ui-sdk/react/preferences";
export type { PreferencesProps };
export { Preferences };
