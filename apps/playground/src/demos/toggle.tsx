import {
  Button,
  createToggleController,
  createToggleGroupController,
  Toggle,
  ToggleGroup,
  ToggleIcon,
} from "@roop/ui";
import { type ReactNode, useState } from "react";

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const icons = {
  star: (
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  ),
  bold: <path d="M6 12h9a4 4 0 0 1 0 8H6V4h8a4 4 0 0 1 0 8" />,
  italic: <path d="M19 4h-9M14 20H5M15 4 9 20" />,
  underline: <path d="M6 4v6a6 6 0 0 0 12 0V4M4 20h16" />,
  pin: <path d="M12 17v5M9 10.76V6h6v4.76l2 3.24H7zM8 2h8" />,
  alignStart: <path d="M21 6H3M15 12H3M17 18H3" />,
  alignCenter: <path d="M21 6H3M17 12H7M19 18H5" />,
  alignEnd: <path d="M21 6H3M21 12H9M21 18H7" />,
  grid: <path d="M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z" />,
  list: <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />,
};

const sizes = ["sm", "md", "lg"] as const;

// One controller per mounted toggle, so a button elsewhere can press it.
const starController = createToggleController();
const formattingController = createToggleGroupController();

export function ToggleDemo() {
  const [starred, setStarred] = useState(false);
  const [reason, setReason] = useState("none yet");
  const [formats, setFormats] = useState(["bold"]);
  return (
    <section className="flex max-w-xl flex-col gap-10">
      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">default and outline</h2>
        <div className="flex flex-wrap items-center gap-3">
          <Toggle>Pin</Toggle>
          <Toggle defaultPressed>Pinned</Toggle>
          <Toggle variant="outline">Pin</Toggle>
          <Toggle variant="outline" defaultPressed>
            Pinned
          </Toggle>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">
          sizes, icon only and with label
        </h2>
        {sizes.map((size) => (
          <div key={size} className="flex flex-wrap items-center gap-3">
            <Toggle size={size} aria-label="Star">
              <ToggleIcon>
                <Icon>{icons.star}</Icon>
              </ToggleIcon>
            </Toggle>
            <Toggle size={size} variant="outline" aria-label="Star" defaultPressed>
              <ToggleIcon>
                <Icon>{icons.star}</Icon>
              </ToggleIcon>
            </Toggle>
            <Toggle size={size} variant="outline">
              <ToggleIcon>
                <Icon>{icons.pin}</Icon>
              </ToggleIcon>
              Pin
            </Toggle>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">disabled</h2>
        <div className="flex flex-wrap items-center gap-3">
          <Toggle disabled>Pin</Toggle>
          <Toggle disabled defaultPressed variant="outline">
            Pinned
          </Toggle>
          <Toggle disabled focusableWhenDisabled aria-describedby="pin-hint" variant="outline">
            Pin
          </Toggle>
        </div>
        <p id="pin-hint" className="text-sm text-muted-foreground">
          The last one stays focusable: only owners can pin messages.
        </p>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">group, multiple</h2>
        <ToggleGroup multiple aria-label="Text formatting" defaultValue={["bold"]}>
          <Toggle value="bold" aria-label="Bold">
            <ToggleIcon>
              <Icon>{icons.bold}</Icon>
            </ToggleIcon>
          </Toggle>
          <Toggle value="italic" aria-label="Italic">
            <ToggleIcon>
              <Icon>{icons.italic}</Icon>
            </ToggleIcon>
          </Toggle>
          <Toggle value="underline" aria-label="Underline" disabled>
            <ToggleIcon>
              <Icon>{icons.underline}</Icon>
            </ToggleIcon>
          </Toggle>
        </ToggleGroup>
        <p className="text-sm text-muted-foreground">
          Left and Right move focus without pressing; Underline is disabled but still reachable.
        </p>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">
          group, single and not deselectable
        </h2>
        <ToggleGroup
          variant="outline"
          aria-label="Text alignment"
          defaultValue={["start"]}
          deselectable={false}
        >
          <Toggle value="start" aria-label="Align start">
            <ToggleIcon mirror>
              <Icon>{icons.alignStart}</Icon>
            </ToggleIcon>
          </Toggle>
          <Toggle value="center" aria-label="Align center">
            <ToggleIcon>
              <Icon>{icons.alignCenter}</Icon>
            </ToggleIcon>
          </Toggle>
          <Toggle value="end" aria-label="Align end">
            <ToggleIcon mirror>
              <Icon>{icons.alignEnd}</Icon>
            </ToggleIcon>
          </Toggle>
        </ToggleGroup>
        <ToggleGroup size="sm" variant="outline" aria-label="View" defaultValue={["grid"]}>
          <Toggle value="grid">
            <ToggleIcon>
              <Icon>{icons.grid}</Icon>
            </ToggleIcon>
            Grid
          </Toggle>
          <Toggle value="list">
            <ToggleIcon>
              <Icon>{icons.list}</Icon>
            </ToggleIcon>
            List
          </Toggle>
        </ToggleGroup>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">vertical</h2>
        <ToggleGroup orientation="vertical" aria-label="Tool" defaultValue={["select"]}>
          <Toggle value="select" className="justify-start">
            Select
          </Toggle>
          <Toggle value="draw" className="justify-start">
            Draw
          </Toggle>
          <Toggle value="erase" className="justify-start">
            Erase
          </Toggle>
        </ToggleGroup>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">controlled, with controllers</h2>
        <div className="flex flex-wrap items-center gap-3">
          <Toggle
            aria-label="Star"
            variant="outline"
            pressed={starred}
            controller={starController}
            onPressedChange={(next, details) => {
              setStarred(next);
              setReason(details.reason);
            }}
          >
            <ToggleIcon>
              <Icon>{icons.star}</Icon>
            </ToggleIcon>
          </Toggle>
          <Button variant="ghost" onClick={() => starController.toggle()}>
            Toggle Star
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">
          {starred ? "Starred" : "Not starred"}, last change: {reason}
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <ToggleGroup
            multiple
            aria-label="Formatting"
            value={formats}
            onValueChange={setFormats}
            controller={formattingController}
          >
            <Toggle value="bold">Bold</Toggle>
            <Toggle value="italic">Italic</Toggle>
            <Toggle value="underline">Underline</Toggle>
          </ToggleGroup>
          <Button variant="ghost" onClick={() => formattingController.setValue([])}>
            Clear
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">
          Value: {formats.length > 0 ? formats.join(", ") : "none"}
        </p>
      </div>
    </section>
  );
}
