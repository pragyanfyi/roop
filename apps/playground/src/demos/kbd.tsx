import { Button, Kbd, KbdGroup } from "@roop/ui";
import type { ReactNode } from "react";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-sm font-medium text-muted-foreground">{title}</h2>
      {children}
    </div>
  );
}

export function KbdDemo() {
  return (
    <section className="flex flex-col gap-6">
      <Section title="keys">
        <div className="flex flex-wrap items-center gap-2">
          <Kbd>Esc</Kbd>
          <Kbd>Tab</Kbd>
          <Kbd>Enter</Kbd>
          <Kbd>⇧</Kbd>
          <Kbd>↑</Kbd>
          <Kbd>↓</Kbd>
        </div>
      </Section>

      <Section title="platform keys">
        <p className="text-sm text-muted-foreground">
          `keys` shows ⌘ on Apple platforms and Ctrl elsewhere.
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <Kbd keys="mod+k" />
          <Kbd keys="mod+shift+p" />
          <Kbd keys="alt+enter" />
        </div>
      </Section>

      <Section title="group">
        <p className="text-sm text-muted-foreground">
          Use{" "}
          <KbdGroup>
            <Kbd>Ctrl</Kbd>
            <span>+</span>
            <Kbd>B</Kbd>
          </KbdGroup>{" "}
          to toggle the sidebar, or{" "}
          <KbdGroup>
            <Kbd>G</Kbd>
            <span>then</span>
            <Kbd>H</Kbd>
          </KbdGroup>{" "}
          to go home.
        </p>
      </Section>

      <Section title="in a button">
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="outline">
            Save
            <Kbd keys="mod+s" />
          </Button>
          <Button variant="outline">
            Search
            <Kbd keys="mod+k" />
          </Button>
        </div>
      </Section>
    </section>
  );
}
