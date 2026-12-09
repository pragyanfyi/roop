import {
  Button,
  Checkbox,
  createTokenInputController,
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  fromText,
  type Token,
  type TokenCodec,
  type TokenDeletion,
  TokenInput,
  TokenInputEditor,
  TokenInputToken,
  TokenInputTokenRemove,
  type TokenInputValue,
  type TriggerDefinition,
  TriggerMenu,
  toLabel,
  toText,
} from "@roop/ui";
import { type ReactNode, useId, useState } from "react";

// Icons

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

function UserIcon() {
  return (
    <Icon>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </Icon>
  );
}

function FileIcon() {
  return (
    <Icon>
      <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
      <path d="M14 3v6h6" />
    </Icon>
  );
}

function HashIcon() {
  return (
    <Icon>
      <path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18" />
    </Icon>
  );
}

function SlashIcon() {
  return (
    <Icon>
      <path d="m15 4-6 16" />
    </Icon>
  );
}

function SpinnerIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="animate-spin">
      <path
        d="M21 12a9 9 0 1 1-6.2-8.6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function PaperclipIcon() {
  return (
    <Icon>
      <path d="m21 11-8.5 8.5a5.5 5.5 0 0 1-7.8-7.8l8.5-8.5a3.7 3.7 0 0 1 5.2 5.2l-8.5 8.5a1.8 1.8 0 0 1-2.6-2.6L15 6.6" />
    </Icon>
  );
}

function ArrowUpIcon() {
  return (
    <Icon>
      <path d="M12 19V5M5 12l7-7 7 7" />
    </Icon>
  );
}

// Data

const people = [
  { value: "ada", label: "Ada Lovelace" },
  { value: "grace", label: "Grace Hopper" },
  { value: "linus", label: "Linus Torvalds" },
  { value: "margaret", label: "Margaret Hamilton" },
];

const files = ["README.md", "package.json", "src/routes.ts", "docs/design.pdf"];

function person(index: number): Token {
  const { value, label } = people[index % people.length] ?? { value: "ada", label: "Ada" };
  return { type: "mention", value, label };
}

function file(index: number): Token {
  const path = files[index % files.length] ?? "README.md";
  return { type: "file", value: path, label: path.split("/").pop() ?? path };
}

// The next person or file a button adds, cycling through the lists.
let added = 0;
const nextPerson = () => person(added++);
const nextFile = () => file(added++);

// Resolves like an upload or a lookup that takes a moment.
function load(ms = 1200) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

// A chip for each kind of token: an icon, the label, and a remove button. A pending token shows a
// spinner in place of its icon.
function renderToken(token: Token) {
  const icon =
    token.status === "pending" ? (
      <SpinnerIcon />
    ) : token.type === "file" ? (
      <FileIcon />
    ) : token.type === "tag" ? (
      <HashIcon />
    ) : token.type === "skill" ? (
      <SlashIcon />
    ) : (
      <UserIcon />
    );
  return (
    <TokenInputToken>
      {icon}
      <span className="truncate">{token.label}</span>
      <TokenInputTokenRemove />
    </TokenInputToken>
  );
}

const tags = ["launch", "bug", "design", "docs"];

// `@` suggests people and `#` tags. Choosing one inserts it as a token of the trigger's type.
const messageTriggers: TriggerDefinition[] = [
  { char: "@", type: "mention", items: people },
  { char: "#", type: "tag", items: tags },
];

// `@` suggests files, and `/` at the start of a line suggests skills.
const promptTriggers: TriggerDefinition[] = [
  {
    char: "@",
    type: "file",
    items: files.map((path) => ({
      value: path,
      label: path.split("/").pop() ?? path,
      keywords: [path],
    })),
  },
  {
    char: "/",
    type: "skill",
    boundary: "start",
    items: ["summarize", "review", "explain", "test"],
  },
];

