import {
  Combobox,
  ComboboxChips,
  ComboboxChipsOverflow,
  ComboboxClear,
  ComboboxContent,
  ComboboxCreate,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxGroupLabel,
  ComboboxInput,
  ComboboxInputGroup,
  ComboboxItem,
  ComboboxItemIcon,
  ComboboxItemText,
  ComboboxList,
  ComboboxSelectAll,
  ComboboxSeparator,
  ComboboxTrigger,
  ComboboxValueChips,
  ComboboxValueIcon,
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@roop/ui";
import { Fragment, useState } from "react";

const frameworks = [
  { value: "next", label: "Next.js" },
  { value: "sveltekit", label: "SvelteKit" },
  { value: "nuxt", label: "Nuxt" },
  { value: "remix", label: "Remix" },
  { value: "astro", label: "Astro" },
  { value: "solidstart", label: "SolidStart" },
  { value: "qwik", label: "Qwik City" },
];

const countries = [
  { value: "at", label: "Austria", keywords: ["österreich"] },
  { value: "br", label: "Brazil", keywords: ["brasil"] },
  { value: "de", label: "Germany", keywords: ["deutschland"] },
  { value: "es", label: "Spain", keywords: ["españa"] },
  { value: "fi", label: "Finland", keywords: ["suomi"] },
  { value: "fr", label: "France" },
  { value: "jp", label: "Japan", keywords: ["nippon", "日本"] },
  { value: "nl", label: "Netherlands", keywords: ["holland", "nederland"] },
  { value: "se", label: "Sweden", keywords: ["sverige"] },
  { value: "ch", label: "Switzerland", keywords: ["schweiz", "suisse", "svizzera"] },
];

const timezones = [
  {
    label: "Americas",
    items: [
      { value: "America/New_York", label: "New York" },
      { value: "America/Chicago", label: "Chicago" },
      { value: "America/Los_Angeles", label: "Los Angeles" },
      { value: "America/Sao_Paulo", label: "São Paulo" },
    ],
  },
  {
    label: "Europe",
    items: [
      { value: "Europe/London", label: "London" },
      { value: "Europe/Paris", label: "Paris" },
      { value: "Europe/Berlin", label: "Berlin" },
    ],
  },
  {
    label: "Asia & Pacific",
    items: [
      { value: "Asia/Tokyo", label: "Tokyo" },
      { value: "Asia/Kolkata", label: "Kolkata" },
      { value: "Australia/Sydney", label: "Sydney" },
    ],
  },
];

const plans = [
  { value: "free", label: "Free" },
  { value: "pro", label: "Pro", keywords: ["team"] },
  { value: "business", label: "Business" },
  { value: "enterprise", label: "Enterprise", disabled: true },
];

const statuses = [
  { value: "backlog", label: "Backlog", path: <circle cx="12" cy="12" r="9" /> },
  {
    value: "in-progress",
    label: "In progress",
    path: <path d="M5 12h14m-6-6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />,
    mirror: true,
  },
  {
    value: "done",
    label: "Done",
    path: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m8.5 12 2.5 2.5 4.5-5" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  {
    value: "canceled",
    label: "Canceled",
    path: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m9 9 6 6m0-6-6 6" strokeLinecap="round" />
      </>
    ),
  },
];

const initialLabels = ["Bug", "Feature", "Documentation", "Design", "Performance"];

const frameworkLabel = (value: string) =>
  frameworks.find((framework) => framework.value === value)?.label ?? value;

function CreatableLabels() {
  const [labels, setLabels] = useState(initialLabels);
  const [value, setValue] = useState<string[]>(["Bug"]);
  return (
    <Field>
      <FieldLabel>Labels</FieldLabel>
      <Combobox multiple value={value} onValueChange={setValue}>
        <ComboboxInputGroup>
          <ComboboxChips>
            <ComboboxValueChips />
            <ComboboxInput placeholder="Add or create a label…" />
          </ComboboxChips>
        </ComboboxInputGroup>
        <ComboboxContent>
          <ComboboxList>
            {labels.map((label) => (
              <ComboboxItem key={label} value={label}>
                {label}
              </ComboboxItem>
            ))}
            <ComboboxCreate
              minLength={2}
              onCreate={(query) => {
                setLabels((list) => [...list, query]);
                setValue((list) => [...list, query]);
              }}
            />
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      <FieldDescription>Type a label that isn't listed to create it.</FieldDescription>
    </Field>
  );
}

