import {
  Button,
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  Select,
  SelectContent,
  SelectEmpty,
  SelectGroup,
  SelectGroupLabel,
  SelectInput,
  SelectItem,
  SelectList,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@roop/ui";
import { useState } from "react";

const timezones = [
  {
    type: "group" as const,
    label: "North America",
    items: [
      { value: "America/New_York", label: "Eastern Time" },
      { value: "America/Chicago", label: "Central Time" },
      { value: "America/Denver", label: "Mountain Time" },
      { value: "America/Los_Angeles", label: "Pacific Time" },
    ],
  },
  {
    type: "group" as const,
    label: "Europe",
    items: [
      { value: "Europe/London", label: "London" },
      { value: "Europe/Paris", label: "Paris" },
      { value: "Europe/Berlin", label: "Berlin" },
    ],
  },
  {
    type: "group" as const,
    label: "Asia",
    items: [
      { value: "Asia/Kolkata", label: "India" },
      { value: "Asia/Tokyo", label: "Tokyo" },
      { value: "Asia/Singapore", label: "Singapore" },
    ],
  },
];

const countries = [
  "Argentina",
  "Australia",
  "Brazil",
  "Canada",
  "France",
  "Germany",
  "India",
  "Japan",
  "Kenya",
  "Mexico",
  "Nepal",
  "Norway",
  "Portugal",
  "Spain",
  "Sweden",
  "United Kingdom",
  "United States",
];

export function SelectDemo() {
  const [role, setRole] = useState<string | null>(null);
  return (
    <section className="flex max-w-sm flex-col gap-10">
      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">default</h2>
        <Field>
          <FieldLabel>Fruit</FieldLabel>
          <Select placeholder="Pick a fruit" items={["Apple", "Banana", "Blueberry", "Grapes"]} />
        </Field>
        <Field>
          <FieldLabel>Theme</FieldLabel>
          <Select
            defaultValue="system"
            items={[
              { value: "light", label: "Light" },
              { value: "dark", label: "Dark" },
              { value: "system", label: "System" },
            ]}
          />
          <FieldDescription>Follows your device unless you pick one.</FieldDescription>
        </Field>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">
          groups, separator and disabled items
        </h2>
        <Field>
          <FieldLabel>Plan</FieldLabel>
          <Select placeholder="Choose a plan" defaultValue="pro">
            <SelectTrigger />
            <SelectContent>
              <SelectItem value="free">Free</SelectItem>
              <SelectSeparator />
              <SelectGroup>
                <SelectGroupLabel>Paid</SelectGroupLabel>
                <SelectItem value="pro">Pro</SelectItem>
                <SelectItem value="team">Team</SelectItem>
                <SelectItem value="enterprise" disabled>
                  Enterprise (contact sales)
                </SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </Field>
        <Field>
          <FieldLabel>Timezone</FieldLabel>
          <Select placeholder="Select a timezone" items={timezones} />
        </Field>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">multiple</h2>
        <Field>
          <FieldLabel>Toppings</FieldLabel>
          <Select
            multiple
            placeholder="No toppings"
            defaultValue={["cheese", "basil"]}
            items={[
              { value: "cheese", label: "Cheese" },
              { value: "basil", label: "Basil" },
              { value: "mushrooms", label: "Mushrooms" },
              { value: "olives", label: "Olives" },
              { value: "peppers", label: "Peppers" },
              { value: "pineapple", label: "Pineapple" },
            ]}
          >
            <SelectTrigger>
              <SelectValue maxLabels={2} />
            </SelectTrigger>
            <SelectContent />
          </Select>
          <FieldDescription>The list stays open while you pick.</FieldDescription>
        </Field>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">search</h2>
        <Field>
          <FieldLabel>Country</FieldLabel>
          <Select placeholder="Select a country" items={countries}>
            <SelectTrigger />
            <SelectContent>
              <SelectInput aria-label="Search countries" placeholder="Search…" />
              <SelectList />
              <SelectEmpty>No country found.</SelectEmpty>
            </SelectContent>
          </Select>
        </Field>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">controlled, in a form</h2>
        <form
          className="flex flex-col gap-3"
          onSubmit={(event) => event.preventDefault()}
          onReset={() => setRole(null)}
        >
          <Field invalid={role === null}>
            <FieldLabel>Role</FieldLabel>
            <Select
              name="role"
              placeholder="Select a role"
              value={role}
              onValueChange={setRole}
              items={["Viewer", "Editor", "Admin"]}
            />
            <FieldError>Pick a role to continue.</FieldError>
          </Field>
          <div className="flex gap-2">
            <Button type="submit" size="sm" disabled={role === null}>
              Invite as {role ?? "…"}
            </Button>
            <Button type="reset" size="sm" variant="outline">
              Reset
            </Button>
          </div>
        </form>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">states</h2>
        <Field disabled>
          <FieldLabel>Region</FieldLabel>
          <Select defaultValue="eu" items={[{ value: "eu", label: "Europe" }]} />
          <FieldDescription>Set by your organization.</FieldDescription>
        </Field>
        <Field>
          <FieldLabel>Workspace</FieldLabel>
          <Select readOnly defaultValue="Acme" items={["Acme", "Globex"]} />
          <FieldDescription>Read-only: focusable and submitted, but fixed.</FieldDescription>
        </Field>
        <Select placeholder="No label: named by aria-label" items={["One", "Two"]}>
          <SelectTrigger aria-label="Count" />
          <SelectContent />
        </Select>
      </div>
    </section>
  );
}
