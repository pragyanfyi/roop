import { act, fireEvent, render, screen } from "@testing-library/react";
import { settle } from "@ui-sdk/core/testing";
import { describe, expect, it, vi } from "vitest";
import { Field, FieldDescription, FieldError, FieldLabel } from "./field";
import {
  createTokenInputController,
  type Token,
  TokenInput,
  TokenInputEditor,
  type TokenInputProps,
  TokenInputToken,
  TokenInputTokenRemove,
  type TokenInputValue,
  toText,
} from "./token-input";
import { createTriggerMenuController, TriggerMenu } from "./trigger-menu";

const ada: Token = { type: "mention", value: "ada", label: "Ada", id: "ada" };
const readme: Token = { type: "file", value: "README.md", label: "README.md", id: "readme" };

function Message(props: Partial<TokenInputProps>) {
  return (
    <TokenInput defaultValue={["Ask ", ada, " about ", readme]} {...props}>
      <TokenInputEditor aria-label="Message" placeholder="Write a message" />
    </TokenInput>
  );
}

function withRemove(token: Token) {
  return (
    <TokenInputToken>
      {token.label}
      <TokenInputTokenRemove data-testid={`remove-${token.id}`} />
    </TokenInputToken>
  );
}

const chips = () => Array.from(document.querySelectorAll('[data-slot="token-input-token"]'));

