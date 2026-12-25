import { act, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { checkPattern, settle } from "@ui-sdk/core/testing";
import { describe, expect, it, vi } from "vitest";
import { Field, FieldDescription, FieldError, FieldLabel } from "./field";
import {
  Select,
  SelectContent,
  SelectEmpty,
  SelectGroup,
  SelectGroupLabel,
  SelectInput,
  SelectItem,
  SelectList,
  type SelectProps,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "./select";

function Fruit(props: SelectProps) {
  return (
    <Select placeholder="Pick a fruit" {...props}>
      <SelectTrigger aria-label="Fruit" />
      <SelectContent>
        <SelectGroup>
          <SelectGroupLabel>Fruits</SelectGroupLabel>
          <SelectItem value="apple">Apple</SelectItem>
          <SelectItem value="banana">Banana</SelectItem>
          <SelectItem value="cherry" disabled>
            Cherry
          </SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectItem value="tomato">Tomato</SelectItem>
      </SelectContent>
    </Select>
  );
}

async function open(name = "Fruit") {
  await userEvent.click(screen.getByRole("combobox", { name }));
  await act(settle);
  return screen.getByRole("listbox");
}

describe("Select", () => {
  it("shows the placeholder, muted, while nothing is selected", () => {
    render(<Fruit />);
    const trigger = screen.getByRole("combobox", { name: "Fruit" });
    expect(trigger).toHaveTextContent("Pick a fruit");
    expect(trigger).toHaveAttribute("data-placeholder");
    const value = trigger.querySelector("[data-slot=select-value]");
    expect(value).toHaveAttribute("data-placeholder");
    expect(value).toHaveClass("data-placeholder:text-muted-foreground");
  });

  // With `virtualFocus`, focus stays on the trigger as the APG's select-only combobox has it.
  it("follows the select-only combobox pattern with virtualFocus", async () => {
    render(<Fruit defaultValue="banana" virtualFocus />);
    await checkPattern(screen.getByRole("combobox", { name: "Fruit" }), "combobox");
  });

  // By default focus moves into the open list, which is then a listbox of its own.
  it("opens a listbox that follows the listbox pattern", async () => {
    render(<Fruit defaultValue="banana" />);
    const listbox = await open();
    await checkPattern(listbox, "listbox");
  });

  it("opens a Popover-styled listbox with groups, a separator and a check on the selected item", async () => {
    render(<Fruit defaultValue="banana" />);
    const trigger = screen.getByRole("combobox", { name: "Fruit" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    const listbox = await open();
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(trigger).toHaveAttribute("aria-controls", listbox.id);
    expect(listbox).toHaveClass(
      "bg-popover",
      "text-popover-foreground",
      "shadow-edge-md",
      "rounded-xl",
    );
    expect(within(listbox).getByRole("group", { name: "Fruits" })).toBeInTheDocument();
    expect(listbox.querySelector("[data-slot=select-separator]")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
    const banana = within(listbox).getByRole("option", { name: "Banana" });
    expect(banana).toHaveAttribute("aria-selected", "true");
    expect(banana.querySelector("[data-slot=select-item-indicator]")).toBeInTheDocument();
    const apple = within(listbox).getByRole("option", { name: "Apple" });
    expect(apple).toHaveAttribute("aria-selected", "false");
    expect(apple.querySelector("[data-slot=select-item-indicator]")).not.toBeInTheDocument();
  });

  it("picks an item, closes and shows its label", async () => {
    const onValueChange = vi.fn();
    render(<Fruit onValueChange={onValueChange} />);
    const listbox = await open();
    await userEvent.click(within(listbox).getByRole("option", { name: "Apple" }));
    await act(settle);
    expect(onValueChange).toHaveBeenLastCalledWith(
      "apple",
      expect.objectContaining({ reason: "item-press" }),
    );
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    const trigger = screen.getByRole("combobox", { name: "Fruit" });
    expect(trigger).toHaveTextContent("Apple");
    expect(trigger).not.toHaveAttribute("data-placeholder");
  });

  it("skips and refuses disabled items", async () => {
    const onValueChange = vi.fn();
    render(<Fruit defaultValue="banana" onValueChange={onValueChange} />);
    const listbox = await open();
    const cherry = within(listbox).getByRole("option", { name: "Cherry" });
    expect(cherry).toHaveAttribute("aria-disabled", "true");
    expect(cherry).toHaveClass("data-disabled:opacity-50");
    await userEvent.keyboard("{ArrowDown}");
    const tomato = within(listbox).getByRole("option", { name: "Tomato" });
    expect(tomato).toHaveAttribute("data-highlighted");
    expect(tomato).toHaveClass("data-highlighted:bg-accent");
    fireEvent.click(cherry);
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("selects several items with multiple, and stays open", async () => {
    const onValueChange = vi.fn();
    render(
      <Fruit multiple defaultValue={["apple"]} onValueChange={onValueChange} placeholder="None" />,
    );
    const listbox = await open();
    expect(listbox).toHaveAttribute("aria-multiselectable", "true");
    await userEvent.click(within(listbox).getByRole("option", { name: "Banana" }));
    await act(settle);
    expect(onValueChange).toHaveBeenLastCalledWith(["apple", "banana"], expect.anything());
    expect(screen.getByRole("listbox")).toBeInTheDocument();
    expect(screen.getByRole("combobox", { name: "Fruit" })).toHaveTextContent("Apple, Banana");
  });

  it("renders its own trigger and items from data", async () => {
    render(
      <Select
        placeholder="Choose a plan"
        items={[
          "Free",
          { type: "separator" },
          {
            type: "group",
            label: "Paid",
            items: [
              { value: "pro", label: "Pro" },
              { value: "team", label: "Team", disabled: true },
            ],
          },
        ]}
      />,
    );
    const trigger = screen.getByRole("combobox");
    expect(trigger).toHaveTextContent("Choose a plan");
    await userEvent.click(trigger);
    await act(settle);
    const listbox = screen.getByRole("listbox");
    expect(within(listbox).getAllByRole("option")).toHaveLength(3);
    expect(within(listbox).getByRole("group", { name: "Paid" })).toBeInTheDocument();
    const pro = within(listbox).getByRole("option", { name: "Pro" });
    expect(pro).toHaveClass("data-highlighted:bg-accent");
    expect(within(listbox).getByRole("option", { name: "Team" })).toHaveAttribute(
      "aria-disabled",
      "true",
    );
    await userEvent.click(pro);
    await act(settle);
    expect(trigger).toHaveTextContent("Pro");
  });

  it("filters the list with a search field, and says when nothing matches", async () => {
    render(
      <Select items={["Apple", "Banana", "Cherry"]}>
        <SelectTrigger aria-label="Fruit" />
        <SelectContent>
          <SelectInput aria-label="Search fruit" />
          <SelectList />
          <SelectEmpty>No fruit found.</SelectEmpty>
        </SelectContent>
      </Select>,
    );
    await open();
    const search = screen.getByRole("combobox", { name: "Search fruit" });
    // The message waits in the page as an empty live region, which mustn't leave a gap.
    const message = document.querySelector("[data-slot=select-empty]");
    expect(message).toBeEmptyDOMElement();
    expect(message).toHaveClass("empty:p-0");
    await userEvent.type(search, "an");
    const listbox = screen.getByRole("listbox");
    expect(within(listbox).getAllByRole("option")).toHaveLength(1);
    expect(
      within(listbox).getByRole("option", { name: "Banana" }).querySelector("mark"),
    ).toHaveTextContent("an");
    await userEvent.type(search, "zz");
    expect(message).toHaveTextContent("No fruit found.");
  });

  it("submits the value under its name", () => {
    let submitted: Record<string, FormDataEntryValue> = {};
    render(
      <form
        aria-label="Order"
        onSubmit={(event) => {
          event.preventDefault();
          submitted = Object.fromEntries(new FormData(event.currentTarget));
        }}
      >
        <Fruit name="fruit" defaultValue="banana" />
      </form>,
    );
    fireEvent.submit(screen.getByRole("form", { name: "Order" }));
    expect(submitted).toEqual({ fruit: "banana" });
  });

  it("can't be opened when disabled", () => {
    render(<Fruit disabled />);
    const trigger = screen.getByRole("combobox", { name: "Fruit" });
    expect(trigger).toBeDisabled();
    expect(trigger).toHaveClass("disabled:opacity-50");
  });

  it("merges className on every part", async () => {
    render(
      <Select defaultValue="apple">
        <SelectTrigger aria-label="Fruit" className="w-48">
          <SelectValue className="font-medium" />
        </SelectTrigger>
        <SelectContent className="p-2">
          <SelectGroup className="gap-1">
            <SelectGroupLabel className="px-3">Fruits</SelectGroupLabel>
            <SelectItem value="apple" className="py-2">
              Apple
            </SelectItem>
          </SelectGroup>
          <SelectSeparator className="my-2" />
        </SelectContent>
      </Select>,
    );
    const trigger = screen.getByRole("combobox", { name: "Fruit" });
    expect(trigger).toHaveClass("border-input", "w-48");
    expect(trigger.querySelector("[data-slot=select-value]")).toHaveClass(
      "truncate",
      "font-medium",
    );
    const listbox = await open();
    expect(listbox).toHaveClass("bg-popover", "p-2");
    expect(within(listbox).getByRole("group")).toHaveClass("flex", "gap-1");
    expect(within(listbox).getByText("Fruits")).toHaveClass("text-muted-foreground", "px-3");
    expect(within(listbox).getByRole("option")).toHaveClass("rounded-md", "py-2");
    expect(listbox.querySelector("[data-slot=select-separator]")).toHaveClass("bg-border", "my-2");
  });
});

describe("Select in a Field", () => {
  it("is named and described by the field", () => {
    render(
      <Field>
        <FieldLabel>Fruit</FieldLabel>
        <Select items={["Apple", "Banana"]} />
        <FieldDescription>Your favourite.</FieldDescription>
      </Field>,
    );
    expect(screen.getByRole("combobox", { name: "Fruit" })).toHaveAccessibleDescription(
      "Your favourite.",
    );
  });

  it("shows the field's invalid state", () => {
    render(
      <Field invalid>
        <FieldLabel>Fruit</FieldLabel>
        <Select items={["Apple", "Banana"]} />
        <FieldError>Pick a fruit.</FieldError>
      </Field>,
    );
    const trigger = screen.getByRole("combobox", { name: "Fruit" });
    expect(trigger).toHaveAttribute("aria-invalid", "true");
    expect(trigger).toHaveClass("aria-invalid:border-destructive");
    expect(trigger).toHaveAccessibleDescription("Pick a fruit.");
  });

  it("is disabled by the field", () => {
    render(
      <Field disabled>
        <FieldLabel>Fruit</FieldLabel>
        <Select items={["Apple", "Banana"]} />
      </Field>,
    );
    expect(screen.getByRole("combobox", { name: "Fruit" })).toBeDisabled();
  });
});
