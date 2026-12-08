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
  Button,
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@roop/ui";
import { Fragment, useEffect, useState } from "react";

const fruits = [
  "Apple",
  "Apricot",
  "Avocado",
  "Banana",
  "Blackberry",
  "Blueberry",
  "Cherry",
  "Grape",
  "Lemon",
  "Mango",
  "Orange",
  "Peach",
  "Pear",
  "Pineapple",
  "Strawberry",
];

const fruitGroups = [
  { label: "Tree fruits", items: ["Apple", "Apricot", "Cherry", "Lemon", "Peach", "Pear"] },
  { label: "Berries", items: ["Blackberry", "Blueberry", "Grape", "Strawberry"] },
  { label: "Tropical", items: ["Avocado", "Banana", "Mango", "Pineapple"] },
];

const tags = [
  { value: "feature", keywords: ["enhancement", "request"] },
  { value: "fix", keywords: ["bug", "patch"] },
  { value: "docs", keywords: ["documentation", "readme"] },
  { value: "performance", keywords: ["speed", "slow"] },
  { value: "security", keywords: ["vulnerability"] },
  { value: "refactor", keywords: ["cleanup"] },
];

const recent = ["react hooks", "tailwind grid", "web components"];
const topics = [...recent, "react server components", "tailwind colors", "vue router"];

const cities = [
  "Amsterdam",
  "Athens",
  "Barcelona",
  "Berlin",
  "Boston",
  "Brussels",
  "Buenos Aires",
  "Cairo",
  "Chicago",
  "Copenhagen",
  "Dublin",
  "Lisbon",
  "London",
  "Los Angeles",
  "Madrid",
  "Paris",
  "Prague",
  "Rome",
  "Seoul",
  "Tokyo",
];

function FruitList() {
  return (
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
  );
}

function SearchIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

// The value is whatever is in the field. A suggestion only fills it in, so text that isn't
// listed stays, unlike a Combobox, whose value has to be one of its options.
function FreeText() {
  const [value, setValue] = useState("Dragon fruit");
  return (
    <Field>
      <FieldLabel>Favorite fruit</FieldLabel>
      <Autocomplete value={value} onValueChange={setValue}>
        <AutocompleteInput placeholder="e.g. Mango" />
        <FruitList />
      </Autocomplete>
      <FieldDescription>
        Value: <span className="font-medium text-foreground">{value || "(empty)"}</span>. Anything
        typed counts, listed or not.
      </FieldDescription>
    </Field>
  );
}

type Status = NonNullable<AutocompleteProps["status"]>;

// A stand-in for a server search: results for what's typed, after a pause, with the older
// search dropped when a newer one starts. The suggestions come back already filtered, so the
// autocomplete gets `filter={false}`.
function useCitySearch(query: string) {
  const [items, setItems] = useState<string[]>([]);
  const [status, setStatus] = useState<Status>("idle");
  useEffect(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) {
      setItems([]);
      setStatus("idle");
      return;
    }
    setStatus("loading");
    const timer = setTimeout(() => {
      setItems(cities.filter((city) => city.toLowerCase().startsWith(needle)));
      setStatus("idle");
    }, 600);
    return () => clearTimeout(timer);
  }, [query]);
  return { items, status };
}

function AsyncCities() {
  const [query, setQuery] = useState("");
  const results = useCitySearch(query);
  return (
    <Field>
      <FieldLabel>City</FieldLabel>
      <Autocomplete
        items={results.items}
        status={results.status}
        filter={false}
        value={query}
        onValueChange={setQuery}
      >
        <AutocompleteInput placeholder="e.g. Paris" />
        <AutocompleteContent>
          <AutocompleteStatus>
            {(state) =>
              state.loading
                ? "Searching…"
                : state.count
                  ? `${state.count} ${state.count === 1 ? "city" : "cities"}`
                  : ""
            }
          </AutocompleteStatus>
          <AutocompleteEmpty>
            {(state) =>
              state.empty && !state.loading && state.query
                ? `No cities start with “${state.query}”.`
                : null
            }
          </AutocompleteEmpty>
          <AutocompleteList />
        </AutocompleteContent>
      </Autocomplete>
      <FieldDescription>Results load after a pause in typing.</FieldDescription>
    </Field>
  );
}

function Search() {
  const [searched, setSearched] = useState<string | null>(null);
  return (
    <form
      role="search"
      className="flex flex-col gap-2"
      onSubmit={(event) => event.preventDefault()}
    >
      <Autocomplete name="q" submitOnSelect items={topics} onSubmit={(value) => setSearched(value)}>
        <AutocompleteInputGroup>
          <SearchIcon />
          <AutocompleteInput type="search" aria-label="Search docs" placeholder="Search docs…" />
          <AutocompleteClear />
        </AutocompleteInputGroup>
        <AutocompleteContent />
      </Autocomplete>
      <p className="text-sm text-muted-foreground">
        {searched === null ? "Press Enter or choose a suggestion." : `Searched “${searched}”.`}
      </p>
    </form>
  );
}

function FruitForm() {
  const [submitted, setSubmitted] = useState<string | null>(null);
  return (
    <form
      className="flex flex-col gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(String(new FormData(event.currentTarget).get("fruit")));
      }}
      onReset={() => setSubmitted(null)}
    >
      <Field>
        <FieldLabel>Fruit</FieldLabel>
        <Autocomplete name="fruit" required defaultValue="Apple">
          <AutocompleteInput />
          <FruitList />
        </Autocomplete>
        <FieldDescription>Any fruit, listed or not. Reset restores Apple.</FieldDescription>
      </Field>
      <div className="flex items-center gap-2">
        <Button type="submit">Submit</Button>
        <Button type="reset" variant="outline">
          Reset
        </Button>
        {submitted !== null && (
          <span className="text-sm text-muted-foreground">Submitted fruit={submitted}</span>
        )}
      </div>
    </form>
  );
}

