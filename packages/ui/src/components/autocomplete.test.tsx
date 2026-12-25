import { act, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { checkPattern, settle } from "@ui-sdk/core/testing";
import { describe, expect, it, vi } from "vitest";
import {
  Autocomplete,
  AutocompleteClear,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteGroup,
  AutocompleteGroupLabel,
  AutocompleteInput,
  AutocompleteInputGroup,
  AutocompleteItem,
  AutocompleteItemIcon,
  AutocompleteItemText,
  AutocompleteList,
  type AutocompleteProps,
  AutocompleteSeparator,
  AutocompleteStatus,
  AutocompleteTrigger,
} from "./autocomplete";
import { Field, FieldDescription, FieldError, FieldLabel } from "./field";

const fruits = ["Apple", "Apricot", "Banana", "Blueberry", "Cherry", "Mango"];

function Fruit(props: AutocompleteProps) {
  return (
    <Autocomplete {...props}>
      <AutocompleteInput aria-label="Fruit" />
      <AutocompleteContent>
        <AutocompleteEmpty>No fruits found.</AutocompleteEmpty>
        <AutocompleteList>
          {fruits.map((fruit) => (
            <AutocompleteItem key={fruit} value={fruit}>
              <AutocompleteItemText />
            </AutocompleteItem>
          ))}
        </AutocompleteList>
      </AutocompleteContent>
    </Autocomplete>
  );
}

async function type(text: string) {
  await userEvent.type(screen.getByRole("combobox"), text);
  await act(settle);
}

describe("Autocomplete", () => {
  it("follows the combobox pattern", async () => {
    render(<Fruit />);
    await checkPattern(screen.getByRole("combobox"), "combobox");
  });

  it("looks like Input", () => {
    render(<Fruit />);
    expect(screen.getByRole("combobox", { name: "Fruit" })).toHaveClass(
      "h-9",
      "rounded-lg",
      "border-input",
      "focus-visible:ring-ring/50",
    );
  });

  it("filters the suggestions as you type, in a Popover-styled list", async () => {
    render(<Fruit />);
    await type("ap");
    const listbox = screen.getByRole("listbox");
    expect(listbox.closest("[data-slot=autocomplete-content]")).toHaveClass(
      "bg-popover",
      "text-popover-foreground",
      "shadow-edge-md",
      "rounded-xl",
    );
    expect(
      within(listbox)
        .getAllByRole("option")
        .map((option) => option.textContent),
    ).toEqual(["Apple", "Apricot"]);
    expect(
      within(listbox).getByRole("option", { name: "Apple" }).querySelector("mark"),
    ).toHaveTextContent("Ap");
  });

  it("fills in a suggestion with the keyboard and keeps focus in the field", async () => {
    const onValueChange = vi.fn();
    render(<Fruit onValueChange={onValueChange} />);
    const input = screen.getByRole("combobox");
    await type("man");
    await userEvent.keyboard("{ArrowDown}");
    const mango = screen.getByRole("option", { name: "Mango" });
    expect(mango).toHaveAttribute("data-highlighted");
    expect(mango).toHaveClass("data-highlighted:bg-accent");
    expect(input).toHaveAttribute("aria-activedescendant", mango.id);
    await userEvent.keyboard("{Enter}");
    await act(settle);
    expect(input).toHaveValue("Mango");
    expect(input).toHaveFocus();
    expect(onValueChange).toHaveBeenLastCalledWith(
      "Mango",
      expect.objectContaining({ reason: "item-press" }),
    );
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("keeps text that matches nothing, and shows the empty message", async () => {
    render(<Fruit />);
    await type("kiwi");
    expect(screen.getByText("No fruits found.")).toBeVisible();
    expect(screen.queryAllByRole("option")).toHaveLength(0);
    await userEvent.keyboard("{Escape}");
    await act(settle);
    expect(screen.getByRole("combobox")).toHaveValue("kiwi");
  });

  it("submits the text, listed or not", () => {
    let submitted: Record<string, FormDataEntryValue> = {};
    render(
      <form
        aria-label="Order"
        onSubmit={(event) => {
          event.preventDefault();
          submitted = Object.fromEntries(new FormData(event.currentTarget));
        }}
      >
        <Fruit name="fruit" defaultValue="Dragon fruit" />
      </form>,
    );
    fireEvent.submit(screen.getByRole("form", { name: "Order" }));
    expect(submitted).toEqual({ fruit: "Dragon fruit" });
  });

  it("skips disabled suggestions", async () => {
    render(
      <Autocomplete>
        <AutocompleteInput aria-label="Fruit" />
        <AutocompleteContent>
          <AutocompleteList>
            <AutocompleteItem value="Banana" disabled>
              Banana
            </AutocompleteItem>
            <AutocompleteItem value="Blueberry">Blueberry</AutocompleteItem>
          </AutocompleteList>
        </AutocompleteContent>
      </Autocomplete>,
    );
    await type("b");
    const banana = screen.getByRole("option", { name: "Banana" });
    expect(banana).toHaveAttribute("aria-disabled", "true");
    expect(banana).toHaveClass("data-disabled:opacity-50");
    await userEvent.keyboard("{ArrowDown}");
    expect(screen.getByRole("option", { name: "Blueberry" })).toHaveAttribute("data-highlighted");
  });

  it("names groups and hides the ones with no matches", async () => {
    render(
      <Autocomplete>
        <AutocompleteInput aria-label="Fruit" />
        <AutocompleteContent>
          <AutocompleteList>
            <AutocompleteGroup>
              <AutocompleteGroupLabel>Berries</AutocompleteGroupLabel>
              <AutocompleteItem value="Blueberry">Blueberry</AutocompleteItem>
            </AutocompleteGroup>
            <AutocompleteSeparator />
            <AutocompleteGroup>
              <AutocompleteGroupLabel>Tropical</AutocompleteGroupLabel>
              <AutocompleteItem value="Mango">Mango</AutocompleteItem>
            </AutocompleteGroup>
          </AutocompleteList>
        </AutocompleteContent>
      </Autocomplete>,
    );
    await type("m");
    expect(screen.getByRole("group", { name: "Tropical" })).toBeVisible();
    expect(screen.queryByRole("group", { name: "Berries" })).not.toBeInTheDocument();
  });

  it("renders `items` as styled parts, groups and separators included", async () => {
    render(
      <Autocomplete
        items={[
          { type: "group", label: "Recent", items: ["react hooks"] },
          { type: "separator" },
          { value: "vue", label: "vue router", keywords: ["routing"] },
        ]}
      >
        <AutocompleteInput aria-label="Search" />
        <AutocompleteContent />
      </Autocomplete>,
    );
    await userEvent.click(screen.getByRole("combobox"));
    await userEvent.keyboard("{ArrowDown}");
    await act(settle);
    const group = screen.getByRole("group", { name: "Recent" });
    expect(within(group).getByRole("option", { name: "react hooks" })).toHaveClass("rounded-md");
    await type("rout");
    expect(screen.getAllByRole("option").map((option) => option.textContent)).toEqual([
      "vue router",
    ]);
  });

  it("shows loading in the status and the empty part", async () => {
    render(
      <Autocomplete items={[]} filter={false} status="loading">
        <AutocompleteInput aria-label="City" />
        <AutocompleteContent>
          <AutocompleteStatus>{(state) => (state.loading ? "Searching…" : "")}</AutocompleteStatus>
          <AutocompleteEmpty>
            {(state) => (state.loading ? null : `No cities match “${state.query}”.`)}
          </AutocompleteEmpty>
          <AutocompleteList />
        </AutocompleteContent>
      </Autocomplete>,
    );
    await type("b");
    expect(screen.getByText("Searching…")).toHaveAttribute("data-slot", "autocomplete-status");
    expect(screen.getByRole("listbox", { hidden: true })).toHaveAttribute("aria-busy", "true");
    expect(screen.queryByText(/No cities/)).not.toBeInTheDocument();
  });

  it("clears and opens from buttons inside an input group", async () => {
    render(
      <Autocomplete defaultValue="Mango">
        <AutocompleteInputGroup>
          <AutocompleteInput aria-label="Fruit" />
          <AutocompleteClear />
          <AutocompleteTrigger aria-label="Show fruits" />
        </AutocompleteInputGroup>
        <AutocompleteContent>
          <AutocompleteList>
            {fruits.map((fruit) => (
              <AutocompleteItem key={fruit} value={fruit}>
                <AutocompleteItemIcon>
                  <svg aria-hidden="true" />
                </AutocompleteItemIcon>
                {fruit}
              </AutocompleteItem>
            ))}
          </AutocompleteList>
        </AutocompleteContent>
      </Autocomplete>,
    );
    const input = screen.getByRole("combobox", { name: "Fruit" });
    expect(input).not.toHaveClass("border");
    expect(input.closest("[data-slot=autocomplete-input-group]")).toHaveClass("border-input");
    await userEvent.click(screen.getByRole("button", { name: "Clear" }));
    expect(input).toHaveValue("");
    expect(input).toHaveFocus();
    expect(screen.queryByRole("button", { name: "Clear" })).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Show fruits" }));
    await act(settle);
    expect(screen.getAllByRole("option")).toHaveLength(fruits.length);
    expect(screen.getByRole("option", { name: "Apple" })).toHaveTextContent("Apple");
  });

  it("can't be focused or changed when disabled", () => {
    render(<Fruit disabled defaultValue="Banana" />);
    expect(screen.getByRole("combobox")).toBeDisabled();
  });

  it("merges className on every part", async () => {
    render(
      <Autocomplete defaultOpen>
        <AutocompleteInputGroup className="w-48">
          <AutocompleteInput aria-label="Fruit" className="order-last" />
        </AutocompleteInputGroup>
        <AutocompleteContent className="p-2">
          <AutocompleteList className="max-h-40">
            <AutocompleteItem value="Apple" className="py-2">
              Apple
            </AutocompleteItem>
          </AutocompleteList>
        </AutocompleteContent>
      </Autocomplete>,
    );
    await act(settle);
    const input = screen.getByRole("combobox");
    expect(input).toHaveClass("order-last");
    expect(input.closest("[data-slot=autocomplete-input-group]")).toHaveClass("w-48");
    const listbox = screen.getByRole("listbox");
    expect(listbox).toHaveClass("max-h-40", "overflow-y-auto");
    expect(listbox.closest("[data-slot=autocomplete-content]")).toHaveClass("bg-popover", "p-2");
    expect(screen.getByRole("option")).toHaveClass("py-2");
  });
});

describe("Autocomplete in a Field", () => {
  it("is named and described by the field", () => {
    render(
      <Field>
        <FieldLabel>Fruit</FieldLabel>
        <Autocomplete>
          <AutocompleteInput />
        </Autocomplete>
        <FieldDescription>Any fruit, listed or not.</FieldDescription>
      </Field>,
    );
    expect(screen.getByRole("combobox", { name: "Fruit" })).toHaveAccessibleDescription(
      "Any fruit, listed or not.",
    );
  });

  it("shows the field's invalid state", () => {
    render(
      <Field invalid>
        <FieldLabel>Fruit</FieldLabel>
        <Autocomplete>
          <AutocompleteInput />
        </Autocomplete>
        <FieldError>Pick a fruit.</FieldError>
      </Field>,
    );
    const input = screen.getByRole("combobox", { name: "Fruit" });
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAccessibleDescription("Pick a fruit.");
    expect(input).toHaveClass("aria-invalid:border-destructive");
  });

  it("is disabled by the field", () => {
    render(
      <Field disabled>
        <FieldLabel>Fruit</FieldLabel>
        <Autocomplete>
          <AutocompleteInputGroup>
            <AutocompleteInput />
            <AutocompleteTrigger />
          </AutocompleteInputGroup>
        </Autocomplete>
      </Field>,
    );
    expect(screen.getByRole("combobox", { name: "Fruit" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Show suggestions" })).toBeDisabled();
  });
});
