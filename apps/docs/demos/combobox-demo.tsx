import { Combobox, Field, FieldLabel } from "@roop/ui";

const frameworks = [
  { value: "next", label: "Next.js" },
  { value: "sveltekit", label: "SvelteKit" },
  { value: "nuxt", label: "Nuxt" },
  { value: "remix", label: "Remix" },
  { value: "astro", label: "Astro" },
];

export default function ComboboxDemo() {
  return (
    <Field name="framework" className="w-full max-w-xs">
      <FieldLabel>Framework</FieldLabel>
      <Combobox items={frameworks} placeholder="Search frameworks" />
    </Field>
  );
}