export function AutocompleteDemo() {
  return (
    <section className="flex max-w-sm flex-col gap-10">
      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">default</h2>
        <Field>
          <FieldLabel>Fruit</FieldLabel>
          <Autocomplete>
            <AutocompleteInput placeholder="Type “man”" />
            <FruitList />
          </Autocomplete>
          <FieldDescription>Type to filter, then press Down Arrow and Enter.</FieldDescription>
        </Field>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">free text, unlike Combobox</h2>
        <FreeText />
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">clear and trigger</h2>
        <Field>
          <FieldLabel>Fruit</FieldLabel>
          <Autocomplete defaultValue="Mango">
            <AutocompleteInputGroup>
              <AutocompleteInput />
              <AutocompleteClear />
              <AutocompleteTrigger aria-label="Show fruits" />
            </AutocompleteInputGroup>
            <FruitList />
          </Autocomplete>
        </Field>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">groups</h2>
        <Field>
          <FieldLabel>Fruit</FieldLabel>
          <Autocomplete openOnFocus>
            <AutocompleteInput placeholder="Type “an”" />
            <AutocompleteContent>
              <AutocompleteEmpty>No fruits found.</AutocompleteEmpty>
              <AutocompleteList>
                {fruitGroups.map((group, index) => (
                  <Fragment key={group.label}>
                    {index > 0 && <AutocompleteSeparator />}
                    <AutocompleteGroup>
                      <AutocompleteGroupLabel>{group.label}</AutocompleteGroupLabel>
                      {group.items.map((fruit) => (
                        <AutocompleteItem key={fruit} value={fruit}>
                          <AutocompleteItemText />
                        </AutocompleteItem>
                      ))}
                    </AutocompleteGroup>
                  </Fragment>
                ))}
              </AutocompleteList>
            </AutocompleteContent>
          </Autocomplete>
          <FieldDescription>Opens on focus. Groups with no matches hide.</FieldDescription>
        </Field>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">
          starts with, keywords and disabled suggestions
        </h2>
        <Field>
          <FieldLabel>Tag</FieldLabel>
          <Autocomplete filter="startsWith">
            <AutocompleteInput placeholder="Try “bug”" />
            <AutocompleteContent>
              <AutocompleteEmpty>No tags found.</AutocompleteEmpty>
              <AutocompleteList>
                {tags.map((tag) => (
                  <AutocompleteItem
                    key={tag.value}
                    value={tag.value}
                    keywords={tag.keywords}
                    disabled={tag.value === "security"}
                  >
                    <AutocompleteItemText />
                    <span className="text-xs text-muted-foreground">{tag.keywords[0]}</span>
                  </AutocompleteItem>
                ))}
              </AutocompleteList>
            </AutocompleteContent>
          </Autocomplete>
          <FieldDescription>
            Matches the start of a tag or its keywords. Security is reserved.
          </FieldDescription>
        </Field>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">inline completion</h2>
        <Field>
          <FieldLabel>Fruit</FieldLabel>
          <Autocomplete inlineComplete>
            <AutocompleteInput placeholder="Type “bl”" />
            <FruitList />
          </Autocomplete>
          <FieldDescription>
            End or Right Arrow accepts the rest; Backspace drops it.
          </FieldDescription>
        </Field>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">async suggestions</h2>
        <AsyncCities />
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">
          search with recent searches and icons
        </h2>
        <Autocomplete items={topics} emptyItems={recent} openOnFocus autoHighlight>
          <AutocompleteInputGroup>
            <SearchIcon />
            <AutocompleteInput aria-label="Search topics" placeholder="Search topics…" />
          </AutocompleteInputGroup>
          <AutocompleteContent>
            <AutocompleteEmpty>No topics found.</AutocompleteEmpty>
            <AutocompleteList>
              {(state) =>
                state.items.map((topic) =>
                  typeof topic === "string" ? (
                    <AutocompleteItem key={topic} value={topic}>
                      <AutocompleteItemIcon>
                        {recent.includes(topic) ? <ClockIcon /> : <SearchIcon />}
                      </AutocompleteItemIcon>
                      <AutocompleteItemText />
                    </AutocompleteItem>
                  ) : null,
                )
              }
            </AutocompleteList>
          </AutocompleteContent>
        </Autocomplete>
        <Search />
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">form</h2>
        <FruitForm />
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">invalid, disabled, read-only</h2>
        <Field invalid>
          <FieldLabel>Fruit</FieldLabel>
          <Autocomplete defaultValue="Kale">
            <AutocompleteInput />
            <FruitList />
          </Autocomplete>
          <FieldError>Kale is a vegetable.</FieldError>
        </Field>
        <Field disabled>
          <FieldLabel>Fruit</FieldLabel>
          <Autocomplete defaultValue="Banana">
            <AutocompleteInputGroup>
              <AutocompleteInput />
              <AutocompleteTrigger />
            </AutocompleteInputGroup>
            <FruitList />
          </Autocomplete>
          <FieldDescription>Set by your plan.</FieldDescription>
        </Field>
        <Field>
          <FieldLabel>Fruit</FieldLabel>
          <Autocomplete defaultValue="Cherry" readOnly>
            <AutocompleteInput />
            <FruitList />
          </Autocomplete>
        </Field>
      </div>
    </section>
  );
}
