"use client";

import { Tabs, TabsList, TabsPanel, TabsTab } from "@roop/ui";
import * as React from "react";
import { BareCode } from "@/components/code";
import { CopyButton } from "@/components/copy-button";

// remark-npm lists npm first; roop's own docs lead with pnpm.
const order = ["pnpm", "npm", "yarn", "bun"];
const storageKey = "roop-docs:package-manager";

// The reader's package manager, shared by every install block and kept across visits.
const listeners = new Set<() => void>();
let chosen: string | null = null;

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function readChoice() {
  if (chosen === null) {
    try {
      chosen = localStorage.getItem(storageKey) ?? "";
    } catch {
      chosen = "";
    }
  }
  return chosen;
}

function choose(value: string) {
  chosen = value;
  try {
    localStorage.setItem(storageKey, value);
  } catch {
    // Private windows can refuse storage; the choice still holds for this visit.
  }
  for (const listener of listeners) listener();
}

// The panels' values: every child but the list carries one.
function valuesOf(children: React.ReactNode) {
  return React.Children.toArray(children).flatMap((child) =>
    React.isValidElement<{ value?: unknown }>(child) && typeof child.props.value === "string"
      ? [child.props.value]
      : [],
  );
}

// The tabs remark-npm writes for an `npm` code block, one per package manager.
export function CodeBlockTabs({
  defaultValue,
  children,
}: {
  defaultValue?: string;
  groupId?: string;
  persist?: boolean;
  children: React.ReactNode;
}) {
  const values = valuesOf(children);
  const stored = React.useSyncExternalStore(subscribe, readChoice, () => "");
  const fallback = order.find((value) => values.includes(value)) ?? defaultValue ?? values[0];
  const value = values.includes(stored) ? stored : fallback;

  return (
    <div
      data-copy-scope=""
      className="my-6 overflow-hidden rounded-lg border border-border bg-muted"
    >
      <Tabs value={value} onValueChange={(next: string | null) => next && choose(next)}>
        {children}
      </Tabs>
    </div>
  );
}

export function CodeBlockTabsList({ children }: { children: React.ReactNode }) {
  const sorted = React.Children.toArray(children).sort((a, b) => rank(a) - rank(b));
  return (
    <div className="flex items-center justify-between gap-2 border-b border-border py-1 ps-1 pe-1">
      <TabsList aria-label="Package manager">{sorted}</TabsList>
      <CopyButton />
    </div>
  );
}

function rank(node: React.ReactNode) {
  const value = React.isValidElement<{ value?: string }>(node) ? node.props.value : undefined;
  const index = value ? order.indexOf(value) : -1;
  return index === -1 ? order.length : index;
}

export function CodeBlockTabsTrigger({
  value,
  children,
}: {
  value: string;
  children: React.ReactNode;
}) {
  return <TabsTab value={value}>{children}</TabsTab>;
}

export function CodeBlockTab({ value, children }: { value: string; children: React.ReactNode }) {
  return (
    <TabsPanel value={value}>
      <BareCode>{children}</BareCode>
    </TabsPanel>
  );
}