const message: TokenInputValue = [
  "Hey ",
  { type: "mention", value: "ada", label: "Ada Lovelace" },
  ", can you and ",
  { type: "mention", value: "grace", label: "Grace Hopper" },
  " review ",
  { type: "file", value: "src/routes.ts", label: "routes.ts" },
  " before ",
  { type: "mention", value: "sam", label: "Sam", status: "unresolved" },
  " ships it? ",
  { type: "tag", value: "launch", label: "launch" },
];

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-sm font-medium text-muted-foreground">{title}</h2>
      {children}
    </div>
  );
}

// Keeps the editor's caret where it is while a button inserts at it.
const keepFocus = (event: React.MouseEvent) => event.preventDefault();

function MentionsDemo() {
  const [sent, setSent] = useState("");
  return (
    <Section title="mentions">
      <TokenInput
        defaultValue={message}
        renderToken={renderToken}
        onSubmit={(value) => setSent(toLabel(value))}
      >
        <TokenInputEditor aria-label="Message" placeholder="Write a message" />
        <TriggerMenu triggers={messageTriggers} />
      </TokenInput>
      <p className="text-sm text-muted-foreground">
        Type @ for people or # for tags. Arrow keys step over a token, Backspace removes it, and
        copy and paste keep it whole. The dashed “Sam” is unresolved. Enter sends, Shift+Enter adds
        a line.
      </p>
      {sent && <output className="text-sm text-muted-foreground">Sent: {sent}</output>}
    </Section>
  );
}

const deletionDraft: TokenInputValue = [
  "Ask ",
  { type: "mention", value: "ada", label: "Ada Lovelace", data: { trigger: "@" } },
  " about ",
  { type: "file", value: "README.md", label: "README.md" },
];

const deletionModes: { mode: TokenDeletion; hint: string }[] = [
  { mode: "whole", hint: "Backspace removes a token in one press." },
  { mode: "select", hint: "The first press selects the token, the second removes it." },
  { mode: "revert", hint: "Backspace turns the token back into its text." },
];

function DeletionDemo() {
  return (
    <Section title="token deletion">
      {deletionModes.map(({ mode, hint }) => (
        <Field key={mode}>
          <FieldLabel>{mode}</FieldLabel>
          <TokenInput defaultValue={deletionDraft} tokenDeletion={mode}>
            <TokenInputEditor className="min-h-10" />
          </TokenInput>
          <FieldDescription>{hint}</FieldDescription>
        </Field>
      ))}
    </Section>
  );
}

// A chat app's format: a mention is `<@id>` and reads back as one.
const chat: TokenCodec = {
  format: (token) => `<@${token.value}>`,
  parse: (text) =>
    text
      .split(/(<@[\w.-]+>)/)
      .map((part) => {
        const id = /^<@([\w.-]+)>$/.exec(part)?.[1];
        if (!id) return part;
        const known = people.find((candidate) => candidate.value === id);
        return { type: "mention", value: id, label: known?.label ?? `@${id}` };
      })
      .filter((part) => part !== ""),
};

const chatDraft = fromText("Ping <@ada> and <@linus> about the launch", chat);

function CodecDemo() {
  const [text, setText] = useState(() => toText(chatDraft, chat));
  return (
    <Section title="custom codec">
      <TokenInput
        defaultValue={chatDraft}
        codec={chat}
        renderToken={renderToken}
        onValueChange={(value) => setText(toText(value, chat))}
      >
        <TokenInputEditor aria-label="Chat message" className="min-h-10" />
      </TokenInput>
      <output className="font-mono text-sm text-muted-foreground">{text}</output>
      <p className="text-sm text-muted-foreground">
        Copying writes this text too, so pasting it here brings the mentions back.
      </p>
    </Section>
  );
}

