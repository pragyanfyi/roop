import { act, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { settle } from "@ui-sdk/core/testing";
import { describe, expect, it, vi } from "vitest";
import { Field, FieldError, FieldLabel } from "./field";
import {
  createFileInputController,
  FileInput,
  FileInputDropzone,
  FileInputDropzoneIcon,
  FileInputItem,
  FileInputItemName,
  FileInputList,
  type FileInputProps,
  FileInputTrigger,
  FileInputValue,
} from "./file-input";

const file = (name: string, type = "text/plain", size = 10) =>
  new File(["x".repeat(size)], name, { type });

function Upload(props: FileInputProps) {
  return (
    <FileInput multiple {...props}>
      <FileInputDropzone data-testid="zone">
        <FileInputDropzoneIcon />
        <FileInputTrigger>Browse files</FileInputTrigger>
      </FileInputDropzone>
      <FileInputList aria-label="Files" />
    </FileInput>
  );
}

function hiddenInput(container: HTMLElement) {
  const input = container.querySelector<HTMLInputElement>("input[type=file]");
  if (!input) throw new Error("No file input");
  return input;
}

async function choose(container: HTMLElement, files: File[]) {
  // Like the picker: it sets the native input's files and fires change.
  const input = hiddenInput(container);
  Object.defineProperty(input, "files", { value: files, configurable: true });
  fireEvent.change(input);
  await act(settle);
}

function dataTransfer(files: File[]) {
  return {
    files,
    types: ["Files"],
    items: files.map((entry) => ({ kind: "file", type: entry.type, getAsFile: () => entry })),
    dropEffect: "none",
  };
}

const names = () =>
  within(screen.getByRole("list", { name: "Files" }))
    .getAllByRole("listitem")
    .map((item) => item.textContent);

describe("FileInput", () => {
  it("draws the trigger as an outline Button that opens the picker", async () => {
    const { container } = render(<Upload />);
    const trigger = screen.getByRole("button", { name: "Browse files" });
    expect(trigger).toHaveClass("border-input", "rounded-lg", "h-9", "focus-visible:border-ring");
    const click = vi.spyOn(hiddenInput(container), "click").mockImplementation(() => {});
    await userEvent.click(trigger);
    expect(click).toHaveBeenCalled();
  });

  it("draws a dashed drop zone, with the hidden input out of reach", () => {
    const { container } = render(<Upload />);
    expect(screen.getByTestId("zone")).toHaveClass("border-dashed", "rounded-xl", "border-input");
    expect(hiddenInput(container)).toHaveAttribute("tabindex", "-1");
    expect(hiddenInput(container)).toHaveAttribute("aria-hidden", "true");
  });

  it("lists the chosen files with a preview, their size and a remove button", async () => {
    const { container } = render(<Upload />);
    expect(container.querySelector("[data-slot=file-input-list]")).toHaveClass("empty:hidden");
    await choose(container, [file("notes.txt", "text/plain", 1536)]);
    const item = screen.getByRole("listitem");
    expect(item).toHaveClass("rounded-lg", "border", "bg-card", "focus-visible:ring-ring/50");
    expect(within(item).getByText("notes.txt")).toHaveClass("truncate");
    expect(within(item).getByText("1.5 kB")).toBeInTheDocument();
    expect(item.querySelector("[data-slot=file-input-item-preview]")).toHaveClass("bg-muted");
    const remove = within(item).getByRole("button", { name: "Remove notes.txt" });
    expect(remove).toHaveAttribute("tabindex", "-1");
    await userEvent.click(remove);
    await act(settle);
    expect(screen.queryByRole("listitem")).toBeNull();
  });

  it("moves through the list with arrow keys, Home and End, and removes with Delete", async () => {
    const { container } = render(<Upload />);
    await choose(container, [file("a.txt"), file("b.txt"), file("c.txt")]);
    const items = screen.getAllByRole("listitem");
    expect(items.map((item) => item.getAttribute("tabindex"))).toEqual(["0", "-1", "-1"]);
    act(() => items[0]?.focus());
    await userEvent.keyboard("{ArrowDown}");
    expect(items[1]).toHaveFocus();
    await userEvent.keyboard("{End}");
    expect(items[2]).toHaveFocus();
    await userEvent.keyboard("{Home}");
    expect(items[0]).toHaveFocus();
    await userEvent.keyboard("{Delete}");
    await act(settle);
    expect(names()).toEqual(["b.txt10 bytes", "c.txt10 bytes"]);
  });

  it("rejects files that fail accept, size, count and validate, and reports why", async () => {
    const onReject = vi.fn();
    const { container } = render(
      <Upload
        accept={["image/*", ".pdf"]}
        maxSize={100}
        maxFiles={2}
        validate={(candidate) => (candidate.name === "dup.png" ? "duplicate" : null)}
        onReject={onReject}
      />,
    );
    await choose(container, [
      file("photo.png", "image/png"),
      file("notes.txt"),
      file("big.pdf", "application/pdf", 500),
      file("dup.png", "image/png"),
      file("scan.pdf", "application/pdf"),
      file("extra.png", "image/png"),
    ]);
    expect(names()).toEqual(["photo.png10 bytes", "scan.pdf10 bytes"]);
    const rejected = onReject.mock.calls[0]?.[0] as { file: File; reasons: string[] }[];
    expect(rejected.map(({ file: { name }, reasons }) => [name, reasons])).toEqual([
      ["notes.txt", ["file-type"]],
      ["big.pdf", ["file-too-large"]],
      ["dup.png", ["duplicate"]],
      ["extra.png", ["too-many-files"]],
    ]);
  });

  it("takes dropped files, and shows whether a drag will be accepted", async () => {
    render(<Upload accept="image/*" />);
    const zone = screen.getByTestId("zone");
    fireEvent.dragEnter(zone, { dataTransfer: dataTransfer([file("a.png", "image/png")]) });
    await act(settle);
    expect(zone).toHaveAttribute("data-dragging");
    expect(zone).toHaveAttribute("data-drag-accept");
    expect(zone).toHaveClass("data-drag-accept:border-primary");
    fireEvent.dragLeave(zone, { dataTransfer: dataTransfer([]) });
    fireEvent.dragEnter(zone, { dataTransfer: dataTransfer([file("a.txt")]) });
    await act(settle);
    expect(zone).toHaveAttribute("data-drag-reject");
    expect(zone).toHaveClass("data-drag-reject:border-destructive");
    fireEvent.drop(zone, { dataTransfer: dataTransfer([file("photo.png", "image/png")]) });
    await act(settle);
    expect(zone).not.toHaveAttribute("data-dragging");
    expect(names()).toEqual(["photo.png10 bytes"]);
  });

  it("lays files out as tiles in a grid list and as chips in an inline one", () => {
    const files = [file("a.png", "image/png"), file("b.txt")];
    render(
      <>
        <FileInput multiple defaultValue={files}>
          <FileInputList aria-label="Tiles" variant="grid" />
        </FileInput>
        <FileInput multiple defaultValue={files}>
          <FileInputDropzone variant="composer" data-testid="composer">
            <FileInputList aria-label="Chips" variant="inline" />
            <textarea aria-label="Message" />
          </FileInputDropzone>
        </FileInput>
      </>,
    );
    const tiles = screen.getByRole("list", { name: "Tiles" });
    expect(tiles).toHaveClass("grid", "grid-cols-3");
    const tile = within(tiles).getAllByRole("listitem")[0] as HTMLElement;
    expect(tile).toHaveClass("flex-col");
    expect(within(tile).queryByText("10 bytes")).toBeNull();
    expect(within(tile).getByRole("button", { name: "Remove a.png" })).toHaveClass("absolute");
    const chips = screen.getByRole("list", { name: "Chips" });
    expect(chips).toHaveClass("flex-row", "flex-wrap");
    expect(within(chips).getAllByRole("listitem")[0]).toHaveClass("max-w-48");
    const composer = screen.getByTestId("composer");
    expect(composer).toHaveClass("items-stretch", "has-[textarea:focus-visible]:ring-ring/50");
    expect(composer).not.toHaveClass("border-dashed");
  });

  it("makes a page-wide drop zone an overlay that shows only while dragging", () => {
    render(
      <FileInput>
        <FileInputDropzone target="document" data-testid="overlay">
          Drop to attach
        </FileInputDropzone>
      </FileInput>,
    );
    const overlay = screen.getByTestId("overlay");
    expect(overlay).toHaveAttribute("data-target", "document");
    expect(overlay).toHaveClass("fixed", "inset-0", "invisible", "data-dragging:visible");
    expect(overlay).not.toHaveClass("border-dashed");
  });

  it("shows the chosen file name, or a placeholder, beside an upload button", async () => {
    const { container } = render(
      <FileInput>
        <FileInputTrigger>Upload resume</FileInputTrigger>
        <FileInputValue data-testid="value" />
      </FileInput>,
    );
    const value = screen.getByTestId("value");
    expect(value).toHaveTextContent("No file chosen");
    expect(value).toHaveAttribute("data-placeholder");
    await choose(container, [file("resume.pdf", "application/pdf")]);
    expect(value).toHaveTextContent("resume.pdf");
    expect(value).not.toHaveAttribute("data-placeholder");
  });

  it("is controlled with value and onValueChange", async () => {
    const onValueChange = vi.fn();
    const initial = [file("kept.txt")];
    const { container } = render(<Upload value={initial} onValueChange={onValueChange} />);
    expect(names()).toEqual(["kept.txt10 bytes"]);
    await choose(container, [file("new.txt")]);
    expect(onValueChange.mock.calls[0]?.[0].map((entry: File) => entry.name)).toEqual([
      "kept.txt",
      "new.txt",
    ]);
    expect(names()).toEqual(["kept.txt10 bytes"]);
  });

  it("adds and clears files from a controller, and connects a trigger outside it", async () => {
    const controller = createFileInputController();
    render(
      <>
        <FileInputTrigger controller={controller}>Attach</FileInputTrigger>
        <FileInput multiple controller={controller}>
          <FileInputList aria-label="Files">
            <FileInputItem>
              <FileInputItemName />
            </FileInputItem>
          </FileInputList>
        </FileInput>
      </>,
    );
    act(() => {
      controller.addFiles([file("a.txt"), file("b.txt")]);
    });
    await act(settle);
    expect(names()).toEqual(["a.txt", "b.txt"]);
    expect(screen.getByRole("button", { name: "Attach" })).toHaveClass("border-input");
    act(() => {
      controller.clear();
    });
    await act(settle);
    expect(screen.queryAllByRole("listitem")).toHaveLength(0);
  });

  it("submits its files under name", async () => {
    const { container } = render(
      <form>
        <FileInput name="attachments" multiple>
          <FileInputTrigger>Attach</FileInputTrigger>
        </FileInput>
      </form>,
    );
    expect(hiddenInput(container)).toHaveAttribute("name", "attachments");
  });

  it("joins a Field: the label names the trigger and the field's error marks it", async () => {
    render(
      <Field invalid>
        <FieldLabel>Proof of address</FieldLabel>
        <FileInput>
          <FileInputDropzone data-testid="zone">
            <FileInputTrigger>Choose a file</FileInputTrigger>
          </FileInputDropzone>
        </FileInput>
        <FieldError>Add a scan to continue.</FieldError>
      </Field>,
    );
    const trigger = screen.getByRole("button", { name: /Proof of address/ });
    expect(trigger).toHaveAttribute("aria-invalid", "true");
    expect(trigger).toHaveClass("aria-invalid:border-destructive");
    expect(trigger).toHaveAccessibleDescription("Add a scan to continue.");
    expect(screen.getByTestId("zone")).toHaveClass(
      "has-[button[aria-invalid=true]]:border-destructive",
    );
  });

  it("disables the trigger, the items and drops", async () => {
    render(<Upload disabled defaultValue={[file("a.txt")]} />);
    expect(screen.getByRole("button", { name: "Browse files" })).toBeDisabled();
    expect(screen.getByTestId("zone")).toHaveAttribute("data-disabled");
    expect(screen.getByRole("listitem")).toHaveAttribute("data-disabled");
    expect(screen.getByRole("button", { name: "Remove a.txt" })).toBeDisabled();
    fireEvent.drop(screen.getByTestId("zone"), { dataTransfer: dataTransfer([file("b.txt")]) });
    await act(settle);
    expect(names()).toEqual(["a.txt10 bytes"]);
  });
});
