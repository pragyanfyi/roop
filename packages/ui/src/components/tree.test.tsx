import { act, fireEvent, render, screen } from "@testing-library/react";
import { checkPattern, settle } from "@ui-sdk/core/testing";
import * as React from "react";
import { renderToString } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import {
  createTreeController,
  Tree,
  TreeGroup,
  TreeItem,
  TreeItemCheckbox,
  type TreeItemData,
  TreeItemIndicator,
  TreeItemLabel,
  type TreeMode,
  type TreeProps,
  visibleTreeRows,
} from "./tree";

const items: TreeItemData[] = [
  {
    value: "fruit",
    label: "Fruit",
    children: [
      { value: "apple", label: "Apple" },
      { value: "banana", label: "Banana" },
      { value: "citrus", label: "Citrus", children: [{ value: "lemon", label: "Lemon" }] },
    ],
  },
  { value: "bread", label: "Bread" },
  { value: "milk", label: "Milk", disabled: true },
];

function Groceries<Mode extends TreeMode = "single">(props: Partial<TreeProps<Mode>>) {
  return <Tree<Mode> aria-label="Groceries" items={items} {...(props as TreeProps<Mode>)} />;
}

const item = (name: string) => screen.getByRole("treeitem", { name });
const maybe = (name: string) => screen.queryByRole("treeitem", { name });
const part = (name: string, slot: string) =>
  item(name).querySelector(`[data-slot=tree-${slot}]`) as HTMLElement;
const label = (name: string) => part(name, "label");
const key = async (name: string, key: string, init = {}) => {
  fireEvent.keyDown(item(name), { key, ...init });
  await act(settle);
};
const click = async (el: HTMLElement, init = {}) => {
  fireEvent.click(el, init);
  await act(settle);
};

function deferred() {
  let resolve = () => {};
  let reject = (_: Error) => {};
  const promise = new Promise<void>((yes, no) => {
    resolve = yes;
    reject = no;
  });
  return { promise, resolve, reject };
}