export function ComboboxDemo() {
  return (
    <section className="flex max-w-sm flex-col gap-10">
      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">default</h2>
        <Field>
          <FieldLabel>Framework</FieldLabel>
          <Combobox items={frameworks} placeholder="Select a framework" />
          <FieldDescription>Type to filter, then press Enter to choose.</FieldDescription>
        </Field>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">
          clear button, matches and keywords
        </h2>
        <Field>
          <FieldLabel>Country</FieldLabel>
          <Combobox defaultValue="fr">
            <ComboboxInputGroup>
              <ComboboxInput placeholder="Search countries…" />
              <ComboboxClear />
              <ComboboxTrigger aria-label="Show countries" />
            </ComboboxInputGroup>
            <ComboboxContent>
              <ComboboxEmpty>No countries found.</ComboboxEmpty>
              <ComboboxList>
                {countries.map((country) => (
                  <ComboboxItem
                    key={country.value}
                    value={country.value}
                    label={country.label}
                    keywords={country.keywords}
                  >
                    <ComboboxItemText />
                  </ComboboxItem>
                ))}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
          <FieldDescription>Try “an”, or a local name like “suomi”.</FieldDescription>
        </Field>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">groups and separators</h2>
        <Field>
          <FieldLabel>Timezone</FieldLabel>
          <Combobox>
            <ComboboxInputGroup>
              <ComboboxInput placeholder="Search cities…" />
              <ComboboxTrigger aria-label="Show timezones" />
            </ComboboxInputGroup>
            <ComboboxContent>
              <ComboboxEmpty>No cities found.</ComboboxEmpty>
              <ComboboxList>
                {timezones.map((group, index) => (
                  <Fragment key={group.label}>
                    {index > 0 && <ComboboxSeparator />}
                    <ComboboxGroup>
                      <ComboboxGroupLabel>{group.label}</ComboboxGroupLabel>
                      {group.items.map((item) => (
                        <ComboboxItem key={item.value} value={item.value} label={item.label}>
                          {item.label}
                        </ComboboxItem>
                      ))}
                    </ComboboxGroup>
                  </Fragment>
                ))}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
        </Field>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">disabled items</h2>
        <Field>
          <FieldLabel>Plan</FieldLabel>
          <Combobox items={plans} defaultValue="pro" placeholder="Select a plan" />
          <FieldDescription>Enterprise is sold through sales.</FieldDescription>
        </Field>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">icons</h2>
        <Field>
          <FieldLabel>Status</FieldLabel>
          <Combobox defaultValue="in-progress">
            <ComboboxInputGroup>
              <ComboboxValueIcon />
              <ComboboxInput placeholder="Select a status" />
              <ComboboxTrigger aria-label="Show statuses" />
            </ComboboxInputGroup>
            <ComboboxContent>
              <ComboboxEmpty>No statuses found.</ComboboxEmpty>
              <ComboboxList>
                {statuses.map((status) => (
                  <ComboboxItem key={status.value} value={status.value} label={status.label}>
                    <ComboboxItemIcon mirror={status.mirror}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        {status.path}
                      </svg>
                    </ComboboxItemIcon>
                    <ComboboxItemText />
                  </ComboboxItem>
                ))}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
        </Field>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">multiple, with chips</h2>
        <Field>
          <FieldLabel>Frameworks</FieldLabel>
          <Combobox
            multiple
            items={frameworks}
            defaultValue={["next", "astro"]}
            itemToLabel={frameworkLabel}
            placeholder="Add a framework…"
          />
          <FieldDescription>Backspace in the empty input removes the last chip.</FieldDescription>
        </Field>
        <Field>
          <FieldLabel>Timezones</FieldLabel>
          <Combobox multiple defaultValue={["Europe/Paris"]}>
            <ComboboxInputGroup>
              <ComboboxChips>
                <ComboboxValueChips />
                <ComboboxInput placeholder="Add timezones…" />
              </ComboboxChips>
              <ComboboxTrigger aria-label="Show timezones" />
            </ComboboxInputGroup>
            <ComboboxContent>
              <ComboboxEmpty>No timezones found.</ComboboxEmpty>
              <ComboboxList>
                <ComboboxSelectAll />
                {timezones.map((group) => (
                  <ComboboxGroup key={group.label}>
                    <ComboboxGroupLabel>{group.label}</ComboboxGroupLabel>
                    <ComboboxSelectAll>
                      {(state) =>
                        state.checked ? `Clear ${group.label}` : `Select all in ${group.label}`
                      }
                    </ComboboxSelectAll>
                    {group.items.map((zone) => (
                      <ComboboxItem key={zone.value} value={zone.value} label={zone.label}>
                        {zone.label}
                      </ComboboxItem>
                    ))}
                  </ComboboxGroup>
                ))}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
          <FieldDescription>Select a whole group, or every match at once.</FieldDescription>
        </Field>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">
          chips on one line, up to three
        </h2>
        <Field>
          <FieldLabel>Countries</FieldLabel>
          <Combobox multiple defaultValue={["fr", "jp", "se", "de", "ch"]}>
            <ComboboxInputGroup>
              <ComboboxChips className="flex-nowrap">
                <ComboboxValueChips />
                <ComboboxChipsOverflow />
                <ComboboxInput placeholder="Add…" />
              </ComboboxChips>
              <ComboboxTrigger aria-label="Show countries" />
            </ComboboxInputGroup>
            <ComboboxContent>
              <ComboboxEmpty>No countries found.</ComboboxEmpty>
              <ComboboxList>
                {countries.map((country) => (
                  <ComboboxItem
                    key={country.value}
                    value={country.value}
                    label={country.label}
                    keywords={country.keywords}
                  >
                    {country.label}
                  </ComboboxItem>
                ))}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
        </Field>
        <Field>
          <FieldLabel>Reviewers</FieldLabel>
          <Combobox
            multiple
            maxSelected={3}
            items={["Ada", "Grace", "Linus", "Margaret", "Ken", "Barbara"]}
            defaultValue={["Ada", "Grace"]}
            placeholder="Add reviewers…"
          />
          <FieldDescription>Up to three. The rest disable once you reach it.</FieldDescription>
        </Field>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">create and custom values</h2>
        <CreatableLabels />
        <Field>
          <FieldLabel>Job title</FieldLabel>
          <Combobox allowCustomValue>
            <ComboboxInput placeholder="Type any title…" />
            <ComboboxContent>
              <ComboboxEmpty>
                {(state) => (state.empty ? `Press Enter to use “${state.query}”.` : null)}
              </ComboboxEmpty>
              <ComboboxList>
                {["Designer", "Engineer", "Engineering manager", "Product manager"].map((title) => (
                  <ComboboxItem key={title} value={title}>
                    {title}
                  </ComboboxItem>
                ))}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
          <FieldDescription>A bare input, without a group or trigger.</FieldDescription>
        </Field>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">invalid, disabled, read-only</h2>
        <Field invalid>
          <FieldLabel>Framework</FieldLabel>
          <Combobox items={frameworks} placeholder="Select a framework" />
          <FieldError>Pick the framework you deploy.</FieldError>
        </Field>
        <Field disabled>
          <FieldLabel>Region</FieldLabel>
          <Combobox items={countries} defaultValue="de" />
          <FieldDescription>Set by your organization.</FieldDescription>
        </Field>
        <Field>
          <FieldLabel>Owner</FieldLabel>
          <Combobox items={["Ada", "Grace", "Linus"]} defaultValue="Ada" readOnly />
        </Field>
      </div>
    </section>
  );
}
