import { act, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { checkPattern, settle } from "@ui-sdk/core/testing";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { Field, FieldDescription, FieldError, FieldLabel } from "./field";
import {
  createListboxController,
  Listbox,
  type ListboxData,
  ListboxGroup,
  ListboxGroupLabel,
  ListboxItem,
  ListboxItemContent,
  ListboxItemDescription,
  ListboxItemIcon,
  type ListboxProps,
  ListboxSeparator,
} from "./listbox";

function Fruit<Multiple extends boolean | undefined = false>(
  props: ListboxProps<string, Multiple>,
) {
  return (
    <Listbox<string, Multiple> aria-label="Fruit" {...props}>
      <ListboxGroup>
        <ListboxGroupLabel>Fruits</ListboxGroupLabel>
        <ListboxItem value="apple">Apple</ListboxItem>
        <ListboxItem value="banana">Banana</ListboxItem>
        <ListboxItem value="cherry" disabled>
          Cherry
        </ListboxItem>
      </ListboxGroup>
      <ListboxSeparator />
      <ListboxItem value="tomato">Tomato</ListboxItem>
    </Listbox>
  );
}

const list = () => screen.getByRole("listbox");
const option = (name: string) => screen.getByRole("option", { name });
const selected = () =>
  screen.queryAllByRole("option", { selected: true }).map((element) => element.textContent);

describe("Listbox", () => {
  it.each([
    ["one option", <Fruit key="one" defaultValue="banana" />],
    ["several options", <Fruit key="several" multiple defaultValue={["apple"]} />],
    ["a horizontal row", <Fruit key="row" orientation="horizontal" defaultValue="apple" />],
    ["focus on the list", <Fruit key="virtual" virtualFocus defaultValue="apple" />],
  ])("follows the listbox pattern with %s", async (_name, element) => {
    render(element);
    await checkPattern(list(), "listbox");
  });

  it("draws Input's frame, Select's options, a named group, a line and a check", () => {
    render(<Fruit defaultValue="banana" />);
    expect(list()).toHaveClass("rounded-lg", "border-input", "max-h-72", "overflow-y-auto");
    expect(screen.getByRole("group", { name: "Fruits" })).toBeInTheDocument();
    expect(list().querySelector("[data-slot=listbox-separator]")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
    expect(option("Banana")).toHaveAttribute("aria-selected", "true");
    expect(option("Banana").querySelector("[data-slot=listbox-item-indicator]")).not.toBeNull();
    expect(option("Apple")).toHaveAttribute("aria-selected", "false");
    expect(option("Apple").querySelector("[data-slot=listbox-item-indicator]")).toBeNull();
    expect(option("Apple")).toHaveClass("data-highlighted:bg-accent");
  });

  it("selects one option by press and as arrow keys move, skipping disabled ones", async () => {
    const onValueChange = vi.fn();
    render(<Fruit onValueChange={onValueChange} />);
    await userEvent.click(option("Banana"));
    expect(onValueChange).toHaveBeenLastCalledWith(
      "banana",
      expect.objectContaining({ reason: "item-press" }),
    );
    await userEvent.keyboard("{ArrowDown}");
    expect(option("Tomato")).toHaveFocus();
    expect(option("Tomato")).toHaveAttribute("data-highlighted");
    expect(onValueChange).toHaveBeenLastCalledWith(
      "tomato",
      expect.objectContaining({ reason: "list-navigation" }),
    );
    fireEvent.click(option("Cherry"));
    expect(option("Cherry")).toHaveAttribute("aria-disabled", "true");
    expect(selected()).toEqual(["Tomato"]);
  });

  it("moves without selecting with manual activation, and clears with deselectable", async () => {
    render(<Fruit activation="manual" deselectable defaultValue="apple" />);
    await userEvent.tab();
    await userEvent.keyboard("{ArrowDown}");
    expect(option("Banana")).toHaveFocus();
    expect(selected()).toEqual(["Apple"]);
    await userEvent.keyboard(" ");
    expect(selected()).toEqual(["Banana"]);
    await userEvent.click(option("Banana"));
    expect(selected()).toEqual([]);
  });

  it("toggles, ranges and selects all with multiple", async () => {
    render(<Fruit multiple />);
    expect(list()).toHaveAttribute("aria-multiselectable", "true");
    const user = userEvent.setup();
    await user.click(option("Apple"));
    await user.keyboard("{Shift>}");
    await user.click(option("Tomato"));
    await user.keyboard("{/Shift}");
    expect(selected()).toEqual(["Apple", "Banana", "Tomato"]);
    await user.click(option("Banana"));
    expect(selected()).toEqual(["Apple", "Tomato"]);
    await user.keyboard("{Control>}a{/Control}");
    expect(selected()).toEqual(["Apple", "Banana", "Tomato"]);
    await user.keyboard("{Control>}a{/Control}");
    expect(selected()).toEqual([]);
  });

  it("names an option without its icon, and finds it by typing its label", async () => {
    render(
      <Listbox aria-label="Plan">
        <ListboxItem value="free">Free</ListboxItem>
        <ListboxItem value="pro" label="Pro">
          <ListboxItemIcon>
            <svg>
              <title>Star</title>
            </svg>
          </ListboxItemIcon>
          <ListboxItemContent>
            Pro
            <ListboxItemDescription>For small teams</ListboxItemDescription>
          </ListboxItemContent>
        </ListboxItem>
      </Listbox>,
    );
    const pro = option("Pro For small teams");
    expect(list()).toHaveAttribute("data-has-icons");
    expect(pro).toHaveAttribute("data-has-icon");
    expect(option("Free")).toHaveClass("in-data-has-icons:not-data-has-icon:ps-8");
    expect(within(pro).getByText("For small teams")).toHaveClass("text-muted-foreground");
    await userEvent.tab();
    await userEvent.keyboard("p");
    expect(pro).toHaveFocus();
  });

  it("passes an option's state to a render function and keeps the check", () => {
    render(
      <Listbox aria-label="Size" defaultValue="m">
        <ListboxItem value="m">
          {(state) => (state.selected ? "Medium, chosen" : "Medium")}
        </ListboxItem>
      </Listbox>,
    );
    const medium = option("Medium, chosen");
    expect(medium.querySelector("[data-slot=listbox-item-indicator]")).not.toBeNull();
  });

  it("renders data with roop's parts, and object values by itemToValue", async () => {
    type Plan = { id: string; price: number };
    const plans: ListboxData<Plan> = [
      { value: { id: "free", price: 0 }, label: "Free" },
      { type: "separator" },
      {
        type: "group",
        label: "Paid",
        items: [
          { value: { id: "pro", price: 20 }, label: "Pro" },
          { value: { id: "team", price: 50 }, label: "Team", disabled: true },
        ],
      },
    ];
    const onValueChange = vi.fn();
    render(
      <Listbox
        aria-label="Plan"
        items={plans}
        itemToValue={(plan) => plan.id}
        defaultValue={{ id: "free", price: 0 }}
        onValueChange={onValueChange}
      />,
    );
    expect(selected()).toEqual(["Free"]);
    const paid = screen.getByRole("group", { name: "Paid" });
    expect(within(paid).getByRole("option", { name: "Team" })).toHaveAttribute(
      "aria-disabled",
      "true",
    );
    expect(option("Pro")).toHaveClass("rounded-md");
    await userEvent.click(option("Pro"));
    expect(onValueChange).toHaveBeenLastCalledWith({ id: "pro", price: 20 }, expect.anything());
  });

  it("takes its Field's label, description, error and invalid state", async () => {
    render(
      <Field invalid>
        <FieldLabel>Fruit</FieldLabel>
        <Listbox items={["Apple", "Banana"]} />
        <FieldDescription>Pick one.</FieldDescription>
        <FieldError>Required.</FieldError>
      </Field>,
    );
    await act(settle);
    const listbox = screen.getByRole("listbox", { name: "Fruit" });
    expect(listbox).toHaveAttribute("aria-invalid", "true");
    expect(listbox).toHaveAccessibleDescription("Pick one. Required.");
    expect(listbox).toHaveClass("aria-invalid:border-destructive");
    await userEvent.click(screen.getByText("Fruit"));
    expect(option("Apple")).toHaveFocus();
  });

  it("can't be focused or changed when disabled, by itself or its Field", async () => {
    render(
      <Field disabled>
        <FieldLabel>Fruit</FieldLabel>
        <Listbox items={["Apple", "Banana"]} defaultValue="Apple" />
      </Field>,
    );
    expect(list()).toHaveAttribute("aria-disabled", "true");
    expect(list()).toHaveClass("data-disabled:opacity-50");
    await userEvent.tab();
    expect(document.body).toHaveFocus();
    fireEvent.click(option("Banana"));
    expect(selected()).toEqual(["Apple"]);
  });

  it("can be browsed but not changed when read-only", async () => {
    render(<Fruit readOnly defaultValue="apple" />);
    expect(list()).toHaveAttribute("aria-readonly", "true");
    await userEvent.tab();
    await userEvent.keyboard("{ArrowDown} ");
    expect(option("Banana")).toHaveFocus();
    expect(selected()).toEqual(["Apple"]);
  });

  it("submits each value under its name, and returns to the default on reset", async () => {
    render(
      <form data-testid="form">
        <Fruit multiple name="fruit" defaultValue={["apple"]} />
        <Fruit name="off" disabled defaultValue="apple" />
      </form>,
    );
    const form = screen.getByTestId<HTMLFormElement>("form");
    const first = screen.getAllByRole("listbox")[0] as HTMLElement;
    await userEvent.click(within(first).getByRole("option", { name: "Tomato" }));
    expect([...new FormData(form)]).toEqual([
      ["fruit", "apple"],
      ["fruit", "tomato"],
    ]);
    act(() => form.reset());
    await act(settle);
    expect([...new FormData(form)]).toEqual([["fruit", "apple"]]);
  });

  it("blocks its form while required and empty", async () => {
    render(
      <form data-testid="form">
        <Fruit required name="fruit" />
      </form>,
    );
    const form = screen.getByTestId<HTMLFormElement>("form");
    expect(list()).toHaveAttribute("aria-required", "true");
    expect(form.checkValidity()).toBe(false);
    await userEvent.click(option("Apple"));
    expect(form.checkValidity()).toBe(true);
  });

  it("moves with Left and Right in a horizontal row, and stops at the ends without loop", async () => {
    render(<Fruit orientation="horizontal" loop={false} defaultValue="apple" />);
    expect(list()).toHaveAttribute("aria-orientation", "horizontal");
    expect(list()).toHaveClass("data-[orientation=horizontal]:flex-row");
    await userEvent.tab();
    await userEvent.keyboard("{ArrowDown}{ArrowLeft}");
    expect(option("Apple")).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    expect(option("Banana")).toHaveFocus();
  });

  it("keeps focus on the option and follows the new order when options are reordered", async () => {
    function Reorderable() {
      const [items, setItems] = useState(["One", "Two", "Three"]);
      return (
        <>
          <Listbox aria-label="Order" activation="manual" items={items} />
          <button type="button" onClick={() => setItems(["Three", "One", "Two"])}>
            Reorder
          </button>
        </>
      );
    }
    render(<Reorderable />);
    act(() => option("Three").focus());
    fireEvent.click(screen.getByRole("button"));
    expect(screen.getAllByRole("option").map((element) => element.textContent)).toEqual([
      "Three",
      "One",
      "Two",
    ]);
    expect(option("Three")).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    expect(option("One")).toHaveFocus();
  });

  it("shows the value it's given when controlled, and keeps a canceled change", async () => {
    const { rerender } = render(<Fruit value="apple" />);
    await userEvent.click(option("Banana"));
    expect(selected()).toEqual(["Apple"]);
    rerender(<Fruit value="banana" />);
    expect(selected()).toEqual(["Banana"]);
    rerender(<Fruit key="new" onValueChange={(_value, details) => details.cancel()} />);
    await userEvent.click(option("Apple"));
    expect(selected()).toEqual([]);
  });

  it("is read and set through a controller, which reports highlights", async () => {
    const controller = createListboxController<string, true>();
    const onHighlight = vi.fn();
    render(<Fruit multiple controller={controller} onHighlight={onHighlight} />);
    act(() => void controller.selectAll());
    expect(controller.getValue()).toEqual(["apple", "banana", "tomato"]);
    act(() => void controller.clear());
    expect(selected()).toEqual([]);
    act(() => {
      controller.highlight("banana");
      controller.focus();
    });
    expect(option("Banana")).toHaveFocus();
    expect(controller.getHighlighted()).toBe("banana");
    await userEvent.keyboard("{ArrowUp}");
    expect(onHighlight).toHaveBeenLastCalledWith("apple", expect.objectContaining({ index: 0 }));
  });
});