describe("Tree", () => {
  it("follows the tree pattern", async () => {
    render(<Groceries defaultExpanded={["fruit"]} />);
    await act(settle);
    await checkPattern(screen.getByRole("tree", { name: "Groceries" }), "tree");
  });

  it("follows the tree pattern in right-to-left text", async () => {
    render(<Groceries />);
    // jsdom doesn't turn `dir` into a computed direction, so set the style itself.
    screen.getByRole("tree").style.direction = "rtl";
    await act(settle);
    await checkPattern(screen.getByRole("tree", { name: "Groceries" }), "tree");
  });

  it("draws items given as data, with a chevron on branches only", async () => {
    render(<Groceries defaultExpanded={["fruit"]} />);
    await act(settle);
    expect(item("Fruit")).toHaveAttribute("aria-expanded", "true");
    expect(item("Apple")).toHaveAttribute("aria-level", "2");
    expect(item("Apple")).toHaveAttribute("aria-posinset", "1");
    expect(item("Apple")).toHaveAttribute("aria-setsize", "3");
    expect(maybe("Lemon")).toBeNull();
    expect(part("Fruit", "indicator").querySelector("svg")).toHaveClass("rotate-90");
    expect(part("Citrus", "indicator").querySelector("svg")).not.toHaveClass("rotate-90");
    expect(part("Apple", "indicator").querySelector("svg")).toBeNull();
    expect(part("Apple", "checkbox")).toBeNull();
    expect(label("Apple")).toHaveClass("tree-indent", "data-selected:bg-accent");
  });

  it("draws file paths, folders first", async () => {
    render(<Tree aria-label="Files" paths={["README.md", "src/index.ts", "tests/"]} />);
    await act(settle);
    expect(screen.getAllByRole("treeitem").map((el) => el.textContent)).toEqual([
      "src",
      "tests",
      "README.md",
    ]);
    expect(item("tests")).toHaveAttribute("aria-expanded", "false");
  });

  it("marks a composed branch in server-rendered HTML", () => {
    const html = renderToString(
      <Tree aria-label="Files">
        <TreeItem value="src">
          <TreeItemLabel>
            <TreeItemIndicator />
            src
          </TreeItemLabel>
          <TreeGroup>
            <TreeItem value="index">
              <TreeItemLabel>index.ts</TreeItemLabel>
            </TreeItem>
          </TreeGroup>
        </TreeItem>
        <TreeItem value="readme">
          <TreeItemLabel>README.md</TreeItemLabel>
        </TreeItem>
      </Tree>,
    );
    expect(html.match(/aria-expanded/g)).toHaveLength(1);
    expect(html).toContain("<svg");
  });

  it("selects one item on a press, and the chevron expands without selecting", async () => {
    const onValueChange = vi.fn();
    render(<Groceries onValueChange={onValueChange} />);
    await click(part("Fruit", "indicator"));
    expect(item("Fruit")).toHaveAttribute("aria-expanded", "true");
    expect(onValueChange).not.toHaveBeenCalled();
    await click(label("Apple"));
    await click(label("Bread"));
    expect(item("Apple")).toHaveAttribute("aria-selected", "false");
    expect(label("Bread")).toHaveAttribute("data-selected");
    expect(onValueChange).toHaveBeenLastCalledWith(
      "bread",
      expect.objectContaining({ reason: "item-press" }),
    );
  });

  it("selects several items with a press, Shift and Ctrl+A", async () => {
    const onValueChange = vi.fn();
    render(
      <Groceries<"multiple">
        mode="multiple"
        expandOnPress={false}
        defaultExpanded={["fruit"]}
        onValueChange={onValueChange}
      />,
    );
    await act(settle);
    expect(screen.getByRole("tree")).toHaveAttribute("aria-multiselectable", "true");
    await click(label("Apple"));
    await key("Apple", "ArrowDown", { shiftKey: true });
    expect(onValueChange.mock.lastCall?.[0]).toEqual(["apple", "banana"]);
    await click(label("Bread"));
    expect(onValueChange.mock.lastCall?.[0]).toEqual(["apple", "banana", "bread"]);
    await click(label("Apple"));
    expect(onValueChange.mock.lastCall?.[0]).toEqual(["banana", "bread"]);
    await key("Banana", "a", { ctrlKey: true });
    for (const name of ["Fruit", "Apple", "Banana", "Citrus", "Bread"])
      expect(item(name)).toHaveAttribute("aria-selected", "true");
    expect(item("Milk")).toHaveAttribute("aria-selected", "false");
  });

  it("checks a branch and everything in it, and shows a dash when only some are", async () => {
    const onCheckedChange = vi.fn();
    render(
      <Groceries
        checkable
        mode="none"
        defaultExpanded={["fruit", "citrus"]}
        onCheckedChange={onCheckedChange}
      />,
    );
    await click(part("Apple", "checkbox"));
    expect(item("Apple")).toHaveAttribute("aria-checked", "true");
    expect(item("Fruit")).toHaveAttribute("aria-checked", "mixed");
    expect(part("Fruit", "checkbox")).toHaveAttribute("data-indeterminate");
    expect(part("Fruit", "checkbox").querySelector("path")).toHaveAttribute("d", "M5 12h14");
    await key("Fruit", " ");
    expect(onCheckedChange.mock.lastCall?.[0]).toEqual(["apple", "banana", "lemon"]);
    expect(item("Lemon")).toHaveAttribute("aria-checked", "true");
    expect(part("Lemon", "checkbox")).toHaveClass("data-checked:bg-primary");
  });

  it("keeps disabled items in reach but doesn't select or open them", async () => {
    const onValueChange = vi.fn();
    render(<Groceries onValueChange={onValueChange} />);
    act(() => item("Bread").focus());
    await key("Bread", "ArrowDown");
    expect(item("Milk")).toHaveFocus();
    await key("Milk", "Enter");
    expect(item("Milk")).toHaveAttribute("aria-disabled", "true");
    expect(label("Milk")).toHaveClass("data-disabled:opacity-50");
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("draws links that stay out of the tab order, and marks and reveals the current page", async () => {
    render(
      <Tree
        aria-label="Docs"
        mode="none"
        current="tree"
        items={[
          {
            value: "components",
            label: "Components",
            children: [{ value: "tree", label: "Tree", href: "#tree" }],
          },
        ]}
      />,
    );
    await act(settle);
    expect(item("Components")).toHaveAttribute("aria-expanded", "true");
    expect(item("Tree")).toHaveAttribute("aria-current", "page");
    expect(item("Tree")).toHaveAttribute("tabindex", "0");
    expect(label("Tree").tagName).toBe("A");
    expect(label("Tree")).toHaveAttribute("href", "#tree");
    expect(label("Tree")).toHaveAttribute("tabindex", "-1");
  });

  it("doesn't follow a disabled link", async () => {
    let followed = false;
    const onClick = (event: Event) => {
      followed = !event.defaultPrevented;
    };
    document.addEventListener("click", onClick);
    render(
      <Tree
        aria-label="Docs"
        mode="none"
        items={[{ value: "tree", label: "Tree", href: "#tree", disabled: true }]}
      />,
    );
    act(() => item("Tree").focus());
    await key("Tree", "Enter");
    document.removeEventListener("click", onClick);
    expect(followed).toBe(false);
  });

  it("is controlled, and a change can be canceled", async () => {
    function Controlled() {
      const [expanded, setExpanded] = React.useState<string[]>([]);
      const [value, setValue] = React.useState<string | null>("bread");
      return (
        <Groceries
          expanded={expanded}
          onExpandedChange={setExpanded}
          value={value}
          onValueChange={(next, details) => {
            if (next === "apple") details.cancel();
            else setValue(next);
          }}
        />
      );
    }
    render(<Controlled />);
    await click(label("Fruit"));
    expect(item("Fruit")).toHaveAttribute("aria-expanded", "true");
    expect(item("Fruit")).toHaveAttribute("aria-selected", "true");
    await click(label("Apple"));
    expect(item("Fruit")).toHaveAttribute("aria-selected", "true");
  });

  it("expands, selects and reveals from outside through a controller", async () => {
    const controller = createTreeController();
    render(<Groceries controller={controller} />);
    await act(async () => {
      controller.setValue("lemon");
      controller.reveal("lemon");
      await settle();
    });
    expect(item("Lemon")).toHaveFocus();
    expect(item("Lemon")).toHaveAttribute("aria-selected", "true");
    await act(async () => {
      controller.collapseAll();
      await settle();
    });
    expect(controller.getExpanded()).toEqual([]);
    expect(item("Fruit")).toHaveFocus();
  });

  it("loads children when a branch opens, and retries after a failure", async () => {
    let load = deferred();
    function Lazy() {
      const [children, setChildren] = React.useState<string[]>();
      return (
        <Tree
          aria-label="Database"
          loadChildren={async () => {
            await load.promise;
            setChildren(["users_1.json"]);
          }}
        >
          <TreeItem value="users" branch>
            <TreeItemLabel>
              <TreeItemIndicator />
              users
            </TreeItemLabel>
            {children && (
              <TreeGroup>
                {children.map((child) => (
                  <TreeItem key={child} value={child}>
                    <TreeItemLabel>{child}</TreeItemLabel>
                  </TreeItem>
                ))}
              </TreeGroup>
            )}
          </TreeItem>
        </Tree>
      );
    }
    render(<Lazy />);
    await click(label("users"));
    expect(item("users")).toHaveAttribute("aria-busy", "true");
    const spinner = part("users", "indicator").querySelector("[data-slot=spinner]");
    expect(spinner).toHaveAttribute("aria-hidden", "true");
    await act(async () => {
      load.reject(new Error("offline"));
      await settle();
    });
    expect(part("users", "indicator")).toHaveAttribute("data-failed");
    load = deferred();
    load.resolve();
    await click(label("users"));
    expect(item("users")).toHaveAttribute("aria-expanded", "true");
    expect(item("users_1.json")).toBeInTheDocument();
  });

  it("runs onAction and keeps the item pending while its Promise runs", async () => {
    const action = deferred();
    const onAction = vi.fn(() => action.promise);
    render(<Groceries onAction={onAction} />);
    act(() => item("Bread").focus());
    await key("Bread", "Enter");
    expect(onAction).toHaveBeenCalledExactlyOnceWith("bread", expect.anything());
    expect(label("Bread")).toHaveAttribute("data-pending");
    await act(async () => {
      action.resolve();
      await settle();
    });
    expect(label("Bread")).not.toHaveAttribute("data-pending");
  });

  it("keeps the levels and places of flat, virtualized rows", async () => {
    render(
      <Groceries guides expanded={["fruit"]}>
        {visibleTreeRows(items, ["fruit"])
          .slice(2, 4)
          .map(({ item }) => (
            <TreeItem key={item.value} value={item.value}>
              <TreeItemLabel>{item.label}</TreeItemLabel>
            </TreeItem>
          ))}
      </Groceries>,
    );
    await act(settle);
    expect(screen.getByRole("tree")).toHaveAttribute("data-guides");
    expect(item("Banana")).toHaveAttribute("aria-level", "2");
    expect(item("Banana")).toHaveAttribute("aria-posinset", "2");
    expect(item("Citrus")).toHaveAttribute("aria-expanded", "false");
  });

  it("keeps collapsed groups in the page, hidden, with keepMounted", async () => {
    render(<Groceries keepMounted />);
    await act(settle);
    expect(screen.getByText("Apple")).not.toBeVisible();
    await click(label("Fruit"));
    expect(screen.getByText("Apple")).toBeVisible();
  });

  it("wraps each run of plain text in one span that can be cut off", () => {
    render(
      <Tree aria-label="Files">
        <TreeItem value="a">
          <TreeItemLabel>
            <TreeItemIndicator />
            <TreeItemCheckbox />
            File {1}.txt
          </TreeItemLabel>
        </TreeItem>
        <TreeItem value="b">
          <TreeItemLabel>{(state) => `Level ${state.level}`}</TreeItemLabel>
        </TreeItem>
      </Tree>,
    );
    expect(screen.getByText("File 1.txt")).toHaveClass("min-w-0", "truncate");
    expect(screen.getByText("Level 1")).toHaveClass("truncate");
  });
});