function FormDemo() {
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [submitted, setSubmitted] = useState<string | null>(null);
  return (
    <Section title="form">
      <form
        className="flex flex-col gap-3"
        onSubmit={(event) => {
          event.preventDefault();
          setSubmitted(String(new FormData(event.currentTarget).get("prompt") ?? ""));
        }}
        onReset={() => setSubmitted(null)}
      >
        <Field disabled={disabled}>
          <FieldLabel>Prompt</FieldLabel>
          <TokenInput
            name="prompt"
            required
            readOnly={readOnly}
            defaultValue={["Summarize ", file(0), " for ", person(2)]}
            renderToken={renderToken}
          >
            <TokenInputEditor placeholder="Required" />
          </TokenInput>
          <FieldDescription>Submits as codec text under the name “prompt”.</FieldDescription>
        </Field>
        <div className="flex gap-4">
          <Field orientation="horizontal">
            <Checkbox
              checked={disabled}
              onCheckedChange={(checked) => setDisabled(checked === true)}
            />
            <FieldLabel>Disabled</FieldLabel>
          </Field>
          <Field orientation="horizontal">
            <Checkbox
              checked={readOnly}
              onCheckedChange={(checked) => setReadOnly(checked === true)}
            />
            <FieldLabel>Read-only</FieldLabel>
          </Field>
        </div>
        <div className="flex gap-2">
          <Button type="submit" size="sm">
            Submit
          </Button>
          <Button type="reset" size="sm" variant="outline">
            Reset
          </Button>
        </div>
      </form>
      {submitted !== null && (
        <output className="font-mono text-sm text-muted-foreground">prompt={submitted}</output>
      )}
    </Section>
  );
}

function ControlledDemo() {
  const [controller] = useState(createTokenInputController);
  const [value, setValue] = useState<TokenInputValue>(["Plan the offsite with ", person(3), " "]);
  const [reason, setReason] = useState("");
  return (
    <Section title="controlled, with undo and redo">
      <TokenInput
        controller={controller}
        value={value}
        onValueChange={(next, details) => {
          setValue(next);
          setReason(
            details.removed.length
              ? `${details.reason}, removed ${details.removed.map((token) => token.label).join(", ")}`
              : details.reason,
          );
        }}
        renderToken={renderToken}
        history={{ limit: 50, groupDelay: 1000 }}
      >
        <TokenInputEditor aria-label="Plan" className="min-h-10" />
      </TokenInput>
      <div className="flex flex-wrap gap-2">
        <Button
          size="sm"
          variant="outline"
          onMouseDown={keepFocus}
          onClick={() => controller.insert(nextPerson())}
        >
          Add person
        </Button>
        <Button
          size="sm"
          variant="outline"
          disabled={!controller.canUndo()}
          onClick={() => controller.undo()}
        >
          Undo
        </Button>
        <Button
          size="sm"
          variant="outline"
          disabled={!controller.canRedo()}
          onClick={() => controller.redo()}
        >
          Redo
        </Button>
      </div>
      <output className="text-sm text-muted-foreground">
        {toLabel(value) || "Empty"}
        {reason && ` (${reason})`}
      </output>
    </Section>
  );
}

function ControllerDemo() {
  const [controller] = useState(createTokenInputController);
  const first = () =>
    controller.getValue().find((segment): segment is Token => typeof segment !== "string");
  return (
    <Section title="controller">
      <TokenInput
        controller={controller}
        defaultValue={["Compare ", file(2), " with "]}
        renderToken={renderToken}
      >
        <TokenInputEditor aria-label="Request" className="min-h-10" />
      </TokenInput>
      <div className="flex flex-wrap gap-2">
        <Button
          size="sm"
          variant="outline"
          onMouseDown={keepFocus}
          onClick={() => controller.insert(nextFile(), { at: "end", resolve: load() })}
        >
          Attach file
        </Button>
        <Button
          size="sm"
          variant="outline"
          onMouseDown={keepFocus}
          onClick={() => {
            const token = first();
            if (token?.id) controller.updateToken(token.id, { label: token.value });
          }}
        >
          Show path
        </Button>
        <Button
          size="sm"
          variant="outline"
          onMouseDown={keepFocus}
          onClick={() => {
            const token = first();
            if (token?.id) controller.removeToken(token.id);
          }}
        >
          Remove first
        </Button>
        <Button size="sm" variant="outline" onClick={() => controller.clear()}>
          Clear
        </Button>
      </div>
      <p className="text-sm text-muted-foreground">
        An attached file is pending until it loads, then resolves.
      </p>
    </Section>
  );
}

