import { act, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { checkPattern, settle } from "@ui-sdk/core/testing";
import { describe, expect, it, vi } from "vitest";
import {
  Combobox,
  ComboboxChips,
  ComboboxClear,
  ComboboxContent,
  ComboboxCreate,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxGroupLabel,
  ComboboxInput,
  ComboboxInputGroup,
  ComboboxItem,
  ComboboxItemText,
  ComboboxLabel,
  ComboboxList,
  type ComboboxProps,
  ComboboxSelectAll,
  ComboboxSeparator,
  ComboboxTrigger,
  ComboboxValueChips,
} from "./combobox";
import { Field, FieldDescription, FieldError, FieldLabel } from "./field";

const frameworks = [
  { value: "next", label: "Next.js" },
  { value: "sveltekit", label: "SvelteKit" },
  { value: "nuxt", label: "Nuxt" },
  { value: "remix", label: "Remix", disabled: true },
  { value: "astro", label: "Astro" },
];

function Frameworks(props: ComboboxProps) {
  return (
    <Combobox {...props}>
      <ComboboxLabel>Framework</ComboboxLabel>
      <ComboboxInputGroup>
        <ComboboxInput placeholder="Select a framework" />
        <ComboboxClear />
        <ComboboxTrigger aria-label="Show frameworks" />
      </ComboboxInputGroup>
      <ComboboxContent>
        <ComboboxEmpty>No frameworks found.</ComboboxEmpty>
        <ComboboxList>
          {frameworks.map((framework) => (
            <ComboboxItem
              key={framework.value}
              value={framework.value}
              label={framework.label}
              disabled={framework.disabled}
            >
              <ComboboxItemText />
            </ComboboxItem>
          ))}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}

function input() {
  return screen.getByRole("combobox", { name: "Framework" });
}

async function type(text: string) {
  await userEvent.type(input(), text);
  await act(settle);
}

describe("Combobox", () => {
  it("follows the combobox pattern", async () => {
    render(<Frameworks />);
    await checkPattern(input(), "combobox");
  });

  it("names the input by its label, and opens a listbox in a popover from the trigger", async () => {
    render(<Frameworks />);
    expect(input()).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(screen.getByRole("button", { name: "Show frameworks" }));
    await act(settle);
    expect(input()).toHaveAttribute("aria-expanded", "true");
    const listbox = screen.getByRole("listbox");
    expect(within(listbox).getAllByRole("option")).toHaveLength(5);
    const content = listbox.closest("[data-slot=combobox-content]");
    expect(content).toHaveClass(
      "bg-popover",
      "text-popover-foreground",
      "shadow-edge-md",
      "rounded-xl",
    );
  });

  it("filters as you type, marking the match, and shows the empty message", async () => {
    render(<Frameworks />);
    await type("sv");
    const options = screen.getAllByRole("option");
    expect(options).toHaveLength(1);
    expect(options[0]).toHaveTextContent("SvelteKit");
    expect(options[0]?.querySelector("mark")).toHaveTextContent("Sv");
    await type("zzz");
    expect(screen.queryAllByRole("option")).toHaveLength(0);
    expect(screen.getByText("No frameworks found.")).toBeInTheDocument();
  });

  it("chooses an item with the keyboard and shows its label", async () => {
    const onValueChange = vi.fn();
    render(<Frameworks onValueChange={onValueChange} />);
    await type("nu");
    await userEvent.keyboard("{ArrowDown}{Enter}");
    await act(settle);
    expect(onValueChange).toHaveBeenLastCalledWith("nuxt", expect.anything());
    expect(input()).toHaveValue("Nuxt");
    expect(input()).toHaveAttribute("aria-expanded", "false");
  });

  it("highlights with data-highlighted and checks the selected item", async () => {
    render(<Frameworks defaultValue="astro" />);
    expect(input()).toHaveValue("Astro");
    await userEvent.click(screen.getByRole("button", { name: "Show frameworks" }));
    await act(settle);
    const astro = screen.getByRole("option", { name: "Astro" });
    expect(astro).toHaveAttribute("aria-selected", "true");
    expect(astro.querySelector("[data-slot=combobox-item-indicator]")).toBeInTheDocument();
    expect(astro).toHaveClass("data-highlighted:bg-accent");
  });

  it("skips and blocks disabled items", async () => {
    const onValueChange = vi.fn();
    render(<Frameworks onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Show frameworks" }));
    await act(settle);
    const remix = screen.getByRole("option", { name: "Remix" });
    expect(remix).toHaveAttribute("aria-disabled", "true");
    await userEvent.click(remix);
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("clears the selection and keeps focus in the input", async () => {
    const onValueChange = vi.fn();
    render(<Frameworks defaultValue="next" onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Clear" }));
    expect(onValueChange).toHaveBeenLastCalledWith(null, expect.anything());
    expect(input()).toHaveValue("");
    expect(input()).toHaveFocus();
  });

  it("hides groups and separators with no matches", async () => {
    render(
      <Combobox>
        <ComboboxInput aria-label="City" />
        <ComboboxContent>
          <ComboboxList>
            <ComboboxGroup>
              <ComboboxGroupLabel>Americas</ComboboxGroupLabel>
              <ComboboxItem value="chicago">Chicago</ComboboxItem>
              <ComboboxItem value="denver">Denver</ComboboxItem>
            </ComboboxGroup>
            <ComboboxSeparator />
            <ComboboxGroup>
              <ComboboxGroupLabel>Europe</ComboboxGroupLabel>
              <ComboboxItem value="paris">Paris</ComboboxItem>
            </ComboboxGroup>
          </ComboboxList>
        </ComboboxContent>
      </Combobox>,
    );
    await userEvent.type(screen.getByRole("combobox", { name: "City" }), "chic");
    await act(settle);
    expect(screen.getByRole("group", { name: "Americas" })).toBeVisible();
    expect(screen.queryByRole("group", { name: "Europe" })).not.toBeInTheDocument();
    expect(screen.getAllByRole("option")).toHaveLength(1);
  });

  it("renders its own parts and styled items from data", async () => {
    render(
      <Combobox
        aria-label="Fruit"
        placeholder="Pick a fruit"
        items={[
          { value: "apple", label: "Apple" },
          { type: "group", label: "Citrus", items: [{ value: "lemon", label: "Lemon" }] },
        ]}
      />,
    );
    const combobox = screen.getByPlaceholderText("Pick a fruit");
    expect(combobox.closest("[data-slot=combobox-input-group]")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Show options" }));
    await act(settle);
    expect(screen.getByRole("group", { name: "Citrus" })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "Lemon" })).toHaveClass("rounded-md");
  });

  it("selects several values as chips, removed by button or Backspace", async () => {
    const onValueChange = vi.fn();
    render(
      <Combobox multiple defaultValue={["next", "astro"]} onValueChange={onValueChange}>
        <ComboboxLabel>Frameworks</ComboboxLabel>
        <ComboboxInputGroup>
          <ComboboxChips>
            <ComboboxValueChips />
            <ComboboxInput />
          </ComboboxChips>
          <ComboboxTrigger />
        </ComboboxInputGroup>
        <ComboboxContent>
          <ComboboxList>
            <ComboboxSelectAll />
            {frameworks.map((framework) => (
              <ComboboxItem key={framework.value} value={framework.value} label={framework.label}>
                {framework.label}
              </ComboboxItem>
            ))}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>,
    );
    const chips = screen.getByRole("toolbar", { name: "Frameworks" });
    expect(within(chips).getByText("Next.js")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Remove Next.js" }));
    expect(onValueChange).toHaveBeenLastCalledWith(["astro"], expect.anything());

    const field = screen.getByRole("combobox", { name: "Frameworks" });
    await userEvent.type(field, "nu");
    await act(settle);
    await userEvent.keyboard("{ArrowDown}{Enter}");
    await act(settle);
    expect(onValueChange).toHaveBeenLastCalledWith(["astro", "nuxt"], expect.anything());

    await userEvent.clear(field);
    await userEvent.keyboard("{Backspace}");
    expect(onValueChange).toHaveBeenLastCalledWith(["astro"], expect.anything());
  });

  it("selects every enabled item with select all", async () => {
    const onValueChange = vi.fn();
    render(
      <Combobox multiple onValueChange={onValueChange}>
        <ComboboxInput aria-label="Frameworks" />
        <ComboboxContent>
          <ComboboxList>
            <ComboboxSelectAll />
            {frameworks.map((framework) => (
              <ComboboxItem
                key={framework.value}
                value={framework.value}
                label={framework.label}
                disabled={framework.disabled}
              >
                {framework.label}
              </ComboboxItem>
            ))}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>,
    );
    await userEvent.click(screen.getByRole("combobox", { name: "Frameworks" }));
    await userEvent.keyboard("{ArrowDown}");
    await act(settle);
    await userEvent.click(screen.getByRole("option", { name: "Select all" }));
    expect(onValueChange).toHaveBeenLastCalledWith(
      ["next", "sveltekit", "nuxt", "astro"],
      expect.anything(),
    );
  });

  it("offers to create an item that doesn't exist", async () => {
    const onCreate = vi.fn();
    render(
      <Combobox>
        <ComboboxInput aria-label="Label" />
        <ComboboxContent>
          <ComboboxList>
            <ComboboxItem value="bug">Bug</ComboboxItem>
            <ComboboxCreate onCreate={onCreate} />
          </ComboboxList>
        </ComboboxContent>
      </Combobox>,
    );
    await userEvent.type(screen.getByRole("combobox", { name: "Label" }), "Chore");
    await act(settle);
    await userEvent.click(screen.getByRole("option", { name: "Create “Chore”" }));
    expect(onCreate).toHaveBeenCalledWith("Chore");
  });

  it("takes its label, description and invalid state from a Field", () => {
    render(
      <Field invalid>
        <FieldLabel>Framework</FieldLabel>
        <Combobox items={frameworks} />
        <FieldDescription>The one you deploy.</FieldDescription>
        <FieldError>Pick a framework.</FieldError>
      </Field>,
    );
    const combobox = input();
    expect(combobox).toHaveAccessibleDescription(/The one you deploy\./);
    expect(combobox).toHaveAttribute("aria-invalid", "true");
    expect(combobox.closest("[data-slot=combobox-input-group]")).toHaveClass(
      "has-[input[aria-invalid=true]]:border-destructive",
    );
  });

  it("submits the value under the field's name", () => {
    let submitted: Record<string, FormDataEntryValue> = {};
    render(
      <form
        aria-label="Project"
        onSubmit={(event) => {
          event.preventDefault();
          submitted = Object.fromEntries(new FormData(event.currentTarget));
        }}
      >
        <Field name="framework">
          <FieldLabel>Framework</FieldLabel>
          <Combobox items={frameworks} defaultValue="next" />
        </Field>
      </form>,
    );
    expect(input()).toHaveValue("Next.js");
    fireEvent.submit(screen.getByRole("form", { name: "Project" }));
    expect(submitted).toEqual({ framework: "next" });
  });

  it("is disabled by a Field, and then submits nothing", () => {
    const { container } = render(
      <form>
        <Field disabled name="framework">
          <FieldLabel>Framework</FieldLabel>
          <Combobox items={frameworks} defaultValue="next" />
        </Field>
      </form>,
    );
    expect(input()).toBeDisabled();
    expect(input()).toHaveValue("Next.js");
    expect(input().closest("[data-slot=combobox-input-group]")).toHaveClass(
      "has-[input:disabled]:border-input/50",
    );
    expect(screen.getByRole("button", { name: "Show options" })).toBeDisabled();
    expect(container.querySelector("[name=framework]")).toBeDisabled();
  });
});