describe("TokenInput", () => {
  it("renders a multiline textbox that looks like Textarea", async () => {
    render(<Message />);
    await act(settle);
    const editor = screen.getByRole("textbox", { name: "Message" });
    expect(editor).toHaveAttribute("aria-multiline", "true");
    expect(editor).toHaveAttribute("contenteditable", "true");
    expect(editor).toHaveClass(
      "min-h-16",
      "rounded-lg",
      "border-input",
      "px-3",
      "py-2",
      "text-base",
    );
  });

  it("shows its placeholder while empty", async () => {
    render(
      <TokenInput>
        <TokenInputEditor aria-label="Message" placeholder="Write a message" />
      </TokenInput>,
    );
    await act(settle);
    const editor = screen.getByRole("textbox");
    expect(editor).toHaveAttribute("aria-placeholder", "Write a message");
    expect(editor).toHaveAttribute("data-empty");
    expect(editor).toHaveClass("token-input-placeholder");
  });

  it("renders each token as a chip with its label by default", async () => {
    render(<Message />);
    await act(settle);
    expect(chips().map((chip) => chip.textContent)).toEqual(["Ada", "README.md"]);
    expect(chips()[0]).toHaveAttribute("data-token-type", "mention");
    expect(chips()[0]).toHaveClass("inline-flex", "h-5", "rounded-sm", "bg-secondary");
  });

  it("marks pending and unresolved tokens", async () => {
    render(
      <Message
        defaultValue={[{ ...ada, status: "unresolved" }, " ", { ...readme, status: "pending" }]}
      />,
    );
    await act(settle);
    const [mention, file] = chips();
    expect(mention).toHaveAttribute("data-unresolved");
    expect(mention).toHaveClass("data-unresolved:border-dashed");
    expect(file).toHaveAttribute("data-pending");
    expect(file).toHaveClass("data-pending:animate-pulse");
  });

  it("renders tokens through renderToken, and the remove button removes one", async () => {
    const onValueChange = vi.fn();
    render(<Message renderToken={withRemove} onValueChange={onValueChange} />);
    await act(settle);
    const remove = screen.getByTestId("remove-ada");
    expect(remove).toHaveAttribute("aria-hidden", "true");
    expect(remove.querySelector("svg")).toBeInTheDocument();
    fireEvent.click(remove);
    await act(settle);
    expect(onValueChange).toHaveBeenCalledTimes(1);
    const [value, details] = onValueChange.mock.calls[0] as [TokenInputValue, { reason: string }];
    expect(details.reason).toBe("remove-press");
    expect(value).toEqual(["Ask  about ", expect.objectContaining({ id: "readme" })]);
    expect(chips().map((chip) => chip.textContent)).toEqual(["README.md"]);
  });

  it("is edited from a controller", async () => {
    const controller = createTokenInputController();
    let resolve = () => {};
    const loaded = new Promise<void>((done) => {
      resolve = done;
    });
    render(<Message controller={controller} defaultValue={["Read "]} />);
    await act(settle);

    act(() => {
      controller.insert(readme, { at: "end", resolve: loaded });
    });
    await act(settle);
    expect(chips()[0]).toHaveAttribute("data-pending");

    await act(async () => {
      resolve();
      await loaded;
    });
    await act(settle);
    expect(chips()[0]).not.toHaveAttribute("data-pending");

    act(() => {
      controller.updateToken("readme", { label: "docs/README.md" });
    });
    await act(settle);
    expect(chips()[0]).toHaveTextContent("docs/README.md");

    act(() => {
      controller.removeToken("readme");
    });
    await act(settle);
    expect(chips()).toHaveLength(0);

    act(() => {
      controller.undo();
    });
    await act(settle);
    expect(chips()).toHaveLength(1);

    act(() => {
      controller.clear();
    });
    await act(settle);
    expect(controller.getValue()).toEqual([]);
    expect(screen.getByRole("textbox")).toHaveAttribute("data-empty");
  });

  it("submits its codec text under its name", async () => {
    render(
      <form aria-label="Prompt form">
        <Message name="prompt" />
      </form>,
    );
    await act(settle);
    const form = screen.getByRole("form") as HTMLFormElement;
    expect(new FormData(form).get("prompt")).toBe(toText(["Ask ", ada, " about ", readme]));
  });

  it("passes other children through, for a Trigger Menu", async () => {
    render(
      <TokenInput>
        <TokenInputEditor aria-label="Message" />
        <div data-testid="menu" />
      </TokenInput>,
    );
    await act(settle);
    expect(screen.getByTestId("menu")).toBeInTheDocument();
  });

  it("inserts the suggestion a Trigger Menu inside it chooses as a token", async () => {
    const menu = createTriggerMenuController();
    const people = [
      { value: "ada", label: "Ada Lovelace" },
      { value: "grace", label: "Grace Hopper" },
    ];
    const onValueChange = vi.fn();
    render(
      <TokenInput defaultValue={["Ask "]} onValueChange={onValueChange}>
        <TokenInputEditor aria-label="Message" />
        <TriggerMenu controller={menu} triggers={[{ char: "@", type: "mention", items: people }]} />
      </TokenInput>,
    );
    await act(settle);

    act(() => {
      screen.getByRole("textbox", { name: "Message" }).focus();
      void menu.open({ trigger: "@" });
    });
    await act(settle);
    const list = screen.getByRole("listbox");
    expect(list).toHaveTextContent("Ada Lovelace");
    expect(list).toHaveTextContent("Grace Hopper");

    fireEvent.click(screen.getByRole("option", { name: "Grace Hopper" }));
    await act(settle);
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    expect(chips()).toHaveLength(1);
    expect(chips()[0]).toHaveTextContent("Grace Hopper");
    const [value] = onValueChange.mock.lastCall ?? [];
    expect(value).toContainEqual(
      expect.objectContaining({ type: "mention", value: "grace", label: "Grace Hopper" }),
    );
  });

  it("joins a Field", async () => {
    render(
      <Field invalid>
        <FieldLabel>Reviewers</FieldLabel>
        <TokenInput defaultValue={[ada]}>
          <TokenInputEditor />
        </TokenInput>
        <FieldDescription>Who should look.</FieldDescription>
        <FieldError>Add someone.</FieldError>
      </Field>,
    );
    await act(settle);
    const editor = screen.getByRole("textbox", { name: "Reviewers" });
    expect(editor).toHaveAttribute("aria-invalid", "true");
    expect(editor).toHaveAccessibleDescription(expect.stringContaining("Who should look."));
  });

  it("is disabled by a Field", async () => {
    render(
      <Field disabled>
        <FieldLabel>Reviewers</FieldLabel>
        <TokenInput defaultValue={[ada]} renderToken={withRemove}>
          <TokenInputEditor />
        </TokenInput>
      </Field>,
    );
    await act(settle);
    const editor = screen.getByRole("textbox", { name: "Reviewers" });
    expect(editor).toHaveAttribute("contenteditable", "false");
    expect(editor).toHaveAttribute("data-disabled");
    expect(screen.getByTestId("remove-ada")).toHaveAttribute("data-disabled");
  });
});