function MultilineDemo() {
  const [sent, setSent] = useState("");
  return (
    <Section title="multiline, Mod+Enter submits">
      <TokenInput
        submitShortcut="mod+enter"
        renderToken={renderToken}
        defaultValue={["Notes for ", person(1), ":\n- check the logs\n- "]}
        onSubmit={(value) => setSent(toLabel(value))}
      >
        <TokenInputEditor
          aria-label="Notes"
          placeholder="Enter adds a line, Cmd/Ctrl+Enter submits"
          className="max-h-40"
        />
      </TokenInput>
      {sent && (
        <output className="text-sm whitespace-pre-wrap text-muted-foreground">{sent}</output>
      )}
    </Section>
  );
}

function ComposerDemo() {
  const [prompt] = useState(createTokenInputController);
  const [sending, setSending] = useState(false);
  const [log, setLog] = useState<string[]>([]);
  const send = async () => {
    if (sending || !prompt.getLabel().trim()) return;
    if (prompt.getValue().some((segment) => typeof segment !== "string" && segment.status)) return;
    setSending(true);
    const text = prompt.getText();
    await load(600);
    setLog((entries) => [...entries, text]);
    prompt.clear();
    setSending(false);
    prompt.focus();
  };
  return (
    <Section title="prompt composer">
      <TokenInput controller={prompt} renderToken={renderToken} onSubmit={send}>
        <TokenInputEditor
          aria-label="Prompt"
          placeholder="Ask anything. @ for files, / for skills"
          className="max-h-48"
        />
        <TriggerMenu triggers={promptTriggers} />
      </TokenInput>
      <div className="flex items-center justify-between">
        <Button
          size="sm"
          variant="ghost"
          onMouseDown={keepFocus}
          onClick={() => prompt.insert(nextFile(), { resolve: load() })}
        >
          <PaperclipIcon />
          Attach
        </Button>
        <Button
          size="icon"
          aria-label={sending ? "Sending" : "Send"}
          disabled={sending}
          onClick={send}
        >
          {sending ? <SpinnerIcon /> : <ArrowUpIcon />}
        </Button>
      </div>
      {log.map((entry, index) => (
        <output key={index} className="font-mono text-sm text-muted-foreground">
          {entry}
        </output>
      ))}
    </Section>
  );
}

function FieldDemo() {
  return (
    <Section title="in a field">
      <Field>
        <FieldLabel>Reviewers</FieldLabel>
        <TokenInput defaultValue={[person(0), " ", person(1), " "]} renderToken={renderToken}>
          <TokenInputEditor placeholder="Add reviewers" className="min-h-10" />
        </TokenInput>
        <FieldDescription>They get a notification when you publish.</FieldDescription>
      </Field>
      <Field invalid>
        <FieldLabel>Summary</FieldLabel>
        <TokenInput defaultValue={["Fixes ", { type: "tag", value: "bug", label: "bug" }]}>
          <TokenInputEditor className="min-h-10" />
        </TokenInput>
        <FieldError>Say what changed, not just the label.</FieldError>
      </Field>
      <Field disabled>
        <FieldLabel>Locked</FieldLabel>
        <TokenInput defaultValue={["Owned by ", person(2)]} renderToken={renderToken}>
          <TokenInputEditor className="min-h-10" />
        </TokenInput>
      </Field>
      <TokenInput disabled>
        <TokenInputEditor aria-label="Disabled" placeholder="Disabled" className="min-h-10" />
      </TokenInput>
    </Section>
  );
}

export function TokenInputDemo() {
  return (
    <section className="flex max-w-md flex-col gap-10">
      <MentionsDemo />
      <ComposerDemo />
      <DeletionDemo />
      <CodecDemo />
      <ControllerDemo />
      <ControlledDemo />
      <MultilineDemo />
      <FormDemo />
      <FieldDemo />
    </section>
  );
}
